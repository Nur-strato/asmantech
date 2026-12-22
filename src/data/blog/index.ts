import type { Locale } from "@/i18n/routing";
import type { BlogBlock, BlogCategory, BlogPost } from "./types";
import { siteSpeed } from "./posts/site-speed";
import { websiteCost } from "./posts/website-cost";
import { tildaVsCode } from "./posts/tilda-vs-code";
import { whatsappChatbot } from "./posts/whatsapp-chatbot";
import { mobileAppCost } from "./posts/mobile-app-cost";
import { seoStart } from "./posts/seo-start";
import { hostingPlan } from "./posts/hosting-plan";
import { whichAudit } from "./posts/which-audit";
import { kgDomain } from "./posts/kg-domain";

export type { BlogBlock, BlogPost } from "./types";

/** Все статьи, новые сверху. Новая статья = новый файл в ./posts + строка здесь. */
export const BLOG_POSTS: BlogPost[] = [kgDomain, siteSpeed, websiteCost, mobileAppCost, seoStart, whichAudit, hostingPlan, tildaVsCode, whatsappChatbot].sort((a, b) => b.date.localeCompare(a.date));

export const BLOG_BASE = "/career/blog";

export function getPost(slug: string): BlogPost | undefined {
    return BLOG_POSTS.find((p) => p.slug === slug);
}

function blockText(b: BlogBlock): string {
    switch (b.type) {
        case "p":
        case "h2":
            return b.text;
        case "list":
            return b.items.join(" ");
        case "table":
            return [...b.head, ...b.rows.flat(), b.caption ?? ""].join(" ");
        case "callout":
            return `${b.title ?? ""} ${b.text}`;
        case "stats":
            return b.items.map((i) => `${i.value} ${i.label}`).join(" ");
        case "compare":
            return `${b.before.value} ${b.after.value} ${b.caption}`;
    }
}

/** Точное количество слов в статье (без разметки ссылок и JSON-ключей) */
export function postWordCount(post: BlogPost, locale: Locale): number {
    const loc = post.locales[locale];
    const plain = [loc.title, ...loc.tldr, ...loc.blocks.map(blockText)]
        .join(" ")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/\*\*/g, "");
    return plain.split(/\s+/).filter(Boolean).length;
}

/** Время чтения: ~180 слов в минуту, минимум 1 минута */
export function readingMinutes(post: BlogPost, locale: Locale): number {
    return Math.max(1, Math.round(postWordCount(post, locale) / 180));
}

export const CATEGORY_LABELS: Record<BlogCategory, Record<Locale, string>> = {
    prices: { ru: "Цены", en: "Pricing", kg: "Баалар" },
    speed: { ru: "Скорость", en: "Speed", kg: "Ылдамдык" },
    choice: { ru: "Выбор решения", en: "Choosing", kg: "Тандоо" },
    ai: { ru: "AI", en: "AI", kg: "AI" },
    seo: { ru: "SEO", en: "SEO", kg: "SEO" },
    infra: { ru: "Инфраструктура", en: "Infrastructure", kg: "Инфраструктура" },
    audit: { ru: "Аудит", en: "Audit", kg: "Аудит" },
};

export const BLOG_UI: Record<Locale, {
    tldr: string;
    toc: string;
    minRead: string;
    related: string;
    share: string;
    copied: string;
    copy: string;
    allPosts: string;
    readMore: string;
    ctaButton: string;
    by: string;
    published: string;
    lead: string;
    latest: string;
}> = {
    ru: {
        tldr: "Коротко",
        toc: "Содержание",
        minRead: "мин чтения",
        related: "Читайте также",
        share: "Поделиться",
        copied: "Ссылка скопирована",
        copy: "Скопировать ссылку",
        allPosts: "Все статьи",
        readMore: "Читать",
        ctaButton: "Обсудить задачу",
        by: "Команда Asman Tech",
        published: "Опубликовано",
        lead: "Цены, сроки, скорость сайтов и выбор решений. Коротко и с цифрами.",
        latest: "Новое в блоге",
    },
    en: {
        tldr: "In short",
        toc: "Contents",
        minRead: "min read",
        related: "Read next",
        share: "Share",
        copied: "Link copied",
        copy: "Copy link",
        allPosts: "All posts",
        readMore: "Read",
        ctaButton: "Discuss your task",
        by: "Asman Tech team",
        published: "Published",
        lead: "Pricing, timelines, site speed and choosing solutions. Short and with numbers.",
        latest: "New on the blog",
    },
    kg: {
        tldr: "Кыскача",
        toc: "Мазмуну",
        minRead: "мүн. окуу",
        related: "Дагы окуңуз",
        share: "Бөлүшүү",
        copied: "Шилтеме көчүрүлдү",
        copy: "Шилтемени көчүрүү",
        allPosts: "Бардык макалалар",
        readMore: "Окуу",
        ctaButton: "Тапшырманы талкуулоо",
        by: "Asman Tech командасы",
        published: "Жарыяланды",
        lead: "Баалар, мөөнөттөр, сайттын ылдамдыгы жана чечим тандоо. Кыска жана сандар менен.",
        latest: "Блогдо жаңы",
    },
};

const DATE_LOCALE: Record<Locale, string> = { ru: "ru-RU", en: "en-US", kg: "ky-KG" };
export function formatDate(iso: string, locale: Locale): string {
    return new Date(`${iso}T12:00:00Z`).toLocaleDateString(DATE_LOCALE[locale], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
