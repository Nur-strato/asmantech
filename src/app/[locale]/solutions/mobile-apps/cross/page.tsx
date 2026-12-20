import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getRouteMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { RouteJsonLd } from "@/components/seo/json-ld";
import { ServiceRelated } from "@/components/seo/service-related";
import PageClient from "./client";
import { TrScope } from "@/i18n/tr-scope";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return getRouteMetadata("solutions-mobile-cross", locale);
}

export default async function Page({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    return (
        <TrScope route="solutions/mobile-apps/cross">
            <RouteJsonLd routeKey="solutions-mobile-cross" locale={locale} />
            <Breadcrumbs routeKey="solutions-mobile-cross" locale={locale} />
            <PageClient />
            <ServiceRelated serviceHref="/solutions/mobile-apps/cross" locale={locale} />
        </TrScope>
    );
}
