import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getRouteMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { RouteJsonLd } from "@/components/seo/json-ld";
import PageClient from "./client";
import { ThemedPage } from "@/components/home/themed-page";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return getRouteMetadata("contacts", locale);
}

export default async function Page({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    return (
        <>
            <RouteJsonLd routeKey="contacts" locale={locale} pageType="ContactPage" />
            <ThemedPage>
                <Breadcrumbs routeKey="contacts" locale={locale} />
                <PageClient />
            </ThemedPage>
        </>
    );
}
