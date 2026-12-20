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
    return getRouteMetadata("solutions-add-hosting", locale);
}

export default async function Page({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    return (
        <TrScope route="solutions/additional/hosting-server">
            <RouteJsonLd routeKey="solutions-add-hosting" locale={locale} />
            <Breadcrumbs routeKey="solutions-add-hosting" locale={locale} />
            <PageClient />
            <ServiceRelated serviceHref="/solutions/additional/hosting-server" locale={locale} />
        </TrScope>
    );
}
