import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getRouteMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { RouteJsonLd } from "@/components/seo/json-ld";
import PageClient from "./client";
import { ThemedPage } from "@/components/home/themed-page";
import { TrScope } from "@/i18n/tr-scope";
import { PageFaq } from "@/components/faq/page-faq";
import { PAGE_FAQ } from "@/data/faq";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return getRouteMetadata("offers", locale);
}

export default async function Page({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    return (
        <TrScope route="offers">
            <RouteJsonLd routeKey="offers" locale={locale} pageType="WebPage" />
            <ThemedPage>
                <Breadcrumbs routeKey="offers" locale={locale} />
                <PageClient />
                <PageFaq items={PAGE_FAQ["offers"]} tone="home" />
            </ThemedPage>
        </TrScope>
    );
}
