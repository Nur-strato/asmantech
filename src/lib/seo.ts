import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.asmantech.com").replace(/\/+$/, "");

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
    ogType?: "website" | "article";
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
    /** Реальная стартовая цена услуги в KGS (совпадает с видимой ценой на странице) для Schema.org Offer */
    startingPriceKgs?: number;
    priceUnit?: "flat" | "from" | "monthly" | "per_sqm";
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
                title: "Asman Tech — Разработка сайтов, приложений и AI в Бишкеке",
                description:
                    "IT-компания Asman Tech в Бишкеке: сайты на Next.js, мобильные приложения iOS/Android, AI-чатботы, 3D-сайты, SEO и аудит по договору с гарантией.",
                keywords: [
                    "разработка сайтов Бишкек",
                    "IT-компания Кыргызстан",
                    "создание мобильных приложений",
                    "AI-чатботы для бизнеса",
                    "SEO продвижение сайтов",
                    "Asman Tech",
                ],
                crumb: "Главная",
            },
            en: {
                title: "Asman Tech — Web, Mobile Apps & AI Studio in Bishkek",
                description:
                    "Full-cycle IT studio in Bishkek delivering Next.js websites, iOS & Android apps, AI chatbots, 3D web experiences, technical SEO, and audits under contract.",
                keywords: [
                    "web development studio",
                    "Next.js agency",
                    "mobile app development",
                    "AI chatbots for business",
                    "technical SEO",
                    "Asman Tech",
                ],
                crumb: "Home",
            },
            kg: {
                title: "Asman Tech — Сайттар, тиркемелер жана AI иштеп чыгуу",
                description:
                    "Бишкектеги Asman Tech IT-компаниясы: Next.js сайттары, iOS жана Android тиркемелери, AI-чатботтор, 3D-визуализация, SEO жана код аудити келишим менен.",
                keywords: [
                    "сайт иштеп чыгуу Бишкек",
                    "IT-компания Кыргызстан",
                    "мобилдик тиркемелер",
                    "AI-чатботтор",
                    "SEO оптимизация",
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
                title: "IT-решения и услуги разработки под ключ",
                description:
                    "IT-услуги Asman Tech в Бишкеке: веб-разработка, мобильные приложения, 3D Interactive, AI-чатботы, аудит безопасности и SEO с фиксированными сроками.",
                keywords: ["IT-услуги Бишкек", "цифровые решения для бизнеса", "разработка под ключ", "веб и мобильная разработка"],
                crumb: "Решения",
            },
            en: {
                title: "IT Solutions & Engineering Services",
                description:
                    "Explore Asman Tech services: web development, iOS & Android apps, 3D Interactive, AI chatbots, code & security audits, and technical SEO under contract.",
                keywords: ["IT solutions", "custom software engineering", "web development", "AI automation", "SEO services"],
                crumb: "Solutions",
            },
            kg: {
                title: "IT-чечимдер жана иштеп чыгуу кызматтары",
                description:
                    "Asman Tech IT-кызматтары: сайттар, мобилдик тиркемелер, 3D Interactive, AI-чатботтор, коопсуздук аудити жана SEO-жылдыруу бекитилген мөөнөт менен.",
                keywords: ["IT-кызматтар Бишкек", "бизнес үчүн санариптик чечимдер", "сайт жана тиркеме иштеп чыгуу"],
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
                    "Создаём лендинги, корпоративные сайты, интернет-магазины и веб-платформы на Next.js с высокой скоростью загрузки, SEO-базой и гарантией по договору.",
                keywords: ["разработка сайтов Бишкек", "создание сайта под ключ", "корпоративный сайт", "лендинг", "Next.js разработка"],
                crumb: "Разработка сайтов",
            },
            en: {
                title: "Custom Website & Web Platform Development",
                description:
                    "High-speed landing pages, corporate websites, e-commerce stores, and custom web platforms engineered on Next.js with built-in SEO and contract warranty.",
                keywords: ["website development", "Next.js development", "corporate website", "web platform engineering"],
                crumb: "Website Development",
            },
            kg: {
                title: "Бишкекте толук даяр сайттарды иштеп чыгуу",
                description:
                    "Лендингдерди, корпоративдик сайттарды, интернет-дүкөндөрдү жана Next.js веб-платформаларын жогорку ылдамдык, SEO-негиз жана келишим кепилдиги менен түзөбүз.",
                keywords: ["сайт жасоо Бишкек", "корпоративдик сайт", "интернет-дүкөн", "Next.js сайт"],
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
                title: "Мобильные приложения iOS и Android",
                description:
                    "Нативная и кроссплатформенная разработка мобильных приложений для iOS и Android под ключ: от MVP и UX/UI дизайна до публикации в App Store и Google Play.",
                keywords: ["разработка мобильных приложений", "приложения iOS Android Бишкек", "React Native", "Flutter", "MVP разработка"],
                crumb: "Мобильные приложения",
            },
            en: {
                title: "iOS & Android Mobile App Development",
                description:
                    "Native and cross-platform iOS & Android mobile app engineering — from UX/UI prototyping and backend APIs to App Store and Google Play release.",
                keywords: ["mobile app development", "iOS Android apps", "cross-platform app", "React Native agency"],
                crumb: "Mobile Apps",
            },
            kg: {
                title: "iOS жана Android мобилдик тиркемелери",
                description:
                    "iOS жана Android үчүн нативдик жана кроссплатформалуу мобилдик тиркемелерди MVPден App Store менен Google Play'ге жарыялоого чейин толук иштеп чыгабыз.",
                keywords: ["мобилдик тиркеме иштеп чыгуу", "iOS тиркеме", "Android тиркеме", "Бишкек IT"],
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
                title: "Разработка iOS-приложений на Swift",
                description:
                    "Проектирование и разработка нативных приложений для iPhone и iPad на Swift/SwiftUI: плавный интерфейс по гайдлайнам Apple, интеграция API и релиз в App Store.",
                keywords: ["разработка iOS приложений", "Swift разработка", "приложение для iPhone", "публикация в App Store"],
                crumb: "iOS-приложения",
            },
            en: {
                title: "Native iOS App Development (Swift)",
                description:
                    "Native iPhone and iPad apps built with Swift & SwiftUI following Apple Human Interface Guidelines, complete with backend sync and App Store release.",
                keywords: ["iOS app development", "Swift developers", "iPhone app agency", "App Store release"],
                crumb: "iOS Apps",
            },
            kg: {
                title: "Swift тилинде iOS тиркемелерин жасоо",
                description:
                    "iPhone жана iPad үчүн Swift/SwiftUI негизиндеги нативдик тиркемелерди иштеп чыгуу, сервер менен интеграциялоо жана App Store'го жарыялоо.",
                keywords: ["iOS тиркеме жасоо", "Swift иштеп чыгуу", "App Store жарыялоо"],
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
                title: "Разработка Android-приложений на Kotlin",
                description:
                    "Нативные Android-приложения на Kotlin и Jetpack Compose: стабильная работа на любых смартфонах, офлайн-режим, push-уведомления и публикация в Google Play.",
                keywords: ["разработка Android приложений", "Kotlin разработка", "приложение для Android", "Google Play"],
                crumb: "Android-приложения",
            },
            en: {
                title: "Native Android App Development (Kotlin)",
                description:
                    "Reliable native Android apps built with Kotlin and Jetpack Compose — offline support, push notifications, API integration, and Google Play launch.",
                keywords: ["Android app development", "Kotlin developers", "Jetpack Compose", "Google Play launch"],
                crumb: "Android Apps",
            },
            kg: {
                title: "Kotlin тилинде Android тиркемелери",
                description:
                    "Kotlin жана Jetpack Compose негизиндеги Android тиркемелери: туруктуу иштөө, офлайн-режим, push-билдирмелер жана Google Play'ге чыгаруу.",
                keywords: ["Android тиркеме жасоо", "Kotlin иштеп чыгуу", "Google Play"],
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
                title: "Кроссплатформенные приложения iOS и Android",
                description:
                    "Единая кодовая база на React Native / Flutter сразу для iOS и Android: запуск быстрее на 40%, экономия бюджета и нативная производительность интерфейса.",
                keywords: ["кроссплатформенная разработка", "React Native", "Flutter", "приложение сразу на iOS и Android"],
                crumb: "Кроссплатформенные",
            },
            en: {
                title: "Cross-Platform Apps (React Native / Flutter)",
                description:
                    "One codebase on React Native or Flutter for both iOS and Android — launch up to 40% faster with lower budget and native-grade UI performance.",
                keywords: ["cross-platform app development", "React Native", "Flutter agency", "iOS and Android single codebase"],
                crumb: "Cross-Platform",
            },
            kg: {
                title: "Кроссплатформалуу тиркемелер (iOS / Android)",
                description:
                    "React Native / Flutter аркылуу iOS жана Android үчүн бирдиктүү код базасы: тезирээк ишке киргизүү, бюджетти үнөмдөө жана жогорку ылдамдык.",
                keywords: ["кроссплатформалуу тиркеме", "React Native", "Flutter", "iOS Android"],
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
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "3D-сайты, WebGL и 3D-визуализация",
                description:
                    "Интерактивные 3D-сайты на Three.js и WebGL, 3D-визуализация товаров и архитектурная 3D-визуализация с плавными 60 FPS в браузере и на смартфонах.",
                keywords: ["3D сайты", "Three.js разработка", "WebGL", "3D визуализация товаров", "архитектурная визуализация"],
                crumb: "3D Interactive",
            },
            en: {
                title: "3D Websites, WebGL & 3D Visualization",
                description:
                    "Interactive Three.js & WebGL websites, 3D product configurators, and architectural visualizations optimized for smooth 60 FPS across desktop and mobile.",
                keywords: ["3D websites", "Three.js studio", "WebGL development", "3D product visualization", "architectural 3D"],
                crumb: "3D Interactive",
            },
            kg: {
                title: "3D-сайттар, WebGL жана 3D-визуализация",
                description:
                    "Three.js жана WebGL негизиндеги интерактивдүү 3D-сайттар, товарлардын жана архитектуралык объекттердин 3D-визуализациясы.",
                keywords: ["3D сайттар", "Three.js", "3D визуализация", "архитектуралык визуализация"],
                crumb: "3D Interactive",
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
                title: "Интерактивные 3D-сайты на Three.js",
                description:
                    "Создаём имиджевые 3D-сайты с интерактивными сценами WebGL/Three.js, быстрой загрузкой, SEO-оптимизацией и адаптацией под мобильные устройства.",
                keywords: ["разработка 3D сайтов", "интерактивный сайт Three.js", "WebGL сайт под ключ"],
                crumb: "3D-сайты",
            },
            en: {
                title: "Interactive 3D Websites (Three.js)",
                description:
                    "Standout interactive 3D websites powered by Three.js and WebGL — fast loading, responsive mobile fallback, and full technical SEO.",
                keywords: ["3D website development", "Three.js website", "WebGL interactive site"],
                crumb: "3D Websites",
            },
            kg: {
                title: "Three.js интерактивдүү 3D-сайттары",
                description:
                    "WebGL/Three.js интерактивдүү сценалары бар имидждик 3D-сайттарды тез жүктөлүү, SEO-оптимизация жана мобилдик ыңгайлаштыруу менен жасайбыз.",
                keywords: ["3D сайт жасоо", "Three.js сайт", "WebGL"],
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
                title: "3D-визуализация товаров и конфигураторы",
                description:
                    "Фотореалистичные 3D-модели товаров, интерактивные 360° просмотрщики и конфигураторы для интернет-магазинов, маркетплейсов и презентаций.",
                keywords: ["3D визуализация товаров", "3D конфигуратор", "360 просмотр товара", "предметная 3D визуализация"],
                crumb: "Визуализация товаров",
            },
            en: {
                title: "3D Product Visualization & Configurators",
                description:
                    "Photorealistic 3D product models, interactive 360° viewers, and real-time browser configurators for e-commerce, marketplaces, and launches.",
                keywords: ["3D product visualization", "3D product configurator", "e-commerce 3D viewer"],
                crumb: "Product Visualization",
            },
            kg: {
                title: "Товарлардын 3D-визуализациясы",
                description:
                    "Интернет-дүкөндөр, маркетплейстер жана презентациялар үчүн товарлардын фотореалисттик 3D-моделдери жана 360° интерактивдүү көрсөткүчтөрү.",
                keywords: ["товар 3D визуализация", "3D конфигуратор", "360 көрсөтүү"],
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
                title: "Архитектурная 3D-визуализация и интерьеры",
                description:
                    "Реалистичная 3D-визуализация жилых комплексов, фасадов, планировок и интерьеров для застройщиков и архитектурных студий с интерактивным туром.",
                keywords: ["архитектурная 3D визуализация", "визуализация ЖК", "3D планировки", "интерьерная визуализация"],
                crumb: "Архитектурная визуализация",
            },
            en: {
                title: "Architectural 3D Visualization & Tours",
                description:
                    "Photorealistic exterior, interior, and floor-plan 3D visualization for real estate developers and architects, ready for interactive web showcases.",
                keywords: ["architectural 3D visualization", "real estate 3D rendering", "interactive floor plans"],
                crumb: "Architectural Visualization",
            },
            kg: {
                title: "Архитектуралык 3D-визуализация",
                description:
                    "Курулуш компаниялары жана архитекторлор үчүн турак жай комплекстеринин, фасаддардын, планировкалардын жана интерьерлердин 3D-визуализациясы.",
                keywords: ["архитектуралык 3D визуализация", "интерьер 3D", "турак жай визуализациясы"],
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
                title: "AI-чатботы для сайта, WhatsApp и Instagram",
                description:
                    "Разработка AI-чатботов 24/7 для сайта, WhatsApp, Instagram и корпоративных задач: обучение по вашей базе знаний, приём заявок и интеграция с CRM.",
                keywords: ["AI чатботы для бизнеса", "чатбот WhatsApp", "чатбот Instagram", "автоматизация поддержки AI", "ИИ бот Бишкек"],
                crumb: "AI-чатботы",
            },
            en: {
                title: "AI Chatbots — Web, WhatsApp & Instagram",
                description:
                    "24/7 custom AI chatbots for websites, WhatsApp Business API, Instagram Direct, and internal knowledge bases with direct CRM lead capture.",
                keywords: ["AI chatbots for business", "WhatsApp AI bot", "Instagram AI chatbot", "RAG corporate assistant"],
                crumb: "AI Chatbots",
            },
            kg: {
                title: "AI-чатботтор — Сайт, WhatsApp, Instagram",
                description:
                    "Сайт, WhatsApp, Instagram жана корпоративдик системалар үчүн 24/7 AI-чатботторду иштеп чыгуу: билим базасы боюнча жооп берүү жана CRM интеграциясы.",
                keywords: ["AI чатботтор", "WhatsApp бот", "Instagram бот", "бизнес автоматташтыруу"],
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
                title: "AI All-in-One: бот для всех каналов сразу",
                description:
                    "Единый AI-ассистент во всех каналах одновременно (сайт, WhatsApp, Instagram) с общим окном диалогов, базой знаний компании и интеграцией с CRM.",
                keywords: ["единый AI чатбот", "омниканальный чатбот", "бот для сайта WhatsApp Instagram"],
                crumb: "AI All-in-One",
            },
            en: {
                title: "AI All-in-One: Omnichannel Business Bot",
                description:
                    "One omnichannel AI assistant across website chat, WhatsApp, and Instagram Direct with a unified inbox, shared company knowledge base, and CRM sync.",
                keywords: ["omnichannel AI chatbot", "all-in-one AI assistant", "unified inbox chatbot"],
                crumb: "AI All-in-One",
            },
            kg: {
                title: "AI All-in-One: Бардык каналдар үчүн бот",
                description:
                    "Сайт, WhatsApp жана Instagram каналдарын бирдиктүү терезеде бириктирген AI-ассистент: компаниянын билим базасы жана CRM менен интеграция.",
                keywords: ["бирдиктүү AI чатбот", "WhatsApp Instagram бот", "AI All-in-One"],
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
                title: "AI-чатбот для сайта — консультант 24/7",
                description:
                    "Умный AI-виджет на любой сайт: консультирует по услугам и ценам, собирает контакты клиентов 24/7 и передаёт готовые заявки в вашу CRM.",
                keywords: ["AI чатбот для сайта", "онлайн консультант AI", "виджет чатбота на сайт"],
                crumb: "Чатбот для сайта",
            },
            en: {
                title: "Website AI Chatbot — 24/7 Assistant",
                description:
                    "Embeddable AI chat widget for any website: answers product questions from your knowledge base, qualifies leads 24/7, and sends inquiries to your CRM.",
                keywords: ["website AI chatbot", "AI chat widget", "lead capture chatbot"],
                crumb: "Website Chatbot",
            },
            kg: {
                title: "Сайт үчүн AI-чатбот — 24/7 кеңешчи",
                description:
                    "Каалаган сайтка орнотулуучу AI-виджет: кызматтар жана баалар боюнча 24/7 жооп берет, кардарлардын байланышын чогултуп CRMге өткөрөт.",
                keywords: ["сайт үчүн AI чатбот", "онлайн кеңешчи", "CRM интеграция"],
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
                title: "AI-чатбот для WhatsApp Business API",
                description:
                    "Официальный AI-бот для WhatsApp: мгновенные ответы клиентам 24/7, приём заказов, запись на услуги, передача сложных диалогов менеджеру и CRM.",
                keywords: ["AI чатбот WhatsApp", "WhatsApp Business API бот", "автоматизация WhatsApp"],
                crumb: "Чатбот для WhatsApp",
            },
            en: {
                title: "WhatsApp AI Chatbot (Business API)",
                description:
                    "Official WhatsApp Business API AI bot for instant 24/7 replies, order intake, appointment booking, human handoff, and CRM synchronization.",
                keywords: ["WhatsApp AI chatbot", "WhatsApp Business API", "WhatsApp sales automation"],
                crumb: "WhatsApp Chatbot",
            },
            kg: {
                title: "WhatsApp Business API AI-чатботу",
                description:
                    "Расмий WhatsApp Business API аркылуу AI-бот: 24/7 тез жооп берүү, буюртмаларды кабыл алуу, кызматтарга жазуу жана CRM интеграциясы.",
                keywords: ["WhatsApp AI чатбот", "WhatsApp Business API", "WhatsApp автоматташтыруу"],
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
                title: "AI-чатбот для Instagram Direct",
                description:
                    "Автоматизация продаж и поддержки в Instagram: бот отвечает в Direct и на комментарии за секунды, консультирует по каталогу и фиксирует заявки в CRM.",
                keywords: ["AI чатбот Instagram", "автоответчик Instagram Direct", "бот для продаж в Instagram"],
                crumb: "Чатбот для Instagram",
            },
            en: {
                title: "Instagram Direct & Comments AI Chatbot",
                description:
                    "Automate Instagram sales and customer support: instant AI replies in Direct and comments, catalog recommendations, and seamless CRM lead capture.",
                keywords: ["Instagram AI chatbot", "Instagram Direct automation", "social commerce bot"],
                crumb: "Instagram Chatbot",
            },
            kg: {
                title: "Instagram Direct үчүн AI-чатбот",
                description:
                    "Instagram аркылуу сатууну автоматташтыруу: Direct жана комментарийлерге секунд ичинде жооп берүү, каталог боюнча кеңеш жана CRMге заявка жөнөтүү.",
                keywords: ["Instagram AI чатбот", "Instagram Direct автоматташтыруу"],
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
                title: "Корпоративный AI-ассистент (RAG)",
                description:
                    "Приватный корпоративный AI-бот для сотрудников: мгновенный поиск по регламентам, договорам, инструкциям и внутренним базам с контролем доступа.",
                keywords: ["корпоративный AI ассистент", "RAG поиск по документам", "внутренний чатбот для компании"],
                crumb: "Корпоративный AI",
            },
            en: {
                title: "Corporate AI Assistant & RAG Search",
                description:
                    "Private internal AI assistant trained on your company SOPs, documents, and knowledge bases with role-based access control and data security.",
                keywords: ["corporate AI assistant", "enterprise RAG chatbot", "internal knowledge base AI"],
                crumb: "Corporate AI",
            },
            kg: {
                title: "Корпоративдик AI-ассистент (RAG)",
                description:
                    "Кызматкерлер үчүн жабык корпоративдик AI-бот: регламенттер, документтер жана ички нускамалар боюнча тез издөө жана коопсуз кирүү көзөмөлү.",
                keywords: ["корпоративдик AI ассистент", "RAG документ издөө", "ички чатбот"],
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
                title: "Аудит сайтов, кода, безопасности и UX",
                description:
                    "Комплексный аудит веб-проектов и приложений: проверка безопасности (OWASP Top 10), качества кода, скорости загрузки и UX/UI с подробным планом исправлений.",
                keywords: ["аудит безопасности сайта", "аудит кода", "OWASP Top 10", "аудит производительности", "UX/UI аудит"],
                crumb: "Аудиты",
            },
            en: {
                title: "Security, Code, Speed & UX/UI Audits",
                description:
                    "Comprehensive technical audits for web platforms and apps: OWASP Top 10 security testing, code quality review, speed profiling, and UX/UI diagnostics.",
                keywords: ["security audit", "OWASP Top 10", "code quality audit", "performance audit", "UX UI audit"],
                crumb: "Audits",
            },
            kg: {
                title: "Сайт, код, коопсуздук жана UX аудити",
                description:
                    "Веб-долбоорлордун жана тиркемелердин комплекстүү аудити: OWASP Top 10 коопсуздук текшерүүсү, код сапаты, ылдамдык жана UX/UI талдоосу.",
                keywords: ["коопсуздук аудити", "код аудити", "OWASP Top 10", "UX/UI аудит"],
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
                title: "Аудит безопасности сайта (OWASP Top 10)",
                description:
                    "Поиск уязвимостей (SQLi, XSS, CSRF, утечки доступов и API), тестирование защиты и подробный технический отчёт с приоритетными рекомендациями.",
                keywords: ["аудит безопасности OWASP", "проверка сайта на уязвимости", "пентест веб-приложения"],
                crumb: "Аудит безопасности",
            },
            en: {
                title: "Web & API Security Audit (OWASP Top 10)",
                description:
                    "Detect vulnerabilities including SQLi, XSS, CSRF, auth flaws, and API leaks — delivered with a prioritized remediation roadmap.",
                keywords: ["web security audit", "OWASP Top 10 audit", "API vulnerability assessment"],
                crumb: "Security Audit",
            },
            kg: {
                title: "Коопсуздук аудити (OWASP Top 10)",
                description:
                    "Аялуу жерлерди (SQLi, XSS, CSRF, API каталары) аныктоо, коргоону текшерүү жана оңдоо планы менен толук техникалык отчёт берүү.",
                keywords: ["коопсуздук аудити", "OWASP Top 10", "сайтты текшерүү"],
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
                title: "Аудит кода и архитектуры веб-проектов",
                description:
                    "Независимая проверка исходного кода, архитектуры, зависимостей и технического долга перед масштабированием, передачей команды или инвестициями.",
                keywords: ["аудит кода", "ревью архитектуры", "технический долг", "независимая оценка кода"],
                crumb: "Аудит кода",
            },
            en: {
                title: "Source Code & Architecture Audit",
                description:
                    "Independent review of source code, system architecture, dependencies, and technical debt before scaling, team handover, or due diligence.",
                keywords: ["code audit", "architecture review", "technical debt assessment"],
                crumb: "Code Audit",
            },
            kg: {
                title: "Коддун жана архитектуранын аудити",
                description:
                    "Масштабдоо же командага өткөрүү алдында баштапкы кодду, архитектураны жана техникалык карызды көз карандысыз текшерүү.",
                keywords: ["код аудити", "архитектура текшерүү", "техникалык аудит"],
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
                title: "Аудит скорости и Core Web Vitals",
                description:
                    "Профилирование фронтенда, серверных ответов и SQL-запросов: ускорение загрузки сайта, оптимизация LCP/INP/CLS и устойчивость под нагрузкой.",
                keywords: ["аудит производительности сайта", "оптимизация Core Web Vitals", "ускорение загрузки сайта"],
                crumb: "Аудит производительности",
            },
            en: {
                title: "Performance & Core Web Vitals Audit",
                description:
                    "Deep profiling of frontend bundles, backend latency, and slow SQL queries to boost LCP, INP, CLS, and high-traffic stability.",
                keywords: ["performance audit", "Core Web Vitals optimization", "website speed audit"],
                crumb: "Performance Audit",
            },
            kg: {
                title: "Ылдамдык жана Core Web Vitals аудити",
                description:
                    "Фронтенд, сервер жооптору жана SQL-суроолорду талдоо: сайттын жүктөлүү ылдамдыгын жогорулатуу жана LCP/INP/CLS көрсөткүчтөрүн жакшыртуу.",
                keywords: ["ылдамдык аудити", "Core Web Vitals", "сайтты тездетүү"],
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
                title: "UI/UX-аудит сайта для роста конверсии",
                description:
                    "Находим барьеры в пользовательских сценариях, формах и мобильной версии, которые снижают заявки, и даём пошаговый список улучшений для роста конверсии.",
                keywords: ["UI UX аудит", "аудит юзабилити сайта", "повышение конверсии сайта"],
                crumb: "UI/UX-аудит",
            },
            en: {
                title: "UI/UX & Conversion Rate Audit",
                description:
                    "Identify friction points across user flows, forms, and mobile layouts that hurt conversions — with actionable visual recommendations.",
                keywords: ["UI UX audit", "usability review", "conversion rate optimization"],
                crumb: "UI/UX Audit",
            },
            kg: {
                title: "Конверсия үчүн UI/UX-аудит",
                description:
                    "Колдонуучу сценарийлериндеги, формалардагы жана мобилдик версиядагы тоскоолдуктарды таап, заявкаларды көбөйтүү боюнча так сунуштарды беребиз.",
                keywords: ["UI UX аудит", "юзабилити текшерүү", "конверсияны өстүрүү"],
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
                title: "SEO-продвижение сайтов в Google и Яндексе",
                description:
                    "Профессиональное SEO-продвижение в Бишкеке и СНГ: технический SEO-аудит, внутренняя оптимизация, семантика, Schema.org и вывод сайта в ТОП поиска.",
                keywords: ["SEO продвижение Бишкек", "SEO оптимизация сайта", "вывод сайта в топ Google", "технический SEO аудит"],
                crumb: "SEO-оптимизация",
            },
            en: {
                title: "Technical SEO & Search Ranking Growth",
                description:
                    "Data-driven SEO services: comprehensive technical SEO audits, on-page optimization, structured data, Core Web Vitals, and sustainable Google ranking growth.",
                keywords: ["SEO optimization", "technical SEO agency", "Google search rankings", "SEO audit"],
                crumb: "SEO Optimization",
            },
            kg: {
                title: "Google жана Яндексте SEO-жылдыруу",
                description:
                    "Бишкекте жана КМШда кесипкөй SEO-жылдыруу: техникалык SEO-аудит, ички оптимизация, Schema.org жана издөөдө ТОПко чыгаруу.",
                keywords: ["SEO жылдыруу Бишкек", "SEO оптимизация", "Google топуна чыгаруу"],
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
                    "Глубокий SEO-аудит сайта: проверка индексации, robots.txt, sitemap, дублей, мета-тегов, скорости и конкурентов с чётким планом исправлений.",
                keywords: ["технический SEO аудит", "проверка индексации сайта", "анализ SEO ошибок"],
                crumb: "SEO-аудит",
            },
            en: {
                title: "Technical SEO Audit & Diagnostics",
                description:
                    "In-depth SEO audit covering crawlability, indexation, canonicals, structured data, site speed, and competitor gaps with a prioritized fix roadmap.",
                keywords: ["technical SEO audit", "SEO diagnostics", "crawlability audit"],
                crumb: "SEO Audit",
            },
            kg: {
                title: "Сайттын техникалык SEO-аудити",
                description:
                    "Сайттын терең SEO-аудити: индексация, robots.txt, sitemap, дубликаттар, мета-тегдер жана ылдамдыкты текшерип так оңдоо планын беребиз.",
                keywords: ["техникалык SEO аудит", "индексация текшерүү", "SEO талдоо"],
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
                title: "Внутренняя SEO-оптимизация сайта",
                description:
                    "Настройка мета-тегов, структуры H1–H3, микроразметки Schema.org, robots.txt, sitemap.xml, перелинковки и скорости загрузки для роста позиций.",
                keywords: ["внутренняя SEO оптимизация", "настройка мета-тегов", "микроразметка Schema.org"],
                crumb: "SEO-оптимизация",
            },
            en: {
                title: "On-Page & Technical SEO Implementation",
                description:
                    "Complete on-page and technical SEO setup: metadata, H1–H3 hierarchy, Schema.org JSON-LD, clean sitemaps, internal linking, and Core Web Vitals.",
                keywords: ["on-page SEO", "technical SEO implementation", "Schema.org markup"],
                crumb: "SEO Optimization",
            },
            kg: {
                title: "Сайттын ички SEO-оптимизациясы",
                description:
                    "Мета-тегдерди, H1–H3 түзүмүн, Schema.org микроразметкасын, robots.txt, sitemap.xml жана жүктөлүү ылдамдыгын толук тууралоо.",
                keywords: ["ички SEO оптимизация", "мета-тегдер", "Schema.org"],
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
                title: "SEO-продвижение сайта в ТОП поиска",
                description:
                    "Системное ежемесячное SEO-продвижение: сбор семантического ядра, создание посадочных страниц, рост органического трафика и прозрачная отчётность.",
                keywords: ["SEO продвижение сайта", "раскрутка сайта в Google", "органический трафик"],
                crumb: "SEO-продвижение",
            },
            en: {
                title: "Monthly SEO Growth & Search Promotion",
                description:
                    "Ongoing SEO promotion: keyword strategy, content architecture, authority building, monthly ranking tracking, and measurable organic lead growth.",
                keywords: ["SEO promotion", "organic traffic growth", "monthly SEO retainer"],
                crumb: "SEO Promotion",
            },
            kg: {
                title: "Сайтты ТОПко SEO-жылдыруу",
                description:
                    "Ай сайын системалуу SEO-жылдыруу: семантикалык ядро, контент стратегиясы, органикалык трафикти өстүрүү жана ачык отчёттуулук.",
                keywords: ["SEO жылдыруу", "Google топуна чыгаруу", "органикалык трафик"],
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
                title: "SEO-продвижение MAX для бизнеса",
                description:
                    "Максимальный пакет SEO для конкурентных ниш и мультирегиональных проектов: глубокий контент-маркетинг, link-building, аналитика и ускоренный рост.",
                keywords: ["комплексное SEO продвижение", "SEO для конкурентных ниш", "мультирегиональное SEO"],
                crumb: "SEO-продвижение MAX",
            },
            en: {
                title: "SEO Promotion MAX — Enterprise Scaling",
                description:
                    "Enterprise-grade SEO program for competitive markets and multi-region sites: aggressive content scaling, authority links, and full conversion analytics.",
                keywords: ["enterprise SEO", "competitive SEO scaling", "multilingual SEO"],
                crumb: "SEO Promotion MAX",
            },
            kg: {
                title: "SEO-жылдыруу MAX — бизнес өсүшү",
                description:
                    "Жогорку атаандаштыктагы нишалар үчүн максималдуу SEO пакети: терең контент-маркетинг, шилтеме стратегиясы жана аналитика.",
                keywords: ["комплекстүү SEO", "SEO MAX", "трафикти масштабдоо"],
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
                title: "Разработка админ-панели и CRM",
                description:
                    "Удобная кастомная админ-панель и CRM для управления контентом, заказами, клиентами, ролями и сквозной аналитикой вашего веб-проекта.",
                keywords: ["разработка админ-панели", "CMS под заказ", "панель управления сайтом"],
                crumb: "Админ-панель",
            },
            en: {
                title: "Custom Admin Panel & CRM Development",
                description:
                    "Tailored admin dashboards for managing content, orders, leads, roles, and real-time analytics without clunky off-the-shelf limitations.",
                keywords: ["custom admin panel", "back-office dashboard", "headless CMS"],
                crumb: "Admin Panel",
            },
            kg: {
                title: "Сайт үчүн админ-панель иштеп чыгуу",
                description:
                    "Контентти, буюртмаларды, кардарларды, укуктарды жана реалдуу убакыттагы аналитиканы башкаруу үчүн ыңгайлуу жеке админ-панель иштеп чыгуу.",
                keywords: ["админ-панель жасоо", "сайт башкаруу панели"],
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
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Регистрация доменов (.com, .net, .io) и DNS",
                description:
                    "Подбираем и регистрируем международные домены (.com, .net, .org, .io, .dev), настраиваем DNS-записи, корпоративную почту и автопродление.",
                keywords: ["регистрация домена .com", "настройка DNS", "покупка домена Бишкек"],
                crumb: "Домены",
            },
            en: {
                title: "Domain Registration (.com, .net, .io) & DNS",
                description:
                    "International domain registration (.com, .net, .org, .io, .dev), DNS configuration, SPF/DKIM/DMARC corporate email setup, and renewals.",
                keywords: ["domain registration", "DNS setup", ".com domain registration"],
                crumb: "Domains",
            },
            kg: {
                title: "Эл аралык домен каттоо (.com, .io) жана DNS",
                description:
                    ".com, .net, .org, .io жана башка эл аралык зоналарда домен тандоо, каттоо, DNS-жазууларын жана корпоративдик почтаны толук тууралоо.",
                keywords: ["домен каттоо .com", "DNS тууралоо"],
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
        indexedLocales: ALL_LOCALES,
        locales: {
            ru: {
                title: "Хостинг, VPS-серверы и настройка деплоя",
                description:
                    "Подбор и настройка надёжного облачного хостинга и VPS-серверов: доступность 99.9%, резервное копирование, CDN, CI/CD и мониторинг 24/7.",
                keywords: ["настройка хостинга", "VPS сервер", "деплой Next.js", "облачный сервер"],
                crumb: "Хостинг и серверы",
            },
            en: {
                title: "Cloud Hosting, VPS Setup & Deployment",
                description:
                    "Production-ready cloud hosting and VPS setup with 99.9% uptime, automated backups, CDN caching, CI/CD pipelines, and 24/7 monitoring.",
                keywords: ["cloud hosting setup", "VPS configuration", "Next.js deployment"],
                crumb: "Hosting & Servers",
            },
            kg: {
                title: "Хостинг, VPS-серверлер жана деплой",
                description:
                    "Ишенимдүү булут хостингин жана VPS-серверлерди тандоо жана тууралоо: 99.9% жеткиликтүүлүк, резервдик көчүрмөлөр, CDN жана 24/7 мониторинг.",
                keywords: ["хостинг тууралоо", "VPS сервер", "сайт жайгаштыруу"],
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
                title: "Техническая поддержка и сопровождение",
                description:
                    "Постоянное техническое обслуживание сайтов и веб-сервисов: мониторинг 24/7, обновления безопасности, резервные копии и оперативные доработки.",
                keywords: ["техническая поддержка сайтов", "сопровождение веб-проектов", "обслуживание сайта Бишкек"],
                crumb: "Техподдержка",
            },
            en: {
                title: "Website Technical Maintenance & SLA",
                description:
                    "Reliable website maintenance and SLA support: 24/7 uptime monitoring, security updates, automated backups, and rapid feature enhancements.",
                keywords: ["website maintenance", "technical support SLA", "web app support"],
                crumb: "Technical Maintenance",
            },
            kg: {
                title: "Сайттарды техникалык колдоо жана тейлөө",
                description:
                    "Сайттарды жана веб-сервистерди туруктуу техникалык тейлөө: 24/7 мониторинг, коопсуздук жаңыртуулары, бэкаптар жана ыкчам оңдоолор.",
                keywords: ["сайт техникалык колдоо", "веб тейлөө"],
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
                title: "Портфолио и кейсы — наши проекты",
                description:
                    "Реализованные сайты, веб-платформы, мобильные приложения и интерактивные демо от Asman Tech: AUCAHACK, Konurat Construction, Alfa Park и Knopka.",
                keywords: ["портфолио IT компании", "кейсы разработки сайтов", "проекты Asman Tech"],
                crumb: "Проекты",
            },
            en: {
                title: "Portfolio & Case Studies — Live Demos",
                description:
                    "Explore websites, web platforms, and applications built by Asman Tech — including AUCAHACK, Konurat Construction, Alfa Park, Knopka, and live demos.",
                keywords: ["IT studio portfolio", "web development case studies", "Asman Tech projects"],
                crumb: "Projects",
            },
            kg: {
                title: "Портфолио жана кейстер — долбоорлор",
                description:
                    "Asman Tech тарабынан жасалган сайттар, платформалар жана интерактивдүү демолор: AUCAHACK, Konurat Construction, Alfa Park, Knopka жана башкалар.",
                keywords: ["IT портфолио", "сайт кейстери", "Asman Tech долбоорлору"],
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
                title: "8 гарантий качества по договору",
                description:
                    "Прозрачная работа по официальному договору: фиксированная цена и сроки, передача исходного кода, гарантия качества и 100% возврат средств.",
                keywords: ["гарантии разработки сайта", "договор на разработку", "возврат средств IT студия"],
                crumb: "Гарантии",
            },
            en: {
                title: "8 Quality Guarantees & Money-Back Policy",
                description:
                    "Risk-free engineering under official contract: fixed scope, deadline accountability, full source code ownership, post-launch warranty, and money-back guarantee.",
                keywords: ["software development guarantee", "fixed price IT contract", "money-back guarantee"],
                crumb: "Guarantee",
            },
            kg: {
                title: "Келишим боюнча 8 сапат кепилдиги",
                description:
                    "Расмий келишим менен ачык иштөө: бекитилген баа жана мөөнөт, баштапкы кодду өткөрүү, сапат кепилдиги жана 100% акчаны кайтаруу.",
                keywords: ["сапат кепилдиги", "IT келишим", "акчаны кайтаруу кепилдиги"],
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
                title: "Акции на разработку — скидки до 50%",
                description:
                    "Выгодные акции и спецпредложения Asman Tech на создание сайтов, мобильных приложений, AI-чатботов, 3D-визуализацию и SEO-продвижение.",
                keywords: ["акции на разработку сайта", "скидки IT услуги Бишкек", "спецпредложения Asman Tech"],
                crumb: "Акции",
            },
            en: {
                title: "Special Offers & Discounts up to 50%",
                description:
                    "Current promotions and special packages from Asman Tech for website development, mobile apps, AI chatbots, 3D interactive, and SEO.",
                keywords: ["web development offers", "IT studio discounts", "Asman Tech promotions"],
                crumb: "Offers",
            },
            kg: {
                title: "Акциялар — 50% чейин арзандатуу",
                description:
                    "Asman Tech'тин сайттарды, мобилдик тиркемелерди, AI-чатботторду жана SEO-кызматтарды иштеп чыгууга арналган атайын акциялары.",
                keywords: ["сайт жасоого арзандатуу", "IT акциялар Бишкек"],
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
                title: "Карьера, вакансии и партнёрство",
                description:
                    "Открытые вакансии для разработчиков и дизайнеров, бизнес-партнёрство и программа амбассадоров IT-студии Asman Tech в Бишкеке.",
                keywords: ["вакансии IT Бишкек", "карьера в Asman Tech", "партнёрство IT студия"],
                crumb: "Карьера",
            },
            en: {
                title: "Career, Open Roles & Partnerships",
                description:
                    "Open vacancies for software engineers and designers, strategic business partnerships, and the Asman Tech ambassador program in Bishkek.",
                keywords: ["IT jobs Bishkek", "Asman Tech careers", "tech partnerships"],
                crumb: "Career",
            },
            kg: {
                title: "Карьера, вакансиялар жана өнөктөштүк",
                description:
                    "Бишкектеги Asman Tech IT-студиясындагы иштеп чыгуучулар жана дизайнерлер үчүн вакансиялар, бизнес-өнөктөштүк жана амбассадорлор программасы.",
                keywords: ["IT вакансиялар Бишкек", "Asman Tech карьера"],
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
                title: "Блог: цены, скорость и честные разборы",
                description:
                    "Блог IT-студии Asman Tech: сколько стоит сайт, как мы ускоряем сайты, Tilda или код, AI-чатботы для WhatsApp. Только проверенные факты.",
                keywords: ["блог веб-разработка", "сколько стоит сайт Бишкек", "ускорение сайта", "чатбот WhatsApp"],
                crumb: "Блог",
            },
            en: {
                title: "Blog: Pricing, Speed & Honest Breakdowns",
                description:
                    "The Asman Tech blog: what a website costs and why, how we make sites faster, Tilda vs custom code, AI chatbots for WhatsApp. Verified facts only.",
                keywords: ["web development blog", "website cost Bishkek", "site speed", "WhatsApp chatbot"],
                crumb: "Blog",
            },
            kg: {
                title: "Блог: баалар, ылдамдык жана чынчыл талдоолор",
                description:
                    "Asman Tech блогу: сайт канча турат, сайттарды кантип тездетебиз, Tilda же код, WhatsApp үчүн AI-чатботтор. Текшерилген фактылар гана.",
                keywords: ["веб-иштеп чыгуу блогу", "сайт канча турат Бишкек", "сайтты тездетүү"],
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
                title: "Вакансии — IT, электроника и дизайн",
                description:
                    "Asman Tech набирает IT-разработчиков, электроинженеров (ESP32, Arduino) и IT-дизайнеров. Ищем молодых талантов, которые отлично работают с ИИ.",
                keywords: ["вакансии IT Бишкек", "вакансия электроинженер ESP32", "вакансия дизайнер Бишкек"],
                crumb: "Вакансии",
            },
            en: {
                title: "Vacancies — IT, Electronics & Design",
                description:
                    "Asman Tech is hiring IT developers, electrical engineers (ESP32, Arduino) and IT designers. We're looking for young talents who work with AI like pros.",
                keywords: ["IT jobs Bishkek", "ESP32 engineer job", "designer job Bishkek"],
                crumb: "Vacancies",
            },
            kg: {
                title: "Вакансиялар — IT, электроника жана дизайн",
                description:
                    "Asman Tech IT-иштеп чыгуучуларды, электр инженерлерди (ESP32, Arduino) жана IT-дизайнерлерди кабыл алат.",
                keywords: ["IT вакансиялар Бишкек", "электр инженер вакансия"],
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
                title: "Амбассадоры — три уровня и требования",
                description:
                    "Программа амбассадоров Asman Tech: уровни «Начальный», «Амбассадор» и «Главный», требования к подписчикам, просмотрам и активности.",
                keywords: ["амбассадор Asman Tech", "амбассадор бренда Кыргызстан", "блогер сотрудничество Бишкек"],
                crumb: "Амбассадоры",
            },
            en: {
                title: "Ambassadors — Three Levels & Requirements",
                description:
                    "The Asman Tech ambassador program: Starter, Ambassador and Lead levels with requirements for followers, views and activity.",
                keywords: ["Asman Tech ambassador", "brand ambassador Kyrgyzstan", "influencer partnership Bishkek"],
                crumb: "Ambassadors",
            },
            kg: {
                title: "Амбассадорлор — үч деңгээл жана талаптар",
                description:
                    "Asman Tech амбассадорлор программасы: «Баштапкы», «Амбассадор» жана «Башкы» деңгээлдери, жазылуучуларга, көрүүлөргө жана активдүүлүккө талаптар.",
                keywords: ["Asman Tech амбассадор", "бренд амбассадору Кыргызстан"],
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
                title: "Контакты — обсудить IT-проект в Бишкеке",
                description:
                    "Свяжитесь с Asman Tech в Бишкеке: телефон +996 755 275 270, WhatsApp, Telegram @AsmanTech, почта hello@asmantech.com. Бесплатная оценка проекта.",
                keywords: ["контакты Asman Tech", "заказать сайт Бишкек", "телефон Asman Tech"],
                crumb: "Контакты",
            },
            en: {
                title: "Contacts — Start Your Project in Bishkek",
                description:
                    "Get in touch with Asman Tech in Bishkek: phone +996 755 275 270, WhatsApp, Telegram @AsmanTech, email hello@asmantech.com. Free project estimate.",
                keywords: ["contact Asman Tech", "hire web developers Bishkek", "IT agency contact"],
                crumb: "Contacts",
            },
            kg: {
                title: "Байланыш — IT-долбоорду талкуулоо",
                description:
                    "Бишкектеги Asman Tech менен байланышыңыз: +996 755 275 270, WhatsApp, Telegram @AsmanTech, hello@asmantech.com. Долбоорду акысыз баалоо.",
                keywords: ["Asman Tech байланыш", "сайт буюртма берүү Бишкек"],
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
                    "IT-студия Asman Tech в Бишкеке: команда full-stack и мобильных инженеров, официальный договор, 8 гарантий качества и более 20 реализованных продуктов.",
                keywords: ["о компании Asman Tech", "IT студия Бишкек", "команда разработчиков Кыргызстан"],
                crumb: "О компании",
            },
            en: {
                title: "About Us & Engineering Team in Bishkek",
                description:
                    "Learn about Asman Tech in Bishkek: full-stack & mobile engineers, transparent contracts, 8 quality guarantees, and 20+ shipped digital products.",
                keywords: ["about Asman Tech", "IT studio Bishkek", "software engineering team Kyrgyzstan"],
                crumb: "About Us",
            },
            kg: {
                title: "Компания жана команда жөнүндө — Бишкек",
                description:
                    "Бишкектеги Asman Tech IT-студиясы: full-stack жана мобилдик инженерлер командасы, расмий келишим, 8 сапат кепилдиги жана 20+ ишке ашырылган долбоор.",
                keywords: ["Asman Tech жөнүндө", "Бишкек IT студия", "иштеп чыгуучулар командасы"],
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
                keywords: ["политика конфиденциальности", "защита данных Asman Tech"],
                crumb: "Политика конфиденциальности",
            },
            en: {
                title: "Privacy Policy & Data Protection",
                description:
                    "How Asman Tech (Bishkek, Kyrgyz Republic) collects, stores, protects, and deletes personal data submitted through website inquiries and forms.",
                keywords: ["privacy policy", "Asman Tech data protection"],
                crumb: "Privacy Policy",
            },
            kg: {
                title: "Купуялуулук саясаты",
                description:
                    "Бишкектеги Asman Tech IT-студиясына кайрылганда жеке маалыматтарды чогултуу, сактоо, коргоо жана өчүрүү тартиби жөнүндө купуялуулук саясаты.",
                keywords: ["купуялуулук саясаты", "Asman Tech маалымат коргоо"],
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
                    "Условия использования сайта asmantech.com, права на интеллектуальную собственность, гарантии, конфиденциальность (NDA) и порядок заключения договоров.",
                keywords: ["пользовательское соглашение", "условия использования Asman Tech"],
                crumb: "Пользовательское соглашение",
            },
            en: {
                title: "Terms of Service & Legal Notice",
                description:
                    "Terms governing use of asmantech.com, intellectual property rights, project contracts, NDA confidentiality, and Kyrgyz Republic jurisdiction.",
                keywords: ["terms of service", "Asman Tech legal notice"],
                crumb: "Terms of Service",
            },
            kg: {
                title: "Колдонуучу келишими",
                description:
                    "asmantech.com сайтын колдонуу шарттары, интеллектуалдык менчик укуктары, келишимдик кепилдиктер, купуялуулук (NDA) жана укуктук негиздер.",
                keywords: ["колдонуучу келишими", "Asman Tech шарттары"],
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
    };
}

/** Распаковка словаря Tr из getMessages() (packTr превращает его в массив [key, val][]) */
export function unpackTrDict(raw: unknown): Record<string, string> | undefined {
    if (!raw) return undefined;
    if (Array.isArray(raw)) return Object.fromEntries(raw as [string, string][]);
    if (typeof raw === "object") return raw as Record<string, string>;
    return undefined;
}
