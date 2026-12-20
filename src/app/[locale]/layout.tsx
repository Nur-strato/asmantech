import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Header } from "@/components/sections/header";
import { Footer } from "@/components/sections/footer";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll";
import { fontVariables } from "@/app/fonts";
import { HOME_THEME_SCRIPT } from "@/lib/home-theme-script";
import { BRAND, LOCALE_SEO, SEO_ROUTES, SITE_URL, normalizeLocale } from "@/lib/seo";
import { SiteJsonLd } from "@/components/seo/json-ld";
import { Analytics } from "@/components/seo/analytics";
import { LayoutIntlProvider } from "@/i18n/tr-scope";

type Props = {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#ffffff" },
        { media: "(prefers-color-scheme: dark)", color: "#0A0A0A" },
    ],
};

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale: rawLocale } = await params;
    const locale = normalizeLocale(rawLocale);
    const localeMeta = LOCALE_SEO[locale];
    const homeCopy = SEO_ROUTES.home.locales[locale];
    const alternateLocale = routing.locales.filter((l) => l !== locale).map((l) => LOCALE_SEO[l].ogLocale);

    // Важно: НЕ задаём alternates.canonical, alternates.languages и openGraph.url на уровне layout,
    // чтобы дочерние страницы никогда не наследовали canonical главной страницы.
    return {
        metadataBase: new URL(SITE_URL),
        title: {
            default: homeCopy.title,
            template: `%s | ${BRAND.name}`,
        },
        description: homeCopy.description,
        applicationName: BRAND.name,
        authors: [{ name: BRAND.name, url: SITE_URL }],
        creator: BRAND.name,
        publisher: BRAND.name,
        category: "technology",
        other: {
            "geo.region": "KG-GB",
            "geo.placename": "Bishkek, Kyrgyzstan",
            "geo.position": "42.8746;74.5698",
            ICBM: "42.8746, 74.5698",
        },
        formatDetection: {
            email: false,
            address: false,
            telephone: false,
        },
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                "max-video-preview": -1,
                "max-image-preview": "large",
                "max-snippet": -1,
            },
        },
        openGraph: {
            type: "website",
            locale: localeMeta.ogLocale,
            alternateLocale,
            siteName: BRAND.name,
            title: homeCopy.title,
            description: homeCopy.description,
            images: [
                {
                    url: BRAND.ogImage,
                    width: 1200,
                    height: 630,
                    alt: homeCopy.title,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: homeCopy.title,
            description: homeCopy.description,
            images: [BRAND.ogImage],
        },
        icons: {
            icon: [
                { url: "/favicon.ico", sizes: "any" },
                { url: "/icon.png", sizes: "512x512", type: "image/png" },
            ],
            apple: [{ url: "/icon.png", sizes: "512x512", type: "image/png" }],
        },
        ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || process.env.NEXT_PUBLIC_YANDEX_VERIFICATION
            ? {
                  verification: {
                      ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
                          ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
                          : {}),
                      ...(process.env.NEXT_PUBLIC_YANDEX_VERIFICATION
                          ? { yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION }
                          : {}),
                  },
              }
            : {}),
    };
}

export default async function LocaleLayout({ children, params }: Props) {
    const { locale } = await params;
    if (!hasLocale(routing.locales, locale)) {
        notFound();
    }
    setRequestLocale(locale);

    const htmlLang = LOCALE_SEO[normalizeLocale(locale)].htmlLang;

    return (
        <html lang={htmlLang} className={`scroll-smooth ${fontVariables}`} suppressHydrationWarning>
            <head>
                {/* Тема главной до первой отрисовки (без вспышки) */}
                <script dangerouslySetInnerHTML={{ __html: HOME_THEME_SCRIPT }} />
                <SiteJsonLd locale={locale} />
            </head>
            <body className="min-h-screen flex flex-col bg-surface text-content font-sans antialiased selection:bg-ink selection:text-white">
                <LayoutIntlProvider>
                    <SmoothScrollProvider>
                        <Header />
                        <div className="flex-1">{children}</div>
                        <Footer />
                    </SmoothScrollProvider>
                </LayoutIntlProvider>
                <Analytics />
            </body>
        </html>
    );
}
