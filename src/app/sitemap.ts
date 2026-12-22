import type { MetadataRoute } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { ALL_LOCALES, LOCALE_SEO, SEO_ROUTES, SITE_URL, localizedUrl, type RouteSeoEntry } from "@/lib/seo";
import { PROJECTS } from "@/data/projects";
import { BLOG_BASE, BLOG_POSTS } from "@/data/blog";
import { TEAM, hasProfile, profilePath } from "@/data/team";

type ChangeFreq = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

// Фиксированная дата последнего релиза контента (не сбрасывается искусственно при каждом перебилде)
const LAST_MODIFIED = new Date("2026-12-23T00:00:00.000Z");

function toAbsoluteImageUrl(img?: string): string[] | undefined {
    if (!img) return undefined;
    const url = img.startsWith("http") ? img : `${SITE_URL}${img}`;
    return [url];
}

function buildEntriesForLocales(
    path: string,
    locales: readonly Locale[],
    priority: number,
    changeFrequency: ChangeFreq,
    images?: string[] | ((locale: Locale) => string[] | undefined)
): MetadataRoute.Sitemap {
    if (locales.length === 0) return [];

    let alternates: MetadataRoute.Sitemap[number]["alternates"] | undefined;
    if (locales.length > 1) {
        const languages: Record<string, string> = {};
        for (const loc of locales) {
            languages[LOCALE_SEO[loc].hreflang] = localizedUrl(loc, path);
        }
        const defaultLoc = locales.includes(routing.defaultLocale) ? routing.defaultLocale : locales[0];
        languages["x-default"] = localizedUrl(defaultLoc, path);
        alternates = { languages };
    }

    return locales.map((locale) => {
        const localeImages = typeof images === "function" ? images(locale) : images;
        return {
            url: localizedUrl(locale, path),
            lastModified: LAST_MODIFIED,
            changeFrequency,
            priority,
            ...(alternates ? { alternates } : {}),
            ...(localeImages && localeImages.length > 0 ? { images: localeImages } : {}),
        };
    });
}

export default function sitemap(): MetadataRoute.Sitemap {
    const entries: MetadataRoute.Sitemap = [];

    // 1. Все индексируемые статические, сервисные, корпоративные и юридические страницы
    for (const entry of Object.values(SEO_ROUTES) as RouteSeoEntry[]) {
        entries.push(
            ...buildEntriesForLocales(
                entry.path,
                entry.indexedLocales,
                entry.priority,
                entry.changeFrequency,
                toAbsoluteImageUrl(entry.sitemapImage)
            )
        );
    }

    // 2. Все реальные кейсы портфолио + их обложки в Image Sitemap
    for (const project of PROJECTS) {
        entries.push(
            ...buildEntriesForLocales(
                `/projects/${project.slug}`,
                ALL_LOCALES,
                0.8,
                "monthly",
                project.cover.startsWith("/") ? toAbsoluteImageUrl(project.cover) : undefined
            )
        );
    }

    // 3. Статьи блога — с датой публикации/обновления статьи и локализованной OG-картинкой
    for (const post of BLOG_POSTS) {
        const modified = new Date(`${post.updated ?? post.date}T00:00:00.000Z`);
        entries.push(
            ...buildEntriesForLocales(`${BLOG_BASE}/${post.slug}`, ALL_LOCALES, 0.7, "monthly", (locale) => [`${SITE_URL}/og/blog-${post.slug}.${locale}.png`]).map((e) => ({
                ...e,
                lastModified: modified,
            })),
        )
    }

    // 4. Личные страницы команды — только заполненные (пустые закрыты noindex)
    for (const member of TEAM.filter(hasProfile)) {
        entries.push(
            ...buildEntriesForLocales(profilePath(member), ALL_LOCALES, 0.5, "monthly", member.photo ? toAbsoluteImageUrl(member.photo) : undefined)
        );
    }

    return entries;
}
