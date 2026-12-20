import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getRouteMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { RouteJsonLd } from "@/components/seo/json-ld";
import { ServiceRelated } from "@/components/seo/service-related";
import { ChatbotServicePage } from "../chatbot-service";
import { TrScope } from "@/i18n/tr-scope";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return getRouteMetadata("solutions-ai-website", locale);
}

export default async function Page({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    return (
        <TrScope route="solutions/ai-chatbots/website">
            <RouteJsonLd routeKey="solutions-ai-website" locale={locale} />
            <Breadcrumbs routeKey="solutions-ai-website" locale={locale} />
            <ChatbotServicePage id="website" />
            <ServiceRelated serviceHref="/solutions/ai-chatbots/website" locale={locale} />
        </TrScope>
    );
}
