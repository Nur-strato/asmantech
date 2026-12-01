import type { MetadataRoute } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { ALL_LOCALES, LOCALE_SEO, SEO_ROUTES, SITE_URL, localizedUrl, type RouteSeoEntry } from "@/lib/seo";
import { PROJECTS } from "@/data/projects";

type ChangeFreq = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

// Фиксированная дата последнего релиза контента (не сбрасывается искусственно при каждом перебилде)
const LAST_MODIFIED = new Date("2026-12-01T00:00:00.000Z");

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
    images?: string[]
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

    return locales.map((locale) => ({
        url: localizedUrl(locale, path),
        lastModified: LAST_MODIFIED,
        changeFrequency,
        priority,
        ...(alternates ? { alternates } : {}),
        ...(images && images.length > 0 ? { images } : {}),
    }));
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

    return entries;
}
