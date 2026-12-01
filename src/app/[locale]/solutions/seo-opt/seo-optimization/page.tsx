import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getRouteMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { RouteJsonLd } from "@/components/seo/json-ld";
import SeoOptimizationClient from "../seo-optimization";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return getRouteMetadata("solutions-seo-optimization", locale);
}

export default async function Page({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    return (
        <>
            <RouteJsonLd routeKey="solutions-seo-optimization" locale={locale} />
            <Breadcrumbs routeKey="solutions-seo-optimization" locale={locale} />
            <SeoOptimizationClient />
        </>
    );
}
