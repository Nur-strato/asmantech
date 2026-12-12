import type { Locale } from "@/i18n/routing";

/**
 * Статья блога хранится блоками — так её можно красиво сверстать и одинаково перевести на 3 языка.
 * Внутри текста: **жирный** и [ссылка](/путь) (внутренние пути — без префикса языка).
 */
export type BlogBlock =
    | { type: "p"; text: string }
    | { type: "h2"; id: string; text: string }
    | { type: "list"; items: string[]; ordered?: boolean }
    | { type: "table"; head: string[]; rows: string[][]; caption?: string }
    | { type: "callout"; tone: "info" | "warn" | "good"; title?: string; text: string }
    | { type: "stats"; items: { value: string; label: string }[] }
    | { type: "compare"; before: { label: string; value: string }; after: { label: string; value: string }; caption: string };

export type BlogPostLocale = {
    title: string;
    description: string;
    /** «Коротко» — 3–4 пункта для тех, кто не читает дальше */
    tldr: string[];
    /** Призыв в конце статьи (крупный текст на тёмном блоке с кнопками) */
    cta: string;
    blocks: BlogBlock[];
};

export type BlogCategory = "prices" | "speed" | "choice" | "ai" | "seo" | "infra" | "audit";

export type BlogPost = {
    slug: string;
    /** ISO-дата публикации */
    date: string;
    updated?: string;
    category: BlogCategory;
    /** Услуга, к которой ведёт статья (CTA в конце) */
    service: { href: string; label: Record<Locale, string> };
    locales: Record<Locale, BlogPostLocale>;
};
