import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";

// Основной домен — asmantech.kg (с 01.01.2027). asmantech.com и www — только редиректы в настройках Vercel → Domains.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://asmantech.kg").replace(/\/+$/, "");

export const BRAND = {
    name: "Asman Tech",
    legalName: "Asman Tech IT Agency",
    phone: "+996755275270",
    phoneDisplay: "+996 755 275 270",
    email: "hello@asmantech.com",
    city: "Bishkek",
    country: "KG",
    ogImage: "/og-image.png",
    logo: "/icon.png",
    telegram: "https://t.me/AsmanTech",
    whatsapp: "https://wa.me/996755275270",
    instagram: "https://www.instagram.com/asman_tech_/",
    twogis: "https://go.2gis.com/hiahk",
    github: "https://github.com/Nur-strato",
} as const;

export const ALL_LOCALES: readonly Locale[] = ["ru", "en", "kg"];
export const RU_ONLY: readonly Locale[] = ["ru"];
export const NO_INDEX_LOCALES: readonly Locale[] = [];

export const LOCALE_SEO: Record<
    Locale,
    {
        prefix: string;
        htmlLang: string;
        hreflang: string;
        ogLocale: string;
        inLanguage: string;
    }
> = {
    ru: { prefix: "", htmlLang: "ru", hreflang: "ru", ogLocale: "ru_RU", inLanguage: "ru" },
    en: { prefix: "/en", htmlLang: "en", hreflang: "en", ogLocale: "en_US", inLanguage: "en" },
    // URL остаётся /kg, а ISO 639-1 код кыргызского языка для <html lang>, hreflang и OG — ky / ky_KG
    kg: { prefix: "/kg", htmlLang: "ky", hreflang: "ky", ogLocale: "ky_KG", inLanguage: "ky" },
};

export function normalizeLocale(locale: string): Locale {
    return (routing.locales as readonly string[]).includes(locale) ? (locale as Locale) : routing.defaultLocale;
}

