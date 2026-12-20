import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getRouteMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { RouteJsonLd } from "@/components/seo/json-ld";
import { ServiceRelated } from "@/components/seo/service-related";
import PageClient from "./client";
import { TrScope } from "@/i18n/tr-scope";
import { PageFaq } from "@/components/faq/page-faq";
import { PAGE_FAQ } from "@/data/faq";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return getRouteMetadata("solutions-seo-opt", locale);
}

export default async function Page({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    return (
        <TrScope route="solutions/seo-opt">
            <RouteJsonLd routeKey="solutions-seo-opt" locale={locale} />
            <Breadcrumbs routeKey="solutions-seo-opt" locale={locale} />
            <PageClient />
            <PageFaq items={PAGE_FAQ["solutions/seo-opt"]} />
            <ServiceRelated serviceHref="/solutions/seo-opt" locale={locale} />
        </TrScope>
    );
}
