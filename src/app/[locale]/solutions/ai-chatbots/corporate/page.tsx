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
    return getRouteMetadata("solutions-ai-corporate", locale);
}

export default async function Page({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    return (
        <TrScope route="solutions/ai-chatbots/corporate">
            <RouteJsonLd routeKey="solutions-ai-corporate" locale={locale} />
            <Breadcrumbs routeKey="solutions-ai-corporate" locale={locale} />
            <ChatbotServicePage id="corporate" />
            <ServiceRelated serviceHref="/solutions/ai-chatbots/corporate" locale={locale} />
        </TrScope>
    );
}