export function normalizePath(path: string): string {
    if (!path || path === "/") return "";
    const trimmed = path.replace(/\/+$/, "");
    return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

/** Локализованный путь с учётом localePrefix: "as-needed" (ru без префикса) */
export function localizedPath(locale: Locale, path: string): string {
    const clean = normalizePath(path);
    const { prefix } = LOCALE_SEO[locale];
    if (!prefix) return clean || "/";
    return `${prefix}${clean}`;
}

/** Полный канонический URL без лишнего слэша в конце */
export function localizedUrl(locale: Locale, path: string): string {
    const p = localizedPath(locale, path);
    return p === "/" ? SITE_URL : `${SITE_URL}${p}`;
}

/**
 * Самоссылающийся canonical и взаимные hreflang-ссылки.
 * В hreflang включаются только локали из indexedLocales (непереведённые версии не попадают в hreflang-кластер).
 */
export function buildAlternates(
    locale: Locale,
    path: string,
    indexedLocales: readonly Locale[] = ALL_LOCALES
): NonNullable<Metadata["alternates"]> {
    const canonical = localizedUrl(locale, path);

    if (indexedLocales.length <= 1 || !indexedLocales.includes(locale)) {
        return { canonical };
    }

    const languages: Record<string, string> = {};
    for (const loc of indexedLocales) {
        languages[LOCALE_SEO[loc].hreflang] = localizedUrl(loc, path);
    }
    const defaultLoc = indexedLocales.includes(routing.defaultLocale) ? routing.defaultLocale : indexedLocales[0];
    languages["x-default"] = localizedUrl(defaultLoc, path);

    return {
        canonical,
        languages,
    };
}

export interface PageMetadataOptions {
    locale: string;
    path: string;
    title: string;
    description: string;
    keywords?: string[];
    image?: string;
    imageWidth?: number;
    imageHeight?: number;
    imageAlt?: string;
    absoluteTitle?: boolean;
    ogType?: "website" | "article" | "profile";
    noIndex?: boolean;
    followOnNoIndex?: boolean;
    indexedLocales?: readonly Locale[];
}

export function buildPageMetadata({
    locale: rawLocale,
    path,
    title,
    description,
    keywords,
    image = BRAND.ogImage,
    imageWidth = 1200,
    imageHeight = 630,
    imageAlt,
    absoluteTitle = false,
    ogType = "website",
    noIndex = false,
    followOnNoIndex = true,
    indexedLocales = ALL_LOCALES,
}: PageMetadataOptions): Metadata {
    const locale = normalizeLocale(rawLocale);
    const meta = LOCALE_SEO[locale];
    const url = localizedUrl(locale, path);
    const fullTitle = absoluteTitle ? title : `${title} | ${BRAND.name}`;
    const shouldNoIndex = noIndex || !indexedLocales.includes(locale);
    const alternateLocale = shouldNoIndex ? [] : indexedLocales.filter((l) => l !== locale).map((l) => LOCALE_SEO[l].ogLocale);

    return {
        title: absoluteTitle ? { absolute: title } : title,
        description,
        ...(keywords && keywords.length > 0 ? { keywords } : {}),
        alternates: buildAlternates(locale, path, shouldNoIndex ? [] : indexedLocales),
        robots: shouldNoIndex
            ? { index: false, follow: followOnNoIndex }
            : {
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
            type: ogType,
            locale: meta.ogLocale,
            ...(alternateLocale.length > 0 ? { alternateLocale } : {}),
            url,
            siteName: BRAND.name,
            title: fullTitle,
            description,
            images: [
                {
                    url: image,
                    width: imageWidth,
                    height: imageHeight,
                    alt: imageAlt || fullTitle,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: fullTitle,
            description,
            images: [image],
        },
    };
}

type LocalizedSeoCopy = {
    title: string;
    description: string;
    keywords: string[];
    crumb: string;
};

export interface RouteSeoEntry {
    path: string;
    parent?: string;
    priority: number;
    changeFrequency: "weekly" | "monthly" | "yearly";
    absoluteTitle?: boolean;
    serviceCategory?: string;
    /** Реальная стартовая цена услуги в KGS (базовая, до скидки) для Schema.org Offer */
    startingPriceKgs?: number;
    priceUnit?: "flat" | "from" | "monthly" | "per_sqm";
    /** Участвует ли услуга в текущей акции −50% (синхронизировано с PromoPrice) */
    promoDiscount?: boolean;
    /** Изображение страницы для Image Sitemap */
    sitemapImage?: string;
    /** Локали с полноценным переведённым контентом (только они индексируются и попадают в sitemap/hreflang) */
    indexedLocales: readonly Locale[];
    locales: Record<Locale, LocalizedSeoCopy>;
}

export const SEO_ROUTES = {
    home: {
        path: "/",
        priority: 1.0,
        changeFrequency: "weekly",
        absoluteTitle: true,
        sitemapImage: "/og-image.png",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Сайты, приложения, 3D и SEO в Бишкеке — Asman Tech",
                description:
                    "Разработка сайтов, мобильных приложений и 3D, SEO-продвижение в Бишкеке и Кыргызстане. IT-студия Asman Tech: работаем по договору и с гарантией.",
                keywords: [
                    "разработка сайтов Бишкек",
                    "создание сайтов Кыргызстан",
                    "IT-компания Бишкек",
                    "мобильные приложения Бишкек",
                    "AI-чатботы Бишкек",
                    "SEO продвижение Бишкек",
                    "Asman Tech",
                ],
                crumb: "Главная",
            },
            en: {
                title: "Websites, Apps, 3D & SEO in Bishkek — Asman Tech",
                description:
                    "Website, mobile app and 3D development plus SEO promotion in Bishkek, Kyrgyzstan. Asman Tech is an IT studio that works under contract with a guarantee.",
                keywords: [
                    "web development Bishkek",
                    "IT company Kyrgyzstan",
                    "software studio Bishkek",
                    "mobile app development Kyrgyzstan",
                    "AI chatbots Bishkek",
                    "SEO agency Bishkek",
                    "Asman Tech",
                ],
                crumb: "Home",
            },
            kg: {
                title: "Бишкекте сайт, тиркеме, 3D жана SEO — Asman Tech",
                description:
                    "Бишкекте жана Кыргызстанда сайт, мобилдик тиркеме жана 3D иштеп чыгуу, SEO-илгерилетүү. Asman Tech IT-студиясы келишим жана кепилдик менен иштейт.",
                keywords: [
                    "сайт жасоо Бишкек",
                    "сайт иштеп чыгуу Кыргызстан",
                    "IT-компания Бишкек",
                    "мобилдик тиркемелер Бишкек",
                    "AI-чатботтор Бишкек",
                    "SEO оптимизация Бишкек",
                    "Asman Tech",
                ],
                crumb: "Башкы бет",
            },
        },
    },
    solutions: {
        path: "/solutions",
        parent: "home",
        priority: 0.9,
        changeFrequency: "weekly",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "IT-услуги и разработка под ключ в Бишкеке",
                description:
                    "IT-решения Asman Tech в Бишкеке и Кыргызстане: разработка сайтов, мобильные приложения, 3D, SEO-продвижение, AI-чатботы и аудит по договору.",
                keywords: ["IT-услуги Бишкек", "разработка под ключ Кыргызстан", "веб-студия Бишкек", "цифровые решения Бишкек"],
                crumb: "Решения",
            },
            en: {
                title: "IT Solutions & Engineering in Bishkek",
                description:
                    "Asman Tech IT services in Bishkek, Kyrgyzstan: web development, iOS & Android apps, 3D, SEO promotion, AI chatbots and security audits.",
                keywords: ["IT solutions Bishkek", "software engineering Kyrgyzstan", "web development Bishkek", "SEO services Kyrgyzstan"],
                crumb: "Solutions",
            },
            kg: {
                title: "Бишкектеги IT-чечимдер жана кызматтар",
                description:
                    "Бишкек жана Кыргызстан үчүн Asman Tech IT-кызматтары: сайттар, мобилдик тиркемелер, 3D, SEO-илгерилетүү, AI-чатботтор жана аудит келишим менен.",
                keywords: ["IT-кызматтар Бишкек", "Кыргызстан IT чечимдер", "сайт жана тиркеме Бишкек"],
                crumb: "Чечимдер",
            },
        },
    },
    "solutions-web-dev": {
        path: "/solutions/web-dev",
        parent: "solutions",
        priority: 0.9,
        changeFrequency: "monthly",
        serviceCategory: "Web Development",
        startingPriceKgs: 15000,
        priceUnit: "from",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Разработка сайтов под ключ в Бишкеке",
                description:
                    "Создание сайтов в Бишкеке и Кыргызстане: лендинги от 15 000 сом, корпоративные сайты, магазины и платформы на Next.js с SEO-базой и договором.",
                keywords: ["разработка сайтов Бишкек", "создание сайта Бишкек", "заказать сайт Кыргызстан", "интернет-магазин Бишкек", "лендинг Бишкек"],
                crumb: "Разработка сайтов",
            },
            en: {
                title: "Website Development in Bishkek, Kyrgyzstan",
                description:
                    "Custom websites in Bishkek & Kyrgyzstan: landing pages, corporate sites, e-commerce, and Next.js platforms with local SEO and fixed KGS pricing.",
                keywords: ["website development Bishkek", "web agency Kyrgyzstan", "Next.js developers Bishkek", "e-commerce Bishkek"],
                crumb: "Website Development",
            },
            kg: {
                title: "Бишкекте толук даяр сайттарды жасоо",
                description:
                    "Бишкекте жана Кыргызстанда сайт иштеп чыгуу: лендингдер, корпоративдик сайттар, интернет-дүкөндөр жана Next.js платформалары келишим кепилдиги менен.",
                keywords: ["сайт жасоо Бишкек", "сайт буюртма берүү Кыргызстан", "корпоративдик сайт Бишкек", "интернет-дүкөн Бишкек"],
                crumb: "Сайт иштеп чыгуу",
            },
        },
    },
    "solutions-mobile-apps": {
        path: "/solutions/mobile-apps",
        parent: "solutions",
        priority: 0.9,
        changeFrequency: "monthly",
        serviceCategory: "Mobile App Development",
        startingPriceKgs: 139000,
        priceUnit: "from",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Мобильные приложения iOS и Android в Бишкеке",
                description:
                    "Разработка мобильных приложений в Бишкеке и Кыргызстане под ключ: нативные iOS/Android и кроссплатформенные на Flutter/React Native до релиза в сторах.",
                keywords: ["разработка мобильных приложений Бишкек", "создание приложений Кыргызстан", "iOS Android Бишкек", "Flutter Бишкек"],
                crumb: "Мобильные приложения",
            },
            en: {
                title: "Mobile App Development in Bishkek (iOS/Android)",
                description:
                    "Native and cross-platform iOS & Android app development in Bishkek, Kyrgyzstan — from UX/UI and backend APIs to App Store and Google Play release.",
                keywords: ["mobile app development Bishkek", "iOS Android apps Kyrgyzstan", "Flutter agency Bishkek", "React Native Kyrgyzstan"],
                crumb: "Mobile Apps",
            },
            kg: {
                title: "Бишкекте iOS жана Android тиркемелерин жасоо",
                description:
                    "Бишкекте жана Кыргызстанда iOS жана Android мобилдик тиркемелерин MVPден App Store менен Google Play'ге жарыялоого чейин келишим менен иштеп чыгабыз.",
                keywords: ["мобилдик тиркеме жасоо Бишкек", "iOS тиркеме Кыргызстан", "Android тиркеме Бишкек"],
                crumb: "Мобилдик тиркемелер",
            },
        },
    },
    "solutions-mobile-ios": {
        path: "/solutions/mobile-apps/ios",
        parent: "solutions-mobile-apps",
        priority: 0.8,
        changeFrequency: "monthly",
        serviceCategory: "iOS App Development",
        startingPriceKgs: 139000,
        priceUnit: "from",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Разработка iOS-приложений в Бишкеке (Swift)",
                description:
                    "Создание нативных iOS-приложений в Бишкеке на Swift и SwiftUI для iPhone и iPad: гайдлайны Apple, интеграция API и публикация в App Store по договору.",
                keywords: ["разработка iOS приложений Бишкек", "Swift разработчики Кыргызстан", "приложение для iPhone Бишкек", "App Store"],
                crumb: "iOS-приложения",
            },
            en: {
                title: "iOS App Development in Bishkek (Swift)",
                description:
                    "Native iPhone and iPad apps built in Bishkek, Kyrgyzstan with Swift & SwiftUI — backend API integration, Apple HIG compliance, and App Store release.",
                keywords: ["iOS app development Bishkek", "Swift developers Kyrgyzstan", "iPhone app studio Bishkek"],
                crumb: "iOS Apps",
            },
            kg: {
                title: "Бишкекте Swift iOS тиркемелерин жасоо",
                description:
                    "Бишкекте iPhone жана iPad үчүн Swift/SwiftUI нативдик тиркемелерин иштеп чыгуу, API интеграциялоо жана App Store'го жарыялоо келишим менен.",
                keywords: ["iOS тиркеме жасоо Бишкек", "Swift Кыргызстан", "App Store жарыялоо"],
                crumb: "iOS тиркемелери",
            },
        },
    },
    "solutions-mobile-android": {
        path: "/solutions/mobile-apps/android",
        parent: "solutions-mobile-apps",
        priority: 0.8,
        changeFrequency: "monthly",
        serviceCategory: "Android App Development",
        startingPriceKgs: 139000,
        priceUnit: "from",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Разработка Android-приложений в Бишкеке",
                description:
                    "Нативные Android-приложения в Бишкеке на Kotlin и Jetpack Compose: стабильная работа, офлайн-режим, push-уведомления и публикация в Google Play.",
                keywords: ["разработка Android приложений Бишкек", "Kotlin разработка Кыргызстан", "приложение Android Бишкек", "Google Play"],
                crumb: "Android-приложения",
            },
            en: {
                title: "Android App Development in Bishkek (Kotlin)",
                description:
                    "Reliable native Android apps built in Bishkek, Kyrgyzstan with Kotlin & Jetpack Compose — offline support, push notifications, and Google Play release.",
                keywords: ["Android app development Bishkek", "Kotlin developers Kyrgyzstan", "Google Play launch Bishkek"],
                crumb: "Android Apps",
            },
            kg: {
                title: "Бишкекте Kotlin Android тиркемелери",
                description:
                    "Бишкекте Kotlin жана Jetpack Compose негизиндеги Android тиркемелерин иштеп чыгуу: офлайн-режим, push-билдирмелер жана Google Play'ге чыгаруу.",
                keywords: ["Android тиркеме жасоо Бишкек", "Kotlin Кыргызстан", "Google Play"],
                crumb: "Android тиркемелери",
            },
        },
    },
    "solutions-mobile-cross": {
        path: "/solutions/mobile-apps/cross",
        parent: "solutions-mobile-apps",
        priority: 0.8,
        changeFrequency: "monthly",
        serviceCategory: "Cross-Platform Mobile Development",
        startingPriceKgs: 190000,
        priceUnit: "from",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Приложения на Flutter и React Native в Бишкеке",
                description:
                    "Кроссплатформенная разработка в Бишкеке и Кыргызстане сразу для iOS и Android на Flutter/React Native: запуск быстрее на 40% и экономия бюджета.",
                keywords: ["Flutter разработка Бишкек", "React Native Бишкек", "кроссплатформенные приложения Кыргызстан"],
                crumb: "Кроссплатформенные",
            },
            en: {
                title: "Flutter & React Native Apps in Bishkek",
                description:
                    "Cross-platform iOS & Android app engineering in Bishkek, Kyrgyzstan with Flutter or React Native — one codebase, 40% faster launch, fixed budget.",
                keywords: ["Flutter development Bishkek", "React Native Kyrgyzstan", "cross-platform apps Bishkek"],
                crumb: "Cross-Platform",
            },
            kg: {
                title: "Бишкекте Flutter / React Native тиркемелер",
                description:
                    "Бишкекте iOS жана Android үчүн бирдиктүү код базасында Flutter / React Native тиркемелерин тез иштеп чыгуу жана бюджетти үнөмдөө.",
                keywords: ["Flutter Бишкек", "React Native Кыргызстан", "кроссплатформалуу тиркеме"],
                crumb: "Кроссплатформалуу",
            },
        },
    },
    "solutions-3d-design": {
        path: "/solutions/3d-design",
        parent: "solutions",
        priority: 0.9,
        changeFrequency: "monthly",
        serviceCategory: "3D Interactive & Visualization",
        startingPriceKgs: 4900,
        priceUnit: "from",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "3D-сайты и 3D-визуализация в Бишкеке",
                description:
                    "Интерактивные 3D-сайты на Three.js/WebGL, 3D-визуализация товаров и ЖК в Бишкеке и Кыргызстане с плавными 60 FPS в браузере и на смартфонах.",
                keywords: ["3D визуализация Бишкек", "3D сайты Кыргызстан", "архитектурная визуализация Бишкек", "Three.js Бишкек"],
                crumb: "3D-разработка",
            },
            en: {
                title: "3D Websites & Visualization in Bishkek",
                description:
                    "Interactive Three.js & WebGL websites, 3D product viewers, and architectural visualization in Bishkek, Kyrgyzstan optimized for 60 FPS on mobile.",
                keywords: ["3D visualization Bishkek", "3D websites Kyrgyzstan", "architectural 3D Bishkek", "Three.js studio Kyrgyzstan"],
                crumb: "3D Development",
            },
            kg: {
                title: "Бишкекте 3D-сайттар жана 3D-визуализация",
                description:
                    "Бишкекте жана Кыргызстанда Three.js/WebGL интерактивдүү 3D-сайттары, товарлардын жана курулуш объекттеринин 3D-визуализациясы.",
                keywords: ["3D визуализация Бишкек", "3D сайттар Кыргызстан", "архитектуралык 3D Бишкек"],
                crumb: "3D иштеп чыгуу",
            },
        },
    },
    "solutions-3d-websites": {
        path: "/solutions/3d-design/3d-websites",
        parent: "solutions-3d-design",
        priority: 0.8,
        changeFrequency: "monthly",
        serviceCategory: "3D Website Development",
        startingPriceKgs: 59000,
        priceUnit: "from",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Интерактивные 3D-сайты в Бишкеке (Three.js)",
                description:
                    "Разработка имиджевых 3D-сайтов в Бишкеке и Кыргызстане на WebGL/Three.js: интерактивные сцены, быстрая загрузка, SEO-оптимизация и мобильная версия.",
                keywords: ["разработка 3D сайтов Бишкек", "интерактивный сайт Кыргызстан", "WebGL сайт Бишкек"],
                crumb: "3D-сайты",
            },
            en: {
                title: "Interactive 3D Websites in Bishkek",
                description:
                    "Standout interactive 3D websites engineered in Bishkek, Kyrgyzstan with Three.js and WebGL — fast loading, mobile optimization, and full SEO.",
                keywords: ["3D website development Bishkek", "Three.js website Kyrgyzstan", "WebGL agency Bishkek"],
                crumb: "3D Websites",
            },
            kg: {
                title: "Бишкекте интерактивдүү 3D-сайттар (Three.js)",
                description:
                    "Бишкекте WebGL/Three.js интерактивдүү сценалары бар имидждик 3D-сайттарды тез жүктөлүү, SEO-оптимизация жана мобилдик версия менен жасайбыз.",
                keywords: ["3D сайт жасоо Бишкек", "Three.js Кыргызстан", "WebGL сайт"],
                crumb: "3D-сайттар",
            },
        },
    },
    "solutions-3d-product": {
        path: "/solutions/3d-design/product-visualization",
        parent: "solutions-3d-design",
        priority: 0.8,
        changeFrequency: "monthly",
        serviceCategory: "3D Product Visualization",
        startingPriceKgs: 4900,
        priceUnit: "from",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "3D-визуализация товаров в Бишкеке",
                description:
                    "Фотореалистичные 3D-модели товаров, 360° просмотрщики и конфигураторы в Бишкеке и Кыргызстане для интернет-магазинов, маркетплейсов и рекламы.",
                keywords: ["3D визуализация товаров Бишкек", "предметная 3D визуализация Кыргызстан", "3D конфигуратор Бишкек"],
                crumb: "Визуализация товаров",
            },
            en: {
                title: "3D Product Visualization in Bishkek",
                description:
                    "Photorealistic 3D product renders, 360° viewers, and real-time web configurators in Bishkek, Kyrgyzstan for e-commerce stores and launches.",
                keywords: ["3D product visualization Bishkek", "3D product configurator Kyrgyzstan", "e-commerce 3D Bishkek"],
                crumb: "Product Visualization",
            },
            kg: {
                title: "Бишкекте товарлардын 3D-визуализациясы",
                description:
                    "Бишкектеги интернет-дүкөндөр, маркетплейстер жана жарнама үчүн товарлардын фотореалисттик 3D-моделдери жана 360° интерактивдүү көрсөткүчтөрү.",
                keywords: ["товар 3D визуализация Бишкек", "3D конфигуратор Кыргызстан", "360 көрсөтүү"],
                crumb: "Товарлардын визуализациясы",
            },
        },
    },
    "solutions-3d-arch": {
        path: "/solutions/3d-design/architectural-visualization",
        parent: "solutions-3d-design",
        priority: 0.8,
        changeFrequency: "monthly",
        serviceCategory: "Architectural 3D Visualization",
        startingPriceKgs: 500,
        priceUnit: "per_sqm",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Архитектурная 3D-визуализация в Бишкеке",
                description:
                    "3D-визуализация жилых комплексов, фасадов, планировок и интерьеров для застройщиков и студий Бишкека и Кыргызстана от 500 сом/м² с 3D-туром.",
                keywords: ["архитектурная 3D визуализация Бишкек", "визуализация ЖК Бишкек", "3D интерьер Кыргызстан", "рендер зданий Бишкек"],
                crumb: "Архитектурная визуализация",
            },
            en: {
                title: "Architectural 3D Visualization in Bishkek",
                description:
                    "Photorealistic exterior, interior, and floor-plan 3D rendering for real estate developers and architects in Bishkek, Kyrgyzstan from 500 KGS/m².",
                keywords: ["architectural 3D visualization Bishkek", "real estate rendering Kyrgyzstan", "interior 3D Bishkek"],
                crumb: "Architectural Visualization",
            },
            kg: {
                title: "Бишкекте архитектуралык 3D-визуализация",
                description:
                    "Бишкектеги жана Кыргызстандагы курулуш компаниялары үчүн турак жай комплекстеринин, фасаддардын, планировкалардын жана интерьерлердин 3D-визуализациясы.",
                keywords: ["архитектуралык 3D визуализация Бишкек", "интерьер 3D Бишкек", "ЖК визуализациясы Кыргызстан"],
                crumb: "Архитектуралык визуализация",
            },
        },
    },
    "solutions-ai-chatbots": {
        path: "/solutions/ai-chatbots",
        parent: "solutions",
        priority: 0.9,
        changeFrequency: "monthly",
        serviceCategory: "AI Chatbots & Automation",
        startingPriceKgs: 19000,
        priceUnit: "from",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "AI-чатботы для бизнеса в Бишкеке 24/7",
                description:
                    "Разработка AI-чатботов в Бишкеке и Кыргызстане для сайта, WhatsApp и Instagram: ответы на русском и кыргызском, база знаний и интеграция с CRM.",
                keywords: ["AI чатботы Бишкек", "чатбот WhatsApp Бишкек", "чатбот Instagram Кыргызстан", "ИИ бот для бизнеса Бишкек"],
                crumb: "AI-чатботы",
            },
            en: {
                title: "AI Chatbots for Business in Bishkek",
                description:
                    "24/7 custom AI chatbots in Bishkek, Kyrgyzstan for websites, WhatsApp Business API, and Instagram Direct — Russian, Kyrgyz & English support with CRM.",
                keywords: ["AI chatbots Bishkek", "WhatsApp AI bot Kyrgyzstan", "Instagram chatbot Bishkek", "business automation Kyrgyzstan"],
                crumb: "AI Chatbots",
            },
            kg: {
                title: "Бишкекте бизнес үчүн AI-чатботтор 24/7",
                description:
                    "Бишкек жана Кыргызстан бизнеси үчүн сайт, WhatsApp жана Instagram AI-чатботтору: кыргыз жана орус тилдеринде 24/7 жооп берүү жана CRM интеграциясы.",
                keywords: ["AI чатботтор Бишкек", "WhatsApp бот Кыргызстан", "Instagram бот Бишкек"],
                crumb: "AI-чатботтор",
            },
        },
    },
    "solutions-ai-all-in-one": {
        path: "/solutions/ai-chatbots/all-in-one",
        parent: "solutions-ai-chatbots",
        priority: 0.8,
        changeFrequency: "monthly",
        serviceCategory: "Omnichannel AI Chatbot",
        startingPriceKgs: 59000,
        priceUnit: "from",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "AI All-in-One: единый бот для бизнеса в КР",
                description:
                    "Омниканальный AI-ассистент в Бишкеке для сайта, WhatsApp и Instagram одновременно: единое окно диалогов, общая база знаний и передача заявок в CRM.",
                keywords: ["единый AI чатбот Бишкек", "омниканальный бот Кыргызстан", "бот для сайта WhatsApp Instagram Бишкек"],
                crumb: "AI All-in-One",
            },
            en: {
                title: "AI All-in-One Omnichannel Bot in Bishkek",
                description:
                    "Unified AI assistant in Bishkek, Kyrgyzstan across website chat, WhatsApp, and Instagram Direct with shared company knowledge base and CRM sync.",
                keywords: ["omnichannel AI chatbot Bishkek", "all-in-one chatbot Kyrgyzstan", "unified inbox bot Bishkek"],
                crumb: "AI All-in-One",
            },
            kg: {
                title: "AI All-in-One: КР бизнеси үчүн бирдиктүү бот",
                description:
                    "Бишкекте сайт, WhatsApp жана Instagram каналдарын бир терезеде бириктирген AI-ассистент: билим базасы жана CRM менен интеграция.",
                keywords: ["бирдиктүү AI чатбот Бишкек", "WhatsApp Instagram бот Кыргызстан"],
                crumb: "AI All-in-One",
            },
        },
    },
    "solutions-ai-website": {
        path: "/solutions/ai-chatbots/website",
        parent: "solutions-ai-chatbots",
        priority: 0.8,
        changeFrequency: "monthly",
        serviceCategory: "Website AI Chatbot",
        startingPriceKgs: 19000,
        priceUnit: "from",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "AI-чатбот для сайта в Бишкеке — 24/7",
                description:
                    "Умный AI-виджет на сайт для компаний Бишкека и Кыргызстана: консультирует по услугам и ценам в сомах, собирает контакты 24/7 и передаёт заявки в CRM.",
                keywords: ["AI чатбот для сайта Бишкек", "онлайн консультант AI Кыргызстан", "виджет чатбота Бишкек"],
                crumb: "Чатбот для сайта",
            },
            en: {
                title: "Website AI Chatbot in Bishkek — 24/7",
                description:
                    "Embeddable AI chat widget for businesses in Bishkek & Kyrgyzstan: answers questions from your knowledge base, qualifies leads 24/7, and syncs with CRM.",
                keywords: ["website AI chatbot Bishkek", "AI chat widget Kyrgyzstan", "lead capture bot Bishkek"],
                crumb: "Website Chatbot",
            },
            kg: {
                title: "Бишкекте сайт үчүн AI-чатбот — 24/7",
                description:
                    "Бишкектеги жана Кыргызстандагы сайттар үчүн AI-виджет: кызматтар жана баалар боюнча 24/7 жооп берет, кардарлардын байланышын CRMге өткөрөт.",
                keywords: ["сайт үчүн AI чатбот Бишкек", "онлайн кеңешчи Кыргызстан"],
                crumb: "Сайт үчүн чатбот",
            },
        },
    },
    "solutions-ai-whatsapp": {
        path: "/solutions/ai-chatbots/whatsapp",
        parent: "solutions-ai-chatbots",
        priority: 0.8,
        changeFrequency: "monthly",
        serviceCategory: "WhatsApp AI Chatbot",
        startingPriceKgs: 29000,
        priceUnit: "from",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "AI-чатбот для WhatsApp в Бишкеке (API)",
                description:
                    "Официальный AI-бот для WhatsApp Business API в Бишкеке и Кыргызстане: мгновенные ответы 24/7, приём заказов, запись клиентов и интеграция с CRM.",
                keywords: ["AI чатбот WhatsApp Бишкек", "WhatsApp Business API Кыргызстан", "автоматизация WhatsApp Бишкек"],
                crumb: "Чатбот для WhatsApp",
            },
            en: {
                title: "WhatsApp AI Chatbot in Bishkek (API)",
                description:
                    "Official WhatsApp Business API AI bot in Bishkek, Kyrgyzstan for instant 24/7 replies, order intake, booking, human handoff, and CRM sync.",
                keywords: ["WhatsApp AI chatbot Bishkek", "WhatsApp Business API Kyrgyzstan", "WhatsApp automation Bishkek"],
                crumb: "WhatsApp Chatbot",
            },
            kg: {
                title: "Бишкекте WhatsApp AI-чатботу (API)",
                description:
                    "Бишкек жана Кыргызстан үчүн расмий WhatsApp Business API AI-боту: 24/7 тез жооп берүү, буюртма кабыл алуу, жазуу жана CRM интеграциясы.",
                keywords: ["WhatsApp AI чатбот Бишкек", "WhatsApp Business API Кыргызстан"],
                crumb: "WhatsApp чатботу",
            },
        },
    },
    "solutions-ai-instagram": {
        path: "/solutions/ai-chatbots/instagram",
        parent: "solutions-ai-chatbots",
        priority: 0.8,
        changeFrequency: "monthly",
        serviceCategory: "Instagram AI Chatbot",
        startingPriceKgs: 29000,
        priceUnit: "from",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "AI-чатбот для Instagram Direct в Бишкеке",
                description:
                    "Автоматизация продаж в Instagram для бизнеса в Бишкеке и Кыргызстане: бот отвечает в Direct и на комментарии за секунды и фиксирует заявки в CRM.",
                keywords: ["AI чатбот Instagram Бишкек", "автоответчик Instagram Direct Кыргызстан", "бот для продаж Instagram Бишкек"],
                crumb: "Чатбот для Instagram",
            },
            en: {
                title: "Instagram Direct AI Chatbot in Bishkek",
                description:
                    "Automate Instagram sales & support in Bishkek, Kyrgyzstan: instant AI replies in Direct and comments, catalog guidance, and automatic CRM capture.",
                keywords: ["Instagram AI chatbot Bishkek", "Instagram Direct automation Kyrgyzstan", "social commerce bot Bishkek"],
                crumb: "Instagram Chatbot",
            },
            kg: {
                title: "Бишкекте Instagram Direct AI-чатботу",
                description:
                    "Бишкек жана Кыргызстан бизнеси үчүн Instagram сатууну автоматташтыруу: Direct жана комментарийлерге секунд ичинде жооп берүү жана CRMге өтүнмө жөнөтүү.",
                keywords: ["Instagram AI чатбот Бишкек", "Instagram Direct автоматташтыруу Кыргызстан"],
                crumb: "Instagram чатботу",
            },
        },
    },
    "solutions-ai-corporate": {
        path: "/solutions/ai-chatbots/corporate",
        parent: "solutions-ai-chatbots",
        priority: 0.8,
        changeFrequency: "monthly",
        serviceCategory: "Corporate AI Assistant",
        startingPriceKgs: 79000,
        priceUnit: "from",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Корпоративный AI-ассистент (RAG) в Бишкеке",
                description:
                    "Приватный корпоративный AI-бот для компаний Бишкека и Кыргызстана: поиск по регламентам, договорам и внутренним базам с контролем доступа.",
                keywords: ["корпоративный AI ассистент Бишкек", "RAG поиск по документам Кыргызстан", "внутренний AI бот Бишкек"],
                crumb: "Корпоративный AI",
            },
            en: {
                title: "Corporate AI Assistant (RAG) in Bishkek",
                description:
                    "Private internal AI assistant for enterprises in Bishkek & Kyrgyzstan: search SOPs, contracts, and internal docs with role-based access control.",
                keywords: ["corporate AI assistant Bishkek", "enterprise RAG chatbot Kyrgyzstan", "internal AI Bishkek"],
                crumb: "Corporate AI",
            },
            kg: {
                title: "Бишкекте корпоративдик AI-ассистент (RAG)",
                description:
                    "Бишкек жана Кыргызстан компаниялары үчүн жабык корпоративдик AI-бот: регламенттер, документтер жана ички базалар боюнча коопсуз издөө.",
                keywords: ["корпоративдик AI ассистент Бишкек", "RAG документ издөө Кыргызстан"],
                crumb: "Корпоративдик AI",
            },
        },
    },
    "solutions-security-audit": {
        path: "/solutions/security-audit",
        parent: "solutions",
        priority: 0.9,
        changeFrequency: "monthly",
        serviceCategory: "Technical & Security Audits",
        startingPriceKgs: 9900,
        priceUnit: "from",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Аудит сайтов, кода и защиты в Бишкеке",
                description:
                    "Комплексный технический аудит сайтов в Бишкеке и Кыргызстане: безопасность (OWASP Top 10), качество кода, скорость загрузки и UX/UI с планом правок.",
                keywords: ["аудит сайта Бишкек", "аудит безопасности Кыргызстан", "аудит кода Бишкек", "OWASP Top 10 Бишкек"],
                crumb: "Аудиты",
            },
            en: {
                title: "Security, Code & UX Audits in Bishkek",
                description:
                    "Technical audits for websites and apps in Bishkek, Kyrgyzstan: OWASP Top 10 security testing, source code review, speed profiling, and UX/UI audit.",
                keywords: ["security audit Bishkek", "code audit Kyrgyzstan", "OWASP Top 10 Bishkek", "UX audit Kyrgyzstan"],
                crumb: "Audits",
            },
            kg: {
                title: "Бишкекте сайт, код жана коопсуздук аудити",
                description:
                    "Бишкекте жана Кыргызстанда веб-долбоорлордун комплекстүү аудити: OWASP Top 10 коопсуздук, код сапаты, ылдамдык жана UX/UI талдоосу.",
                keywords: ["сайт аудити Бишкек", "коопсуздук аудити Кыргызстан", "код аудити Бишкек"],
                crumb: "Аудиттер",
            },
        },
    },
    "solutions-audit-security": {
        path: "/solutions/security-audit/security-audit",
        parent: "solutions-security-audit",
        priority: 0.8,
        changeFrequency: "monthly",
        serviceCategory: "Security Audit",
        startingPriceKgs: 29900,
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Аудит безопасности сайта в Бишкеке (OWASP)",
                description:
                    "Проверка сайта на уязвимости (SQLi, XSS, CSRF, утечки API) в Бишкеке и Кыргызстане: тестирование защиты и подробный отчёт с приоритетами по NDA.",
                keywords: ["аудит безопасности сайта Бишкек", "OWASP Top 10 Кыргызстан", "пентест сайта Бишкек"],
                crumb: "Аудит безопасности",
            },
            en: {
                title: "Web Security Audit in Bishkek (OWASP)",
                description:
                    "Web & API security audits in Bishkek, Kyrgyzstan: detect SQLi, XSS, CSRF, auth flaws, and data leaks under NDA with a prioritized fix roadmap.",
                keywords: ["web security audit Bishkek", "OWASP Top 10 Kyrgyzstan", "pentest Bishkek"],
                crumb: "Security Audit",
            },
            kg: {
                title: "Бишкекте коопсуздук аудити (OWASP Top 10)",
                description:
                    "Бишкекте жана Кыргызстанда сайттын аялуу жерлерин (SQLi, XSS, CSRF, API) аныктоо, коргоону текшерүү жана оңдоо планы менен отчёт берүү.",
                keywords: ["коопсуздук аудити Бишкек", "OWASP Top 10 Кыргызстан", "сайтты текшерүү"],
                crumb: "Коопсуздук аудити",
            },
        },
    },
    "solutions-audit-code": {
        path: "/solutions/security-audit/code-audit",
        parent: "solutions-security-audit",
        priority: 0.8,
        changeFrequency: "monthly",
        serviceCategory: "Code Audit",
        startingPriceKgs: 11900,
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Аудит кода и архитектуры в Бишкеке",
                description:
                    "Независимый аудит исходного кода и архитектуры в Бишкеке и Кыргызстане перед масштабированием, сменой подрядчика или привлечением инвестиций.",
                keywords: ["аудит кода Бишкек", "ревью архитектуры Кыргызстан", "проверка подрядчика IT Бишкек"],
                crumb: "Аудит кода",
            },
            en: {
                title: "Source Code & Architecture Audit in Bishkek",
                description:
                    "Independent source code, architecture, and technical debt review in Bishkek, Kyrgyzstan before scaling, team handover, or investor due diligence.",
                keywords: ["code audit Bishkek", "architecture review Kyrgyzstan", "technical due diligence Bishkek"],
                crumb: "Code Audit",
            },
            kg: {
                title: "Бишкекте код жана архитектура аудити",
                description:
                    "Бишкекте масштабдоо же командага өткөрүү алдында баштапкы кодду, архитектураны жана техникалык карызды көз карандысыз текшерүү.",
                keywords: ["код аудити Бишкек", "архитектура текшерүү Кыргызстан"],
                crumb: "Код аудити",
            },
        },
    },
    "solutions-audit-performance": {
        path: "/solutions/security-audit/performance-audit",
        parent: "solutions-security-audit",
        priority: 0.8,
        changeFrequency: "monthly",
        serviceCategory: "Performance Audit",
        startingPriceKgs: 9900,
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Аудит скорости сайта в Бишкеке (CWV)",
                description:
                    "Ускорение загрузки сайтов в Бишкеке и Кыргызстане: профилирование фронтенда, SQL и сервера, оптимизация Core Web Vitals (LCP, INP, CLS) под мобильный.",
                keywords: ["ускорение сайта Бишкек", "аудит скорости сайта Кыргызстан", "Core Web Vitals Бишкек"],
                crumb: "Аудит производительности",
            },
            en: {
                title: "Website Speed & CWV Audit in Bishkek",
                description:
                    "Frontend, backend, and SQL performance profiling in Bishkek, Kyrgyzstan to accelerate mobile load speed and pass Google Core Web Vitals (LCP/INP/CLS).",
                keywords: ["website speed audit Bishkek", "Core Web Vitals Kyrgyzstan", "performance optimization Bishkek"],
                crumb: "Performance Audit",
            },
            kg: {
                title: "Бишкекте сайттын ылдамдык аудити (CWV)",
                description:
                    "Бишкекте сайттын жүктөлүү ылдамдыгын жогорулатуу: фронтенд, сервер жана SQL талдоо, Core Web Vitals (LCP/INP/CLS) көрсөткүчтөрүн жакшыртуу.",
                keywords: ["сайтты тездетүү Бишкек", "ылдамдык аудити Кыргызстан", "Core Web Vitals"],
                crumb: "Ылдамдык аудити",
            },
        },
    },
    "solutions-audit-ui-ux": {
        path: "/solutions/security-audit/ui-ux-audit",
        parent: "solutions-security-audit",
        priority: 0.8,
        changeFrequency: "monthly",
        serviceCategory: "UI/UX Audit",
        startingPriceKgs: 11900,
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "UI/UX-аудит сайта в Бишкеке — рост заявок",
                description:
                    "Юзабилити-аудит сайтов и приложений в Бишкеке и Кыргызстане: находим точки потери клиентов в формах и мобильной версии, даём план роста конверсии.",
                keywords: ["UI UX аудит Бишкек", "аудит юзабилити сайта Кыргызстан", "повышение конверсии сайта Бишкек"],
                crumb: "UI/UX-аудит",
            },
            en: {
                title: "UI/UX & Conversion Audit in Bishkek",
                description:
                    "Usability and conversion rate audit in Bishkek, Kyrgyzstan: uncover friction in user flows, forms, and mobile layouts with an actionable fix list.",
                keywords: ["UI UX audit Bishkek", "usability audit Kyrgyzstan", "conversion optimization Bishkek"],
                crumb: "UI/UX Audit",
            },
            kg: {
                title: "Бишкекте конверсия үчүн UI/UX-аудит",
                description:
                    "Бишкектеги сайттардын юзабилити аудити: колдонуучу жолундагы жана мобилдик версиядагы тоскоолдуктарды таап, заявкаларды көбөйтүү планын беребиз.",
                keywords: ["UI UX аудит Бишкек", "юзабилити текшерүү Кыргызстан"],
                crumb: "UI/UX-аудит",
            },
        },
    },
    "solutions-seo-opt": {
        path: "/solutions/seo-opt",
        parent: "solutions",
        priority: 0.9,
        changeFrequency: "monthly",
        serviceCategory: "SEO Services",
        startingPriceKgs: 7900,
        priceUnit: "from",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "SEO-услуги в Бишкеке: аудит и продвижение",
                description:
                    "Все SEO-услуги Asman Tech в Бишкеке и Кыргызстане: технический аудит за 24 часа, внутренняя оптимизация и ежемесячное продвижение в Google.kg и Яндексе.",
                keywords: ["SEO услуги Бишкек", "SEO агентство Бишкек", "SEO оптимизация Кыргызстан", "Google.kg продвижение"],
                crumb: "SEO-оптимизация",
            },
            en: {
                title: "SEO Agency in Bishkek, Kyrgyzstan",
                description:
                    "Full-service SEO in Bishkek & Kyrgyzstan: 24-hour technical SEO audits, on-page optimization, Schema.org, and monthly Google.kg ranking growth.",
                keywords: ["SEO agency Bishkek", "SEO services Kyrgyzstan", "technical SEO Bishkek", "Google.kg SEO"],
                crumb: "SEO Optimization",
            },
            kg: {
                title: "Бишкекте SEO-кызматтар — аудит, оптимизация",
                description:
                    "Бишкекте жана Кыргызстанда Asman Tech SEO-кызматтары: 24 саатта техникалык аудит, ички оптимизация жана Google.kg / Яндексте системалуу жылдыруу.",
                keywords: ["SEO кызматтар Бишкек", "SEO агенттик Кыргызстан", "Google.kg SEO"],
                crumb: "SEO-оптимизация",
            },
        },
    },
    "solutions-seo-audit": {
        path: "/solutions/seo-opt/seo-audit",
        parent: "solutions-seo-opt",
        priority: 0.8,
        changeFrequency: "monthly",
        serviceCategory: "SEO Audit",
        startingPriceKgs: 7900,
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Технический SEO-аудит сайта в Бишкеке",
                description:
                    "Глубокий SEO-аудит сайта в Бишкеке и Кыргызстане за 24 часа: индексация, robots.txt, sitemap, дубли, мета-теги, скорость и анализ конкурентов в КР.",
                keywords: ["технический SEO аудит Бишкек", "SEO аудит сайта Кыргызстан", "проверка SEO ошибок Бишкек"],
                crumb: "SEO-аудит",
            },
            en: {
                title: "Technical SEO Audit in Bishkek, Kyrgyzstan",
                description:
                    "24-hour technical SEO audit in Bishkek, Kyrgyzstan: crawlability, indexation, canonicals, Schema.org, site speed, and local competitor analysis.",
                keywords: ["technical SEO audit Bishkek", "SEO diagnostics Kyrgyzstan", "website SEO audit Bishkek"],
                crumb: "SEO Audit",
            },
            kg: {
                title: "Бишкекте сайттын техникалык SEO-аудити",
                description:
                    "Бишкекте 24 саат ичинде сайттын терең SEO-аудити: индексация, robots.txt, sitemap, дубликаттар, мета-тегдер, ылдамдык жана КР атаандаштарын талдоо.",
                keywords: ["техникалык SEO аудит Бишкек", "SEO талдоо Кыргызстан"],
                crumb: "SEO-аудит",
            },
        },
    },
    "solutions-seo-optimization": {
        path: "/solutions/seo-opt/seo-optimization",
        parent: "solutions-seo-opt",
        priority: 0.8,
        changeFrequency: "monthly",
        serviceCategory: "On-Page & Technical SEO",
        startingPriceKgs: 39000,
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Внутренняя SEO-оптимизация в Бишкеке",
                description:
                    "Разовая SEO-настройка сайта в Бишкеке и Кыргызстане: мета-теги, H1–H3, Schema.org (LocalBusiness), robots.txt, sitemap, перелинковка и ускорение.",
                keywords: ["внутренняя SEO оптимизация Бишкек", "настройка SEO сайта Кыргызстан", "Schema.org Бишкек"],
                crumb: "SEO-оптимизация",
            },
            en: {
                title: "On-Page SEO Optimization in Bishkek",
                description:
                    "One-time on-page & technical SEO setup in Bishkek, Kyrgyzstan: metadata, H1–H3 hierarchy, LocalBusiness Schema.org, sitemaps, and Core Web Vitals.",
                keywords: ["on-page SEO Bishkek", "technical SEO setup Kyrgyzstan", "Schema.org Bishkek"],
                crumb: "SEO Optimization",
            },
            kg: {
                title: "Бишкекте сайттын ички SEO-оптимизациясы",
                description:
                    "Бишкекте жана Кыргызстанда сайтты бир жолку толук SEO-тууралоо: мета-тегдер, H1–H3, Schema.org, robots.txt, sitemap.xml жана ылдамдык.",
                keywords: ["ички SEO оптимизация Бишкек", "SEO тууралоо Кыргызстан"],
                crumb: "SEO-оптимизация",
            },
        },
    },
    "solutions-seo-promotion": {
        path: "/solutions/seo-opt/seo-promotion",
        parent: "solutions-seo-opt",
        priority: 0.8,
        changeFrequency: "monthly",
        serviceCategory: "SEO Promotion",
        startingPriceKgs: 19000,
        priceUnit: "monthly",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "SEO-продвижение сайтов в Бишкеке и КР",
                description:
                    "Ежемесячное SEO-продвижение в Google.kg и Яндексе по Бишкеку и Кыргызстану: семантика, посадочные страницы, локальное SEO и отчёт каждый месяц.",
                keywords: ["SEO продвижение Бишкек", "раскрутка сайта Бишкек", "вывод в ТОП Google Кыргызстан", "локальное SEO Бишкек"],
                crumb: "SEO-продвижение",
            },
            en: {
                title: "Monthly SEO Promotion in Bishkek & KG",
                description:
                    "Ongoing monthly SEO growth in Bishkek and across Kyrgyzstan: local keyword strategy, landing pages, authority building, and transparent monthly reports.",
                keywords: ["SEO promotion Bishkek", "monthly SEO Kyrgyzstan", "Google ranking Bishkek"],
                crumb: "SEO Promotion",
            },
            kg: {
                title: "Бишкекте жана КРда SEO-жылдыруу",
                description:
                    "Бишкек жана Кыргызстан боюнча Google.kg менен Яндексте ай сайын SEO-жылдыруу: семантикалык ядро, беттерди өнүктүрүү жана ачык айлык отчёт.",
                keywords: ["SEO жылдыруу Бишкек", "сайтты ТОПко чыгаруу Кыргызстан"],
                crumb: "SEO-жылдыруу",
            },
        },
    },
    "solutions-seo-promotion-max": {
        path: "/solutions/seo-opt/seo-promotion-max",
        parent: "solutions-seo-opt",
        priority: 0.8,
        changeFrequency: "monthly",
        serviceCategory: "Enterprise SEO Growth",
        startingPriceKgs: 34900,
        priceUnit: "monthly",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "SEO-продвижение MAX в Кыргызстане",
                description:
                    "Максимальный тариф SEO для конкурентных ниш Бишкека и всего Кыргызстана: контент-маркетинг на русском и кыргызском, ссылки, локальный ТОП и аналитика.",
                keywords: ["комплексное SEO Бишкек", "SEO продвижение Кыргызстан", "SEO для конкурентных ниш Бишкек"],
                crumb: "SEO-продвижение MAX",
            },
            en: {
                title: "Enterprise SEO MAX in Kyrgyzstan",
                description:
                    "Maximum SEO program for competitive markets in Bishkek and Kyrgyzstan: bilingual RU/KY content scaling, authority backlinks, and conversion tracking.",
                keywords: ["enterprise SEO Kyrgyzstan", "competitive SEO Bishkek", "multilingual SEO Kyrgyzstan"],
                crumb: "SEO Promotion MAX",
            },
            kg: {
                title: "Кыргызстанда SEO-жылдыруу MAX",
                description:
                    "Бишкек жана бүткүл Кыргызстандагы жогорку атаандаштыктагы нишалар үчүн максималдуу SEO пакети: контент-маркетинг, шилтемелер жана аналитика.",
                keywords: ["комплекстүү SEO Бишкек", "SEO MAX Кыргызстан"],
                crumb: "SEO-жылдыруу MAX",
            },
        },
    },
    "solutions-add-admin": {
        path: "/solutions/additional/admin-panel",
        parent: "solutions",
        priority: 0.7,
        changeFrequency: "monthly",
        serviceCategory: "Admin Panel Development",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Разработка админ-панели и CRM в Бишкеке",
                description:
                    "Кастомная админ-панель и CRM в Бишкеке и Кыргызстане для управления каталогом, заказами, ценами в сомах, заявками и ролями сотрудников с телефона.",
                keywords: ["разработка админ-панели Бишкек", "CRM под заказ Кыргызстан", "панель управления сайтом Бишкек"],
                crumb: "Админ-панель",
            },
            en: {
                title: "Custom Admin Panel & CRM in Bishkek",
                description:
                    "Tailored admin dashboards and CRM built in Bishkek, Kyrgyzstan to manage products, orders, KGS pricing, leads, and staff roles from any device.",
                keywords: ["custom admin panel Bishkek", "CRM development Kyrgyzstan", "headless CMS Bishkek"],
                crumb: "Admin Panel",
            },
            kg: {
                title: "Бишкекте админ-панель жана CRM жасоо",
                description:
                    "Бишкек жана Кыргызстан бизнеси үчүн каталогду, буюртмаларды, сомдогу бааларды жана кардарларды телефондон башкаруучу жеке админ-панель иштеп чыгуу.",
                keywords: ["админ-панель жасоо Бишкек", "CRM иштеп чыгуу Кыргызстан"],
                crumb: "Админ-панель",
            },
        },
    },
    "solutions-add-domains": {
        path: "/solutions/additional/domains",
        parent: "solutions",
        priority: 0.7,
        changeFrequency: "monthly",
        serviceCategory: "Domain Registration & DNS",
        startingPriceKgs: 1899,
        priceUnit: "from",
        promoDiscount: false,
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Регистрация доменов и DNS в Бишкеке",
                description:
                    "Регистрация международных доменов (.com, .net, .org, .io, .dev) в Бишкеке и Кыргызстане от 1 899 сом, настройка DNS, корпоративной почты и автопродления.",
                keywords: ["купить домен Бишкек", "регистрация домена Кыргызстан", "настройка DNS Бишкек"],
                crumb: "Домены",
            },
            en: {
                title: "Domain Registration & DNS in Bishkek",
                description:
                    "International domain registration (.com, .net, .io, .dev) in Bishkek, Kyrgyzstan from 1,899 KGS with DNS setup, corporate email, and full ownership.",
                keywords: ["domain registration Bishkek", "buy domain Kyrgyzstan", "DNS setup Bishkek"],
                crumb: "Domains",
            },
            kg: {
                title: "Бишкекте домен каттоо (.com, .io) жана DNS",
                description:
                    "Бишкекте жана Кыргызстанда 1 899 сомдон баштап эл аралык домендерди (.com, .io, .net) каттоо, DNS жана корпоративдик почтаны толук тууралоо.",
                keywords: ["домен каттоо Бишкек", "домен сатып алуу Кыргызстан", "DNS тууралоо"],
                crumb: "Домендер",
            },
        },
    },
    "solutions-add-hosting": {
        path: "/solutions/additional/hosting-server",
        parent: "solutions",
        priority: 0.7,
        changeFrequency: "monthly",
        serviceCategory: "Hosting & Server Infrastructure",
        startingPriceKgs: 360,
        priceUnit: "monthly",
        promoDiscount: false,
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Хостинг и VPS-серверы в Бишкеке от 360 сом",
                description:
                    "Надёжный хостинг и VPS-серверы для сайтов в Бишкеке и Кыргызстане от 360 сом/мес: аптайм 99.9%, SSL, ежедневные бэкапы, CDN и мониторинг 24/7.",
                keywords: ["хостинг Бишкек", "VPS сервер Кыргызстан", "хостинг сайтов Бишкек", "деплой Next.js"],
                crumb: "Хостинг и серверы",
            },
            en: {
                title: "Hosting & VPS Servers in Bishkek (360 KGS)",
                description:
                    "Reliable cloud hosting and VPS setup for businesses in Bishkek & Kyrgyzstan from 360 KGS/mo: 99.9% uptime, SSL, daily backups, CDN, and 24/7 monitoring.",
                keywords: ["web hosting Bishkek", "VPS server Kyrgyzstan", "cloud hosting Bishkek"],
                crumb: "Hosting & Servers",
            },
            kg: {
                title: "Бишкекте хостинг жана VPS — 360 сомдон",
                description:
                    "Бишкекте жана Кыргызстанда айына 360 сомдон ишенимдүү хостинг жана VPS-серверлер: 99.9% жеткиликтүүлүк, SSL, күнүмдүк бэкап жана 24/7 мониторинг.",
                keywords: ["хостинг Бишкек", "VPS сервер Кыргызстан", "сайт хостинги Бишкек"],
                crumb: "Хостинг жана серверлер",
            },
        },
    },
    "solutions-add-ssl": {
        path: "/solutions/additional/ssl-certificates",
        parent: "solutions",
        priority: 0.5,
        changeFrequency: "monthly",
        serviceCategory: "SSL & HTTPS Security",
        // Страница не линкуется из основного каталога /solutions — держим noindex, пока не вернём в навигацию
        indexedLocales: NO_INDEX_LOCALES,
        locales: {
            ru: {
                title: "Установка SSL-сертификатов (HTTPS)",
                description:
                    "Подключение SSL-сертификатов, перевод сайта на безопасный HTTPS, настройка HSTS и автопродления для защиты данных и доверия поисковиков.",
                keywords: ["установка SSL сертификата", "настройка HTTPS", "безопасность сайта"],
                crumb: "SSL-сертификаты",
            },
            en: {
                title: "SSL Certificates & HTTPS Security Setup",
                description:
                    "SSL certificate installation, full HTTPS migration, HSTS headers, and automated renewals to protect users and boost search trust.",
                keywords: ["SSL certificate setup", "HTTPS migration", "web security"],
                crumb: "SSL Certificates",
            },
            kg: {
                title: "SSL-сертификаттар жана HTTPS тууралоо",
                description:
                    "SSL-сертификаттарды кошуу, сайтты коопсуз HTTPS протоколуна өткөрүү, HSTS жана автоматтык узартууну толук тууралоо.",
                keywords: ["SSL сертификат орнотуу", "HTTPS тууралоо"],
                crumb: "SSL-сертификаттар",
            },
        },
    },
    "solutions-add-maintenance": {
        path: "/solutions/additional/technical-maintenance",
        parent: "solutions",
        priority: 0.7,
        changeFrequency: "monthly",
        serviceCategory: "Technical Maintenance & SLA",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Техподдержка и обслуживание сайтов в Бишкеке",
                description:
                    "Постоянная техническая поддержка сайтов в Бишкеке и Кыргызстане: мониторинг 24/7, реакция за 15 минут, обновления безопасности, бэкапы и доработки.",
                keywords: ["техподдержка сайтов Бишкек", "обслуживание сайта Кыргызстан", "сопровождение сайтов Бишкек"],
                crumb: "Техподдержка",
            },
            en: {
                title: "Website Maintenance & SLA in Bishkek",
                description:
                    "24/7 website maintenance and SLA support in Bishkek, Kyrgyzstan: 15-minute incident response, security patches, verified backups, and fast updates.",
                keywords: ["website maintenance Bishkek", "technical support Kyrgyzstan", "web SLA Bishkek"],
                crumb: "Technical Maintenance",
            },
            kg: {
                title: "Бишкекте сайттарды техникалык колдоо",
                description:
                    "Бишкекте жана Кыргызстанда сайттарды 24/7 техникалык тейлөө: 15 мүнөттө жооп берүү, коопсуздук жаңыртуулары, бэкаптар жана ыкчам оңдоолор.",
                keywords: ["сайт техникалык колдоо Бишкек", "веб тейлөө Кыргызстан"],
                crumb: "Техникалык колдоо",
            },
        },
    },
    projects: {
        path: "/projects",
        parent: "home",
        priority: 0.9,
        changeFrequency: "weekly",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Портфолио и кейсы разработки в Бишкеке",
                description:
                    "Реализованные сайты, веб-платформы и живые демо для компаний Бишкека и Кыргызстана: AUCAHACK, Konurat Construction, Alfa Park, Knopka и ProQuizKG.",
                keywords: ["портфолио IT компании Бишкек", "кейсы сайтов Кыргызстан", "проекты Asman Tech Бишкек"],
                crumb: "Проекты",
            },
            en: {
                title: "Portfolio & Case Studies in Bishkek, KG",
                description:
                    "Websites, web platforms, and live demos built in Bishkek, Kyrgyzstan by Asman Tech — AUCAHACK, Konurat Construction, Alfa Park, Knopka, and more.",
                keywords: ["IT studio portfolio Bishkek", "web development cases Kyrgyzstan", "Asman Tech projects"],
                crumb: "Projects",
            },
            kg: {
                title: "Бишкектеги долбоорлор жана кейстер",
                description:
                    "Бишкек жана Кыргызстан компаниялары үчүн Asman Tech жасаган сайттар жана жандуу демолор: AUCAHACK, Konurat Construction, Alfa Park, Knopka.",
                keywords: ["IT портфолио Бишкек", "сайт кейстери Кыргызстан", "Asman Tech долбоорлору"],
                crumb: "Долбоорлор",
            },
        },
    },
    guarantee: {
        path: "/guarantee",
        parent: "home",
        priority: 0.7,
        changeFrequency: "monthly",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "8 гарантий по договору в Кыргызстане",
                description:
                    "Разработка по официальному договору в Бишкеке (КР): фиксированная цена в сомах, −10% за день просрочки, передача кода, 365 дней гарантии и возврат 100%.",
                keywords: ["разработка сайта по договору Бишкек", "гарантии IT компании Кыргызстан", "возврат средств Бишкек"],
                crumb: "Гарантии",
            },
            en: {
                title: "8 Contract Guarantees in Kyrgyzstan",
                description:
                    "Risk-free IT delivery under official Kyrgyz Republic contract: fixed KGS pricing, deadline penalty, full source code handover, 365-day warranty, money-back.",
                keywords: ["software contract Kyrgyzstan", "IT guarantee Bishkek", "fixed price agency Kyrgyzstan"],
                crumb: "Guarantee",
            },
            kg: {
                title: "Кыргызстанда келишим боюнча 8 кепилдик",
                description:
                    "Бишкекте расмий келишим менен иштөө: сомдогу бекитилген баа, мөөнөт кечиксе −10%, кодду өткөрүү, 365 күн кепилдик жана 100% акчаны кайтаруу.",
                keywords: ["IT келишим Бишкек", "сапат кепилдиги Кыргызстан"],
                crumb: "Кепилдик",
            },
        },
    },
    offers: {
        path: "/offers",
        parent: "home",
        priority: 0.7,
        changeFrequency: "weekly",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Акции на разработку в Бишкеке — до -50%",
                description:
                    "Скидки до 50% от Asman Tech в Бишкеке и Кыргызстане на создание сайтов, мобильных приложений, AI-чатботов, 3D-визуализацию и SEO-продвижение.",
                keywords: ["акции на разработку сайта Бишкек", "скидки IT услуги Кыргызстан", "заказать сайт недорого Бишкек"],
                crumb: "Акции",
            },
            en: {
                title: "IT Offers & Discounts in Bishkek — -50%",
                description:
                    "Current promotions from Asman Tech in Bishkek, Kyrgyzstan: up to 50% off website development, mobile apps, AI chatbots, 3D visualization, and SEO.",
                keywords: ["web development discounts Bishkek", "IT agency offers Kyrgyzstan", "Asman Tech promo"],
                crumb: "Offers",
            },
            kg: {
                title: "Бишкекте IT-акциялар — 50% чейин",
                description:
                    "Бишкектеги Asman Tech студиясынан сайттарды, мобилдик тиркемелерди, AI-чатботторду жана SEO кызматтарды иштеп чыгууга 50% чейин арзандатуулар.",
                keywords: ["сайт жасоого арзандатуу Бишкек", "IT акциялар Кыргызстан"],
                crumb: "Акциялар",
            },
        },
    },
    career: {
        path: "/career",
        parent: "home",
        priority: 0.7,
        changeFrequency: "monthly",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Карьера и IT-вакансии в Бишкеке",
                description:
                    "Открытые IT-вакансии для разработчиков, дизайнеров и инженеров, бизнес-партнёрство и программа амбассадоров студии Asman Tech в Бишкеке (Кыргызстан).",
                keywords: ["вакансии IT Бишкек", "работа программистом Бишкек", "карьера Asman Tech Кыргызстан"],
                crumb: "Карьера",
            },
            en: {
                title: "IT Careers & Partnerships in Bishkek",
                description:
                    "Open roles for developers, designers, and engineers, strategic partnerships, and the Asman Tech ambassador program in Bishkek, Kyrgyzstan.",
                keywords: ["IT jobs Bishkek", "tech careers Kyrgyzstan", "Asman Tech Bishkek"],
                crumb: "Career",
            },
            kg: {
                title: "Бишкектеги IT-карьера жана вакансиялар",
                description:
                    "Бишкектеги Asman Tech IT-студиясындагы иштеп чыгуучулар жана дизайнерлер үчүн вакансиялар, өнөктөштүк жана амбассадорлор программасы.",
                keywords: ["IT вакансиялар Бишкек", "IT жумуш Кыргызстан", "Asman Tech карьера"],
                crumb: "Карьера",
            },
        },
    },
    "career-blog": {
        path: "/career/blog",
        parent: "career",
        priority: 0.7,
        changeFrequency: "weekly",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Блог о сайтах, ценах и SEO в Бишкеке",
                description:
                    "Блог IT-студии Asman Tech (Бишкек): сколько стоит сайт и приложение в Кыргызстане, ускорение LCP, Tilda или код, AI-чатботы для WhatsApp.",
                keywords: ["сколько стоит сайт Бишкек", "блог веб-разработка Кыргызстан", "SEO Бишкек блог", "чатбот WhatsApp Бишкек"],
                crumb: "Блог",
            },
            en: {
                title: "Blog: Web, App Pricing & SEO in Kyrgyzstan",
                description:
                    "Asman Tech Bishkek blog: website and app pricing in KGS, Core Web Vitals speed fixes, Tilda vs custom code, local SEO, and WhatsApp AI chatbots.",
                keywords: ["website cost Bishkek", "IT blog Kyrgyzstan", "SEO Bishkek guide", "WhatsApp chatbot Kyrgyzstan"],
                crumb: "Blog",
            },
            kg: {
                title: "Блог: Бишкекте сайт баалары, ылдамдык, SEO",
                description:
                    "Asman Tech (Бишкек) блогу: Кыргызстанда сайт жана тиркеме канча турат, ылдамдык, Tilda же код, SEO жана WhatsApp үчүн AI-чатботтор.",
                keywords: ["сайт канча турат Бишкек", "веб-иштеп чыгуу блогу Кыргызстан"],
                crumb: "Блог",
            },
        },
    },
    "career-vacancies": {
        path: "/career/vacancies",
        parent: "career",
        priority: 0.6,
        changeFrequency: "monthly",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "IT-вакансии в Бишкеке — код, дизайн, ESP32",
                description:
                    "Asman Tech в Бишкеке (Кыргызстан) набирает IT-разработчиков, электроинженеров (ESP32, Arduino) и IT-дизайнеров, которые уверенно работают с ИИ.",
                keywords: ["вакансии IT Бишкек", "работа разработчиком Бишкек", "вакансия электроинженер ESP32 Бишкек", "вакансия дизайнер Бишкек"],
                crumb: "Вакансии",
            },
            en: {
                title: "IT Vacancies in Bishkek — Dev, Design, ESP32",
                description:
                    "Asman Tech in Bishkek, Kyrgyzstan is hiring software developers, electrical engineers (ESP32, Arduino), and IT designers skilled with AI tools.",
                keywords: ["IT jobs Bishkek", "developer vacancy Kyrgyzstan", "ESP32 engineer Bishkek", "designer job Bishkek"],
                crumb: "Vacancies",
            },
            kg: {
                title: "Бишкекте IT-вакансиялар — код, дизайн",
                description:
                    "Бишкектеги Asman Tech IT-иштеп чыгуучуларды, электр инженерлерди (ESP32, Arduino) жана IT-дизайнерлерди командага кабыл алат.",
                keywords: ["IT вакансиялар Бишкек", "жумуш Бишкек IT", "электр инженер вакансия"],
                crumb: "Вакансиялар",
            },
        },
    },
    "career-ambassadors": {
        path: "/career/ambassadors",
        parent: "career",
        priority: 0.6,
        changeFrequency: "monthly",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Программа амбассадоров в Кыргызстане",
                description:
                    "Амбассадорская программа Asman Tech в Бишкеке и Кыргызстане: уровни «Начальный», «Амбассадор» и «Главный», условия для блогеров и студентов.",
                keywords: ["амбассадор бренда Кыргызстан", "сотрудничество с блогерами Бишкек", "амбассадор Asman Tech"],
                crumb: "Амбассадоры",
            },
            en: {
                title: "Brand Ambassador Program in Kyrgyzstan",
                description:
                    "Asman Tech ambassador program in Bishkek & Kyrgyzstan: Starter, Ambassador, and Lead tiers with clear follower, view, and activity requirements.",
                keywords: ["brand ambassador Kyrgyzstan", "influencer partnership Bishkek", "Asman Tech ambassador"],
                crumb: "Ambassadors",
            },
            kg: {
                title: "Кыргызстанда амбассадорлор программасы",
                description:
                    "Бишкектеги Asman Tech амбассадорлор программасы: «Баштапкы», «Амбассадор» жана «Башкы» деңгээлдери, блогерлер жана студенттер үчүн талаптар.",
                keywords: ["бренд амбассадору Кыргызстан", "блогер кызматташтык Бишкек"],
                crumb: "Амбассадорлор",
            },
        },
    },
    contacts: {
        path: "/contacts",
        parent: "home",
        priority: 0.8,
        changeFrequency: "monthly",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Контакты IT-студии в Бишкеке — Asman Tech",
                description:
                    "Контакты Asman Tech в Бишкеке (Кыргызстан): +996 755 275 270, WhatsApp, Telegram @AsmanTech, hello@asmantech.com. Бесплатная оценка за 10 минут.",
                keywords: ["контакты Asman Tech Бишкек", "заказать сайт Бишкек", "телефон Asman Tech Кыргызстан"],
                crumb: "Контакты",
            },
            en: {
                title: "Contacts — IT Studio in Bishkek, KG",
                description:
                    "Contact Asman Tech in Bishkek, Kyrgyzstan: phone +996 755 275 270, WhatsApp, Telegram @AsmanTech, hello@asmantech.com. Free project estimate.",
                keywords: ["contact Asman Tech Bishkek", "hire web developers Kyrgyzstan", "IT agency Bishkek contact"],
                crumb: "Contacts",
            },
            kg: {
                title: "Бишкектеги байланыш — IT-долбоор талкуулоо",
                description:
                    "Бишкектеги Asman Tech (Кыргызстан) менен байланыш: +996 755 275 270, WhatsApp, Telegram @AsmanTech, hello@asmantech.com. Акысыз баалоо.",
                keywords: ["Asman Tech байланыш Бишкек", "сайт буюртма берүү Кыргызстан"],
                crumb: "Байланыш",
            },
        },
    },
    about: {
        path: "/about",
        parent: "home",
        priority: 0.8,
        changeFrequency: "monthly",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "О компании и команде разработчиков в Бишкеке",
                description:
                    "IT-студия Asman Tech в Бишкеке (Кыргызстан): команда full-stack и мобильных инженеров, официальный договор в КР, 8 гарантий и 20+ продуктов.",
                keywords: ["о компании Asman Tech", "IT студия Бишкек", "команда разработчиков Кыргызстан"],
                crumb: "О компании",
            },
            en: {
                title: "About Us & Engineering Team in Bishkek",
                description:
                    "Asman Tech in Bishkek, Kyrgyzstan: full-stack & mobile engineers, transparent Kyrgyz Republic contracts, 8 quality guarantees, and 20+ products.",
                keywords: ["about Asman Tech", "IT studio Bishkek", "software engineering team Kyrgyzstan"],
                crumb: "About Us",
            },
            kg: {
                title: "Бишкектеги компания жана команда жөнүндө",
                description:
                    "Бишкектеги Asman Tech IT-студиясы (Кыргызстан): full-stack жана мобилдик инженерлер, расмий келишим, 8 кепилдик жана 20+ ишке ашырылган долбоор.",
                keywords: ["Asman Tech жөнүндө", "Бишкек IT студия", "иштеп чыгуучулар Кыргызстан"],
                crumb: "Компания жөнүндө",
            },
        },
    },
    privacy: {
        path: "/privacy",
        parent: "home",
        priority: 0.3,
        changeFrequency: "yearly",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Политика конфиденциальности",
                description:
                    "Порядок сбора, хранения, защиты и удаления персональных данных при обращении в IT-студию Asman Tech (г. Бишкек, Кыргызская Республика).",
                keywords: ["политика конфиденциальности", "защита данных Asman Tech Бишкек"],
                crumb: "Политика конфиденциальности",
            },
            en: {
                title: "Privacy Policy & Data Protection",
                description:
                    "How Asman Tech (Bishkek, Kyrgyz Republic) collects, stores, protects, and deletes personal data submitted through website inquiries and forms.",
                keywords: ["privacy policy", "Asman Tech Bishkek data protection"],
                crumb: "Privacy Policy",
            },
            kg: {
                title: "Купуялуулук саясаты",
                description:
                    "Бишкектеги Asman Tech IT-студиясына кайрылганда жеке маалыматтарды чогултуу, сактоо, коргоо жана өчүрүү тартиби жөнүндө купуялуулук саясаты.",
                keywords: ["купуялуулук саясаты", "Asman Tech Бишкек маалымат коргоо"],
                crumb: "Купуялуулук саясаты",
            },
        },
    },
    terms: {
        path: "/terms",
        parent: "home",
        priority: 0.3,
        changeFrequency: "yearly",
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Пользовательское соглашение",
                description:
                    "Условия использования сайта asmantech.kg (г. Бишкек, Кыргызстан), права на код, гарантии, конфиденциальность (NDA) и порядок заключения договоров.",
                keywords: ["пользовательское соглашение", "условия использования Asman Tech Бишкек"],
                crumb: "Пользовательское соглашение",
            },
            en: {
                title: "Terms of Service & Legal Notice",
                description:
                    "Terms governing use of asmantech.kg (Bishkek, Kyrgyzstan), intellectual property rights, contracts, NDA confidentiality, and Kyrgyz Republic law.",
                keywords: ["terms of service", "Asman Tech Kyrgyzstan legal notice"],
                crumb: "Terms of Service",
            },
            kg: {
                title: "Колдонуучу келишими",
                description:
                    "asmantech.kg (Бишкек, Кыргызстан) сайтын колдонуу шарттары, интеллектуалдык менчик укуктары, келишимдик кепилдиктер, NDA жана укуктук негиздер.",
                keywords: ["колдонуучу келишими", "Asman Tech Кыргызстан шарттары"],
                crumb: "Колдонуучу келишими",
            },
        },
    },
} as const satisfies Record<string, RouteSeoEntry>;

