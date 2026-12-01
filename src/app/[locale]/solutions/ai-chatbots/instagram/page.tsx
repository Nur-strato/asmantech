import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getRouteMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { RouteJsonLd } from "@/components/seo/json-ld";
import { ChatbotServicePage } from "../chatbot-service";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return getRouteMetadata("solutions-ai-instagram", locale);
}

export default async function Page({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    return (
        <>
            <RouteJsonLd routeKey="solutions-ai-instagram" locale={locale} />
            <Breadcrumbs routeKey="solutions-ai-instagram" locale={locale} />
            <ChatbotServicePage id="instagram" />
        </>
    );
}
