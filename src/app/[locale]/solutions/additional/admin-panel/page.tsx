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
    return getRouteMetadata("solutions-add-admin", locale);
}

export default async function Page({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    return (
        <TrScope route="solutions/additional/admin-panel">
            <RouteJsonLd routeKey="solutions-add-admin" locale={locale} />
            <Breadcrumbs routeKey="solutions-add-admin" locale={locale} />
            <PageClient />
            <PageFaq items={PAGE_FAQ["solutions/additional/admin-panel"]} />
            <ServiceRelated serviceHref="/solutions/additional/admin-panel" locale={locale} />
        </TrScope>
    );
}
