import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
    locales: ["ru", "en", "kg"],
    defaultLocale: "ru",
    // Русский остаётся на старых адресах (/contacts), остальные — /en/contacts, /kg/contacts
    localePrefix: "as-needed",
    // Язык выбирается только адресом, без автоопределения по браузеру
    localeDetection: false,
    // Отключаем автоматический HTTP-заголовок Link от next-intl (он отправлял невалидный hreflang="kg");
    // корректные hreflang (ru, en, ky, x-default) генерируются централизованно в <head> и sitemap.xml.
    alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
