#!/usr/bin/env node
/**
 * IndexNow: сообщает Bing, Яндексу и другим участникам протокола о новых, изменённых и удалённых страницах.
 * Google IndexNow не поддерживает — для него остаются sitemap и Search Console.
 *
 * Как работает:
 *   1. Берёт все адреса из живого sitemap.xml.
 *   2. Скачивает каждую страницу и считает отпечаток её содержимого: title, description, canonical
 *      и видимый текст без шапки, подвала и скриптов (хэши сборки не влияют на результат).
 *   3. Сравнивает с прошлым запуском (файл состояния) и отправляет только новые, изменённые
 *      и пропавшие из sitemap адреса. Первый запуск отправляет всё.
 *
 * Запуск:
 *   npm run indexnow                  — изменённые страницы (по состоянию в .indexnow-state.json)
 *   npm run indexnow -- --all         — все страницы из sitemap
 *   npm run indexnow -- --dry-run     — только показать, что было бы отправлено (состояние не меняется)
 *   npm run indexnow -- https://asmantech.kg/career/blog   — конкретные адреса
 * Опции: --site <url> (по умолчанию https://asmantech.kg), --state <файл>.
 *
 * Автоматически запускается из .github/workflows/indexnow.yml после каждой успешной выкладки на Vercel.
 * Ключ — файл public/<32 hex>.txt; он должен быть доступен по адресу https://asmantech.kg/<ключ>.txt.
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { setTimeout as sleep } from "node:timers/promises";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ENDPOINT = "https://api.indexnow.org/indexnow";
const BATCH = 10_000; // лимит протокола на один запрос
const CONCURRENCY = 8;
const UA = "AsmanTech-IndexNow/1.0 (+https://asmantech.kg)";

// ---------- аргументы ----------
const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const option = (name, fallback) => {
    const i = args.indexOf(name);
    return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const SITE = option("--site", process.env.SITE_URL || "https://asmantech.kg").replace(/\/+$/, "");
const STATE_FILE = path.resolve(ROOT, option("--state", ".indexnow-state.json"));
const DRY_RUN = flag("--dry-run");
const SUBMIT_ALL = flag("--all");
const explicitUrls = args.filter((a) => /^https?:\/\//.test(a) && a !== option("--site", ""));
const HOST = new URL(SITE).host;

// ---------- ключ ----------
function findKey() {
    if (process.env.INDEXNOW_KEY) return process.env.INDEXNOW_KEY.trim();
    const files = fs.readdirSync(path.join(ROOT, "public")).filter((f) => /^[a-f0-9]{32}\.txt$/.test(f));
    if (files.length !== 1) throw new Error(`Нужен ровно один файл ключа public/<32 hex>.txt, найдено: ${files.length}`);
    const key = fs.readFileSync(path.join(ROOT, "public", files[0]), "utf8").trim();
    if (`${key}.txt` !== files[0]) throw new Error(`Содержимое ${files[0]} не совпадает с именем файла`);
    return key;
}

// ---------- сеть ----------
async function get(url, timeoutMs = 20_000) {
    const res = await fetch(url, { headers: { "User-Agent": UA }, redirect: "manual", signal: AbortSignal.timeout(timeoutMs) });
    return { status: res.status, text: res.status === 200 ? await res.text() : "" };
}

async function mapLimit(items, limit, fn) {
    const out = new Array(items.length);
    let next = 0;
    await Promise.all(
        Array.from({ length: Math.min(limit, items.length) }, async () => {
            while (next < items.length) {
                const i = next++;
                out[i] = await fn(items[i], i);
            }
        }),
    );
    return out;
}

// ---------- отпечаток страницы ----------
const decode = (s) =>
    s
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#x27;|&#39;/g, "'");

export function fingerprint(html) {
    const head = html.split("</head>")[0];
    const pick = (re) => (head.match(re) || [, ""])[1];
    const meta = [
        pick(/<title>([\s\S]*?)<\/title>/),
        pick(/<meta name="description" content="([^"]*)"/),
        pick(/<link rel="canonical" href="([^"]*)"/),
        pick(/<meta name="robots" content="([^"]*)"/),
    ].join("\n");
    const body = (html.split(/<body[^>]*>/)[1] || "")
        .replace(/<(script|style|noscript|svg)\b[\s\S]*?<\/\1>/g, " ")
        // шапка и подвал общие для всех страниц (и в подвале есть часы) — их изменения не делают страницу «новой»
        .replace(/<header\b[\s\S]*?<\/header>/g, " ")
        .replace(/<footer\b[\s\S]*?<\/footer>/g, " ")
        .replace(/<[^>]+>/g, " ");
    const text = decode(body).replace(/\s+/g, " ").trim();
    return createHash("sha256").update(`${decode(meta)}\n${text}`).digest("hex").slice(0, 32);
}

// ---------- отправка ----------
async function submit(key, urls) {
    for (let i = 0; i < urls.length; i += BATCH) {
        const urlList = urls.slice(i, i + BATCH);
        const body = JSON.stringify({ host: HOST, key, keyLocation: `${SITE}/${key}.txt`, urlList });
        for (let attempt = 1; ; attempt++) {
            const res = await fetch(ENDPOINT, {
                method: "POST",
                headers: { "Content-Type": "application/json; charset=utf-8", "User-Agent": UA },
                body,
                signal: AbortSignal.timeout(30_000),
            });
            // 200 — принято; 202 — принято, ключ ещё проверяется
            if (res.status === 200 || res.status === 202) {
                console.log(`IndexNow: отправлено ${urlList.length} адресов → HTTP ${res.status}`);
                break;
            }
            const detail = (await res.text()).slice(0, 300);
            const retryable = res.status === 429 || res.status >= 500;
            if (!retryable || attempt >= 3) {
                const hint = { 400: "неверный формат", 403: "ключ не найден по keyLocation", 422: "адреса не относятся к host или ключ не совпадает", 429: "слишком много запросов" }[res.status];
                throw new Error(`IndexNow ответил HTTP ${res.status}${hint ? ` (${hint})` : ""}: ${detail}`);
            }
            await sleep(attempt * 5_000);
        }
    }
}

// ---------- main ----------
async function main() {
    const key = findKey();

    if (!DRY_RUN) {
        const { status, text } = await get(`${SITE}/${key}.txt`);
        if (status !== 200 || text.trim() !== key) {
            throw new Error(`Файл ключа ${SITE}/${key}.txt недоступен или не совпадает (HTTP ${status}). Сначала задеплойте public/${key}.txt.`);
        }
    }

    if (explicitUrls.length > 0) {
        console.log(`Отправка вручную: ${explicitUrls.length} адресов`);
        if (DRY_RUN) return explicitUrls.forEach((u) => console.log(`  ${u}`));
        return submit(key, explicitUrls);
    }

    const sitemap = await get(`${SITE}/sitemap.xml`);
    if (sitemap.status !== 200) throw new Error(`sitemap.xml: HTTP ${sitemap.status}`);
    const urls = [...new Set([...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decode(m[1]).trim()))];
    if (urls.length === 0) throw new Error("В sitemap.xml нет адресов");

    const prev = fs.existsSync(STATE_FILE) ? JSON.parse(fs.readFileSync(STATE_FILE, "utf8")) : { pages: {} };
    const pages = {};
    const failed = [];
    await mapLimit(urls, CONCURRENCY, async (url) => {
        try {
            const { status, text } = await get(url);
            if (status !== 200) return failed.push(`${status} ${url}`);
            pages[url] = fingerprint(text);
        } catch (e) {
            failed.push(`ERR ${url}: ${e.message}`);
        }
    });

    const firstRun = Object.keys(prev.pages).length === 0;
    const added = urls.filter((u) => pages[u] && !prev.pages[u]);
    const changed = urls.filter((u) => pages[u] && prev.pages[u] && prev.pages[u] !== pages[u]);
    // Только адреса текущего домена: после переезда в состоянии остаются старые, и IndexNow отклонил бы весь запрос (422)
    const removed = Object.keys(prev.pages).filter((u) => !urls.includes(u) && new URL(u).host === HOST);
    const toSubmit = SUBMIT_ALL || firstRun ? urls.filter((u) => pages[u]).concat(removed) : [...added, ...changed, ...removed];

    console.log(`sitemap: ${urls.length} адресов · новых ${firstRun ? "— (первый запуск)" : added.length} · изменённых ${changed.length} · удалённых ${removed.length}`);
    if (failed.length) console.warn(`Не удалось получить (не отправляются):\n  ${failed.join("\n  ")}`);
    if (DRY_RUN) {
        toSubmit.slice(0, 50).forEach((u) => console.log(`  → ${u}`));
        if (toSubmit.length > 50) console.log(`  … и ещё ${toSubmit.length - 50}`);
        console.log(`dry-run: было бы отправлено ${toSubmit.length}`);
    } else if (toSubmit.length > 0) {
        await submit(key, toSubmit);
    } else {
        console.log("Изменений нет — отправлять нечего.");
    }

    // Состояние обновляем только после успешной отправки. Страницы, которые не удалось получить, сохраняют старый отпечаток.
    // dry-run состояние не трогает (иначе следующий настоящий запуск решит, что изменений нет); --write-state — для отладки
    if (!DRY_RUN || flag("--write-state")) {
        const merged = { ...Object.fromEntries(Object.entries(prev.pages).filter(([u]) => urls.includes(u))), ...pages };
        fs.writeFileSync(STATE_FILE, `${JSON.stringify({ site: SITE, updatedAt: new Date().toISOString(), pages: merged }, null, 2)}\n`);
    }
}

// Запуск только как скрипта (при импорте, например в тестах, ничего не выполняется)
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    main().catch((e) => {
        console.error(`IndexNow: ${e.message}`);
        process.exit(1);
    });
}
