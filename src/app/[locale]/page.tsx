import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/home/hero";
import { Services } from "@/components/home/services";
import { Work } from "@/components/home/work";
import { Process } from "@/components/home/process";
import { Guarantees } from "@/components/home/guarantees";
import { ContactCta } from "@/components/home/contact-cta";
import { TrustedBy } from "@/components/sections/trusted-by";
import { getRouteMetadata } from "@/lib/seo";
import { RouteJsonLd } from "@/components/seo/json-ld";
import { TrScope } from "@/i18n/tr-scope";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return getRouteMetadata("home", locale);
}

// Главная: первый экран → клиенты → услуги → проекты → процесс → гарантии → контакты
export default async function Home({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);

    return (
        <TrScope route="">
            <RouteJsonLd routeKey="home" locale={locale} pageType="WebPage" />
            <main className="home w-full overflow-x-clip pb-0">
                <Hero />
                <div className="mt-16 sm:mt-20">
                    <TrustedBy />
                </div>
                <div className="mt-16 space-y-8 pb-20 sm:mt-24 sm:space-y-12 sm:pb-28 lg:space-y-16">
                    <Services />
                    <Work />
                    <Process />
                    <Guarantees />
                    <ContactCta />
                </div>
            </main>
        </TrScope>
    );
}
