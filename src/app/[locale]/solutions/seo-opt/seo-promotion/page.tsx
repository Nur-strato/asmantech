import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getRouteMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { RouteJsonLd } from "@/components/seo/json-ld";
import { ServiceRelated } from "@/components/seo/service-related";
import SeoPromotionClient from "../seo-promotion";
import { TrScope } from "@/i18n/tr-scope";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return getRouteMetadata("solutions-seo-promotion", locale);
}

export default async function Page({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    return (
        <TrScope route="solutions/seo-opt/seo-promotion">
            <RouteJsonLd routeKey="solutions-seo-promotion" locale={locale} />
            <Breadcrumbs routeKey="solutions-seo-promotion" locale={locale} />
            <SeoPromotionClient />
            <ServiceRelated serviceHref="/solutions/seo-opt/seo-promotion" locale={locale} />
        </TrScope>
    );
}
