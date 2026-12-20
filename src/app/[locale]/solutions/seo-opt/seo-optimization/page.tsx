import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getRouteMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { RouteJsonLd } from "@/components/seo/json-ld";
import { ServiceRelated } from "@/components/seo/service-related";
import SeoOptimizationClient from "../seo-optimization";
import { TrScope } from "@/i18n/tr-scope";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return getRouteMetadata("solutions-seo-optimization", locale);
}

export default async function Page({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    return (
        <TrScope route="solutions/seo-opt/seo-optimization">
            <RouteJsonLd routeKey="solutions-seo-optimization" locale={locale} />
            <Breadcrumbs routeKey="solutions-seo-optimization" locale={locale} />
            <SeoOptimizationClient />
            <ServiceRelated serviceHref="/solutions/seo-opt/seo-optimization" locale={locale} />
        </TrScope>
    );
}
