import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getRouteMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { RouteJsonLd } from "@/components/seo/json-ld";
import { ServiceRelated } from "@/components/seo/service-related";
import { AuditServicePage } from "../audit-service";
import { TrScope } from "@/i18n/tr-scope";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return getRouteMetadata("solutions-audit-performance", locale);
}

/* /solutions/security-audit/performance-audit — контент услуги в ../audit-data.ts */
export default async function Page({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    return (
        <TrScope route="solutions/security-audit/performance-audit">
            <RouteJsonLd routeKey="solutions-audit-performance" locale={locale} />
            <Breadcrumbs routeKey="solutions-audit-performance" locale={locale} />
            <AuditServicePage slug="performance-audit" />
            <ServiceRelated serviceHref="/solutions/security-audit/performance-audit" locale={locale} />
        </TrScope>
    );
}
