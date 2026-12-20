import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { SEO_ROUTES, getRouteMetadata, localizedUrl, normalizeLocale } from "@/lib/seo";
import { ItemListJsonLd, RouteJsonLd } from "@/components/seo/json-ld";
import { ServiceRelated } from "@/components/seo/service-related";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import PageClient from "./client";
import { TrScope } from "@/i18n/tr-scope";
import { PageFaq } from "@/components/faq/page-faq";
import { PAGE_FAQ } from "@/data/faq";

type Props = { params: Promise<{ locale: string }> };

const SOLUTIONS_LIST_KEYS = [
    "solutions-web-dev",
    "solutions-mobile-apps",
    "solutions-3d-design",
    "solutions-ai-chatbots",
    "solutions-security-audit",
    "solutions-seo-opt",
    "solutions-add-hosting",
    "solutions-add-domains",
    "solutions-add-admin",
    "solutions-add-maintenance",
] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return getRouteMetadata("solutions", locale);
}

export default async function Page({ params }: Props) {
    const { locale: rawLocale } = await params;
    const locale = normalizeLocale(rawLocale);
    setRequestLocale(locale);

    const items = SOLUTIONS_LIST_KEYS.map((key) => {
        const entry = SEO_ROUTES[key];
        const targetLocale = entry.indexedLocales.includes(locale) ? locale : "ru";
        return {
            name: entry.locales[locale].crumb,
            url: localizedUrl(targetLocale, entry.path),
        };
    });

    return (
        <TrScope route="solutions">
            <RouteJsonLd routeKey="solutions" locale={locale} pageType="CollectionPage" />
            <Breadcrumbs routeKey="solutions" locale={locale} />
            <ItemListJsonLd name={SEO_ROUTES.solutions.locales[locale].title} items={items} />
            <PageClient />
            <PageFaq items={PAGE_FAQ["solutions"]} />
            <ServiceRelated serviceHref="/solutions" locale={locale} />
        </TrScope>
    );
}
