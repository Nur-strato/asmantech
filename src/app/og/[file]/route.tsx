import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { ALL_LOCALES, BRAND, SEO_ROUTES, type StaticRouteKey } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";
import { BLOG_POSTS, CATEGORY_LABELS, getPost } from "@/data/blog";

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
    ];
}


export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
    const { file } = await params;
    const match = /^(.+)\.(ru|en|kg)\.png$/.exec(file);
    const name = match?.[1];
    const locale = match?.[2] as Locale | undefined;
    if (!name || !locale) return new Response("Not found", { status: 404 });

    let fullTitle: string;
    let section: string | null;
    const post = name.startsWith("blog-") ? getPost(name.slice(5)) : undefined;
    if (post) {
        fullTitle = post.locales[locale].title;
        section = `${SEO_ROUTES["career-blog"].locales[locale].crumb} · ${CATEGORY_LABELS[post.category][locale]}`;
    } else {
        if (!(name in SEO_ROUTES)) return new Response("Not found", { status: 404 });
        const key = name as StaticRouteKey;
        fullTitle = SEO_ROUTES[key].locales[locale].title;
        const parent = "parent" in SEO_ROUTES[key] ? (SEO_ROUTES[key] as { parent?: StaticRouteKey }).parent : undefined;
        section = parent && parent !== "home" ? SEO_ROUTES[parent].locales[locale].crumb : null;
    }
    const [font, logo] = await Promise.all([
        readFile(path.join(process.cwd(), "src/app/og/NotoSans-Bold.ttf")),
        readFile(path.join(process.cwd(), "public/images/logo.png")),
    ]);
    const title = fullTitle.length > 70 ? `${fullTitle.slice(0, 68)}…` : fullTitle;

    // Чёрно-белая карточка в стиле сайта: настоящий логотип, раздел, заголовок, адрес. Без градиентов и слоганов
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "64px 80px 60px",
                    background: "#ffffff",
                    color: "#0a0a0a",
                    fontFamily: "Noto Sans",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    {/* logo.png 1284×336; next/image в ImageResponse не работает */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`data:image/png;base64,${logo.toString("base64")}`} width={214} height={56} alt="" />
                    {section && <div style={{ fontSize: 26, color: "#737373" }}>{section}</div>}
                </div>

                <div style={{ display: "flex", fontSize: title.length > 40 ? 66 : 80, lineHeight: 1.06, letterSpacing: -2.5, maxWidth: 1040 }}>{title}</div>

                <div style={{ display: "flex", borderTop: "2px solid #0a0a0a", paddingTop: 26, fontSize: 26 }}>asmantech.com</div>
            </div>
        ),
        {
            width: 1200,
            height: 630,
            fonts: [{ name: "Noto Sans", data: font, weight: 700, style: "normal" }],
        },
    );
}
