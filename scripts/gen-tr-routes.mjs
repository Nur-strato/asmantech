#!/usr/bin/env node
/**
 * Генерирует src/i18n/tr-routes.generated.json — какие фразы словаря "Tr" нужны каждой странице.
 *
 * Зачем: без этого NextIntlClientProvider отдаёт в браузер ВЕСЬ словарь (en ≈ 325 КБ, kg ≈ 433 КБ)
 * на каждой EN/KG-странице. Скрипт обходит импорты каждой page.tsx и оставляет только фразы,
 * которые встречаются в исходниках, достижимых из этой страницы.
 *
 * Запускается автоматически перед `npm run build` и `npm run dev` (prebuild / predev в package.json).
 * Если добавляете tr() с динамически собранной строкой (шаблон, конкатенация) — допишите её шаблон в ALWAYS.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const APP = path.join(ROOT, "src/app/[locale]");
const OUT = path.join(ROOT, "src/i18n/tr-routes.generated.json");
const LOCALES = ["en", "kg"]; // в ru.json словарь Tr почти пустой — ключи берём из объединения всех локалей

// Фразы, которые собираются в коде динамически: `рабочих ${daysWord(n)}`, workDaysLabel(n) и т.п.
const ALWAYS = [/рабоч/];

// Файлы, которые рендерятся вне конкретной страницы (шапка, подвал, 404) — их фразы идут в общий провайдер.
const LAYOUT_ENTRIES = ["layout.tsx", "not-found.tsx"].map((f) => path.join(APP, f)).filter((f) => fs.existsSync(f));

const IMPORT_RE = /(?:import|export)\s[^'"]*?from\s*['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]\s*\)|import\s+['"]([^'"]+)['"]/gs;

function resolveImport(spec, from) {
    let base;
    if (spec.startsWith("@/")) base = path.join(ROOT, "src", spec.slice(2));
    else if (spec.startsWith(".")) base = path.resolve(path.dirname(from), spec);
    else return null;
    for (const c of [base, `${base}.tsx`, `${base}.ts`, path.join(base, "index.tsx"), path.join(base, "index.ts")]) {
        if (/\.tsx?$/.test(c) && fs.existsSync(c) && fs.statSync(c).isFile()) return c;
    }
    return null;
}

const sourceCache = new Map();
function read(file) {
    if (!sourceCache.has(file)) sourceCache.set(file, fs.readFileSync(file, "utf8"));
    return sourceCache.get(file);
}

// Серверные компоненты, которые не используют клиентский useTr() — не тащим их импорты (projects/blog/seo) в клиентский TrScope.
const SERVER_ONLY = new Set(
    ["src/components/seo/service-related.tsx", "src/components/seo/json-ld.tsx"].map((f) => path.join(ROOT, f))
);

function closure(entries) {
    const seen = new Set();
    const stack = [...entries];
    while (stack.length) {
        const file = stack.pop();
        if (seen.has(file) || SERVER_ONLY.has(file)) continue;
        seen.add(file);
        for (const m of read(file).matchAll(IMPORT_RE)) {
            const resolved = resolveImport(m[1] || m[2] || m[3], file);
            if (resolved && !seen.has(resolved) && !SERVER_ONLY.has(resolved)) stack.push(resolved);
        }
    }
    return seen;
}

const squash = (s) => s.replace(/\s+/g, " ");

function findPages(dir, acc = []) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) findPages(full, acc);
        else if (entry.name === "page.tsx") acc.push(full);
    }
    return acc;
}

// Все ключи Tr из всех локалей
const allKeys = new Set();
for (const locale of LOCALES) {
    const messages = JSON.parse(fs.readFileSync(path.join(ROOT, "messages", `${locale}.json`), "utf8"));
    for (const key of Object.keys(messages.Tr ?? {})) allKeys.add(key);
}
const keys = [...allKeys];
const alwaysKeys = keys.filter((k) => ALWAYS.some((re) => re.test(k)));

function keysUsedIn(files) {
    const code = [...files].map(read).join("\n");
    // В строках бывают escape-последовательности (например мягкий перенос "Корпора­тивный"),
    // а в словаре ключ хранится уже с настоящим символом — сравниваем с обоими вариантами.
    const decoded = code.replace(/\\u([0-9a-fA-F]{4})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
    const raw = decoded === code ? code : `${code}\n${decoded}`;
    const flat = squash(raw);
    const used = new Set(alwaysKeys);
    for (const key of keys) {
        if (raw.includes(key) || flat.includes(squash(key))) used.add(key);
    }
    return used;
}

const layoutFiles = closure(LAYOUT_ENTRIES);
const layoutKeys = keysUsedIn(layoutFiles);

const routes = {};
for (const page of findPages(APP).sort()) {
    const route = path.relative(APP, path.dirname(page)).split(path.sep).join("/");
    // Провайдер страницы заменяет общий внутри её дерева, поэтому общие фразы тоже включаем
    // (компоненты шапки и UI-кусочки часто переиспользуются внутри страниц).
    const used = keysUsedIn(closure([page]));
    for (const k of layoutKeys) used.add(k);
    routes[route] = [...used].sort();
}

const result = { layout: [...layoutKeys].sort(), routes };
const json = `${JSON.stringify(result, null, 2)}\n`;
const prev = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : "";
if (prev !== json) fs.writeFileSync(OUT, json);

const total = Object.values(routes).reduce((n, list) => n + list.length, 0);
console.log(`[tr-routes] ${Object.keys(routes).length} страниц, ${layoutKeys.size} общих фраз, в среднем ${Math.round(total / Object.keys(routes).length)} фраз на страницу из ${keys.length}`);
