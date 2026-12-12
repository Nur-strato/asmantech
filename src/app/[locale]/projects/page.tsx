import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { SEO_ROUTES, getRouteMetadata, localizedUrl, normalizeLocale } from "@/lib/seo";
import { ItemListJsonLd, RouteJsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { PROJECTS } from "@/data/projects";
import PageClient from "./client";
import { TrScope } from "@/i18n/tr-scope";
import { PageFaq } from "@/components/faq/page-faq";
import { PAGE_FAQ } from "@/data/faq";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return getRouteMetadata("projects", locale);
}

export default async function Page({ params }: Props) {
    const { locale: rawLocale } = await params;
    const locale = normalizeLocale(rawLocale);
    setRequestLocale(locale);

    const items = PROJECTS.filter((p) => p.featured).map((p) => ({
        name: p.title,
        url: localizedUrl(locale, `/projects/${p.slug}`),
        image: p.cover,
    }));

    return (
        <TrScope route="projects">
            <RouteJsonLd routeKey="projects" locale={locale} pageType="CollectionPage" />
            <Breadcrumbs routeKey="projects" locale={locale} />
            <ItemListJsonLd name={SEO_ROUTES.projects.locales[locale].title} items={items} />
            <PageClient />
            <PageFaq items={PAGE_FAQ["projects"]} />
        </TrScope>
    );
}