export type StaticRouteKey = keyof typeof SEO_ROUTES;

export function getRouteMetadata(routeKey: StaticRouteKey, rawLocale: string): Metadata {
    const locale = normalizeLocale(rawLocale);
    const entry: RouteSeoEntry = SEO_ROUTES[routeKey];
    const copy = entry.locales[locale];

    return buildPageMetadata({
        locale,
        path: entry.path,
        title: copy.title,
        description: copy.description,
        keywords: copy.keywords,
        absoluteTitle: entry.absoluteTitle,
        indexedLocales: entry.indexedLocales,
        // Своя OG-картинка у каждой страницы (src/app/og/[file]/route.tsx); у главной — фирменная og-image.png
        ...(routeKey === "home" ? {} : { image: `/og/${routeKey}.${locale}.png`, imageAlt: copy.title }),
    });
}

export interface BreadcrumbItem {
    name: string;
    url: string;
}

export function getRouteBreadcrumbs(routeKey: StaticRouteKey, rawLocale: string): BreadcrumbItem[] {
    const locale = normalizeLocale(rawLocale);
    const chain: StaticRouteKey[] = [];
    let current: StaticRouteKey | undefined = routeKey;

    while (current) {
        chain.unshift(current);
        const entry: RouteSeoEntry = SEO_ROUTES[current];
        current = entry.parent as StaticRouteKey | undefined;
    }

    return chain.map((key) => {
        const entry: RouteSeoEntry = SEO_ROUTES[key];
        return {
            name: entry.locales[locale].crumb,
            url: localizedUrl(locale, entry.path),
        };
    });
}

export function getRouteServiceInfo(routeKey: StaticRouteKey, rawLocale: string) {
    const locale = normalizeLocale(rawLocale);
    const entry: RouteSeoEntry = SEO_ROUTES[routeKey];
    const copy = entry.locales[locale];
    return {
        name: copy.title,
        description: copy.description,
        url: localizedUrl(locale, entry.path),
        serviceType: entry.serviceCategory || copy.crumb,
        startingPriceKgs: entry.startingPriceKgs,
        priceUnit: entry.priceUnit,
        promoDiscount: entry.promoDiscount ?? true,
    };
}

/** Распаковка словаря Tr из getMessages() (packTr превращает его в массив [key, val][]) */
export function unpackTrDict(raw: unknown): Record<string, string> | undefined {
    if (!raw) return undefined;
    if (Array.isArray(raw)) return Object.fromEntries(raw as [string, string][]);
    if (typeof raw === "object") return raw as Record<string, string>;
    return undefined;
}
