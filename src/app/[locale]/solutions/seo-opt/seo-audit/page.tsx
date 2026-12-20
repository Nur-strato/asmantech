import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getRouteMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { RouteJsonLd } from "@/components/seo/json-ld";
import { ServiceRelated } from "@/components/seo/service-related";
import SeoAuditClient from "../seo-audit";
import { TrScope } from "@/i18n/tr-scope";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return getRouteMetadata("solutions-seo-audit", locale);
}

export default async function Page({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    return (
        <TrScope route="solutions/seo-opt/seo-audit">
            <RouteJsonLd routeKey="solutions-seo-audit" locale={locale} />
            <Breadcrumbs routeKey="solutions-seo-audit" locale={locale} />
            <SeoAuditClient />
            <ServiceRelated serviceHref="/solutions/seo-opt/seo-audit" locale={locale} />
        </TrScope>
    );
}
