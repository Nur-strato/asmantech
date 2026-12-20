import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getRouteMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { RouteJsonLd } from "@/components/seo/json-ld";
import { ServiceRelated } from "@/components/seo/service-related";
import AllInOneClient from "./client";
import { TrScope } from "@/i18n/tr-scope";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return getRouteMetadata("solutions-ai-all-in-one", locale);
}

/* Канонический адрес услуги AI All-in-One (/solutions/ai-chatbots/all-in-one); /all редиректит сюда (301) */
export default async function Page({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    return (
        <TrScope route="solutions/ai-chatbots/all-in-one">
            <RouteJsonLd routeKey="solutions-ai-all-in-one" locale={locale} />
            <Breadcrumbs routeKey="solutions-ai-all-in-one" locale={locale} />
            <AllInOneClient />
            <ServiceRelated serviceHref="/solutions/ai-chatbots/all-in-one" locale={locale} />
        </TrScope>
    );
}
