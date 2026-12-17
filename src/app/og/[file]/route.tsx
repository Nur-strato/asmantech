import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { ALL_LOCALES, BRAND, SEO_ROUTES, type StaticRouteKey } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";
import { BLOG_POSTS, CATEGORY_LABELS, getPost } from "@/data/blog";
import { TEAM, displayName, getMember } from "@/data/team";

/**
 * OG-картинки 1200×630 для каждой страницы и языка: /og/solutions-web-dev.ru.png
 * Генерируются один раз при сборке (force-static) — это обычные статические PNG на CDN.
 * Точка в имени файла выводит адрес из-под middleware next-intl.
 * Шрифт — Noto Sans Bold (SIL Open Font License), с кириллицей и кыргызскими ө ү ң.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

const OG_ROUTES = (Object.keys(SEO_ROUTES) as StaticRouteKey[]).filter((key) => key !== "home");

export function generateStaticParams() {
    return [
        ...OG_ROUTES.flatMap((key) => ALL_LOCALES.map((locale) => ({ file: `${key}.${locale}.png` }))),
        ...BLOG_POSTS.flatMap((post) => ALL_LOCALES.map((locale) => ({ file: `blog-${post.slug}.${locale}.png` }))),
        ...TEAM.flatMap((m) => ALL_LOCALES.map((locale) => ({ file: `team-${m.slug}.${locale}.png` }))),
    ];
}

const LABELS: Record<Locale, string> = { ru: "Бишкек · по договору · с гарантией", en: "Bishkek · under contract · guaranteed", kg: "Бишкек · келишим менен · кепилдик менен" };

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
    const { file } = await params;
    const match = /^(.+)\.(ru|en|kg)\.png$/.exec(file);
    const name = match?.[1];
    const locale = match?.[2] as Locale | undefined;
    if (!name || !locale) return new Response("Not found", { status: 404 });

    let fullTitle: string;
    let section: string | null;
    const post = name.startsWith("blog-") ? getPost(name.slice(5)) : undefined;
    const member = name.startsWith("team-") ? getMember(name.slice(5)) : undefined;
    if (member) {
        fullTitle = displayName(member, locale);
        section = member.role[locale];
    } else if (post) {
        fullTitle = post.locales[locale].title;
        section = `${SEO_ROUTES["career-blog"].locales[locale].crumb} · ${CATEGORY_LABELS[post.category][locale]}`;
    } else {
        if (!(name in SEO_ROUTES)) return new Response("Not found", { status: 404 });
        const key = name as StaticRouteKey;
        fullTitle = SEO_ROUTES[key].locales[locale].title;
        const parent = "parent" in SEO_ROUTES[key] ? (SEO_ROUTES[key] as { parent?: StaticRouteKey }).parent : undefined;
        section = parent && parent !== "home" ? SEO_ROUTES[parent].locales[locale].crumb : null;
    }
    const font = await readFile(path.join(process.cwd(), "src/app/og/NotoSans-Bold.ttf"));
    const title = fullTitle.length > 70 ? `${fullTitle.slice(0, 68)}…` : fullTitle;

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "72px 80px",
                    background: "radial-gradient(120% 120% at 100% 0%, #123524 0%, #0a0a0a 55%)",
                    color: "#fff",
                    fontFamily: "Noto Sans",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                        <div style={{ width: 18, height: 18, borderRadius: 9, background: "#1fbf75" }} />
                        <div style={{ fontSize: 34, letterSpacing: -0.5 }}>{BRAND.name}</div>
                    </div>
                    {section && <div style={{ fontSize: 26, color: "#a3a3a3" }}>{section}</div>}
                </div>

                <div style={{ display: "flex", fontSize: title.length > 40 ? 68 : 82, lineHeight: 1.05, letterSpacing: -2.5, maxWidth: 1040 }}>{title}</div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 26, color: "#a3a3a3" }}>
                    <div>{LABELS[locale]}</div>
                    <div style={{ color: "#fff" }}>asmantech.com</div>
                </div>
            </div>
        ),
        {
            width: 1200,
            height: 630,
            fonts: [{ name: "Noto Sans", data: font, weight: 700, style: "normal" }],
        },
    );
}
