import { ArrowUpRight } from "lucide-react";
import { getMessages } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { BLOG_BASE, BLOG_POSTS, CATEGORY_LABELS, readingMinutes, type BlogPost } from "@/data/blog";
import { PROJECTS, PROJECTS_BASE, type Project } from "@/data/projects";
import { translate } from "@/i18n/tr";
import { normalizeLocale, unpackTrDict } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";

const UI: Record<
    Locale,
    {
        casesBadge: string;
        casesTitle: string;
        allCases: string;
        blogBadge: string;
        blogTitle: string;
        allPosts: string;
        minRead: string;
    }
> = {
    ru: {
        casesBadge: "Кейсы",
        casesTitle: "Реализованные проекты",
        allCases: "Все проекты",
        blogBadge: "Блог",
        blogTitle: "Полезные статьи по теме",
        allPosts: "Все статьи",
        minRead: "мин",
    },
    en: {
        casesBadge: "Case Studies",
        casesTitle: "Related Projects",
        allCases: "All projects",
        blogBadge: "Blog",
        blogTitle: "Related Guides",
        allPosts: "All articles",
        minRead: "min",
    },
    kg: {
        casesBadge: "Кейстер",
        casesTitle: "Ишке ашырылган долбоорлор",
        allCases: "Бардык долбоорлор",
        blogBadge: "Блог",
        blogTitle: "Тема боюнча макалалар",
        allPosts: "Бардык макалалар",
        minRead: "мүн",
    },
};

function sectionRoot(href: string): string {
    const parts = href.split("/").filter(Boolean);
    if (parts[0] === "solutions" && parts[1] === "additional" && parts[2]) {
        return `/${parts.slice(0, 3).join("/")}`;
    }
    return `/${parts.slice(0, 2).join("/")}`;
}

export function pickRelatedProjects(serviceHref: string, limit = 3): Project[] {
    const root = sectionRoot(serviceHref);
    const exact = PROJECTS.filter((p) => p.relatedServiceHref === serviceHref);
    const section = PROJECTS.filter((p) => p.relatedServiceHref !== serviceHref && p.relatedServiceHref.startsWith(root));
    const fallback = PROJECTS.filter((p) => !exact.includes(p) && !section.includes(p));
    return [...exact, ...section, ...fallback].slice(0, limit);
}

export function pickRelatedPosts(serviceHref: string, limit = 2): BlogPost[] {
    const root = sectionRoot(serviceHref);
    const exact = BLOG_POSTS.filter((p) => p.service.href === serviceHref);
    const section = BLOG_POSTS.filter((p) => p.service.href !== serviceHref && sectionRoot(p.service.href) === root);
    const fallback = BLOG_POSTS.filter((p) => !exact.includes(p) && !section.includes(p));
    return [...exact, ...section, ...fallback].slice(0, limit);
}

/**
 * Сквозная перелинковка для страниц услуг: релевантные кейсы + профильные статьи блога.
 * Серверный компонент — 0 КБ клиентского JS и 0 КБ в TrScope.
 */
export async function ServiceRelated({ serviceHref, locale: rawLocale }: { serviceHref: string; locale: string }) {
    const locale = normalizeLocale(rawLocale);
    const ui = UI[locale];
    const dict = unpackTrDict((await getMessages({ locale })).Tr);
    const tr = (value: string) => translate(dict, value) as string;

    const projects = pickRelatedProjects(serviceHref, 3);
    const posts = pickRelatedPosts(serviceHref, 2);

    return (
        <section
            aria-label={`${ui.casesTitle} · ${ui.blogTitle}`}
            className="mx-auto w-full max-w-[1544px] px-5 pb-16 sm:px-10 sm:pb-20"
        >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Релевантные кейсы */}
                <div className="rounded-[28px] bg-white p-6 ring-1 ring-black/[0.06] sm:rounded-[36px] sm:p-10 lg:col-span-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <span className="inline-flex h-8 items-center rounded-full bg-neutral-950 px-3 font-mono text-[12px] font-semibold text-white">
                                {ui.casesBadge}
                            </span>
                            <h2 className="text-[22px] font-semibold tracking-[-0.03em] text-neutral-950 sm:text-[26px]">
                                {ui.casesTitle}
                            </h2>
                        </div>
                        <Link
                            href={PROJECTS_BASE}
                            className="inline-flex items-center gap-1 text-[14px] font-medium text-neutral-600 transition-colors hover:text-neutral-950"
                        >
                            {ui.allCases}
                            <ArrowUpRight size={15} aria-hidden="true" />
                        </Link>
                    </div>

                    <ul className="mt-6 divide-y divide-neutral-200/80 border-t border-neutral-200/80">
                        {projects.map((p) => (
                            <li key={p.slug}>
                                <Link
                                    href={`${PROJECTS_BASE}/${p.slug}`}
                                    className="group flex items-start justify-between gap-4 py-4 transition-colors"
                                >
                                    <div className="min-w-0">
                                        <span className="block text-[17px] font-semibold tracking-[-0.02em] text-neutral-950 group-hover:underline group-hover:underline-offset-4">
                                            {p.title}
                                        </span>
                                        <span className="mt-1 block text-[14.5px] leading-snug text-neutral-500">
                                            {tr(p.summary)}
                                        </span>
                                    </div>
                                    <ArrowUpRight
                                        size={18}
                                        aria-hidden="true"
                                        className="mt-1 shrink-0 text-neutral-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neutral-950"
                                    />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Релевантные статьи блога */}
                <div className="rounded-[28px] bg-white p-6 ring-1 ring-black/[0.06] sm:rounded-[36px] sm:p-10 lg:col-span-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <span className="inline-flex h-8 items-center rounded-full bg-neutral-100 px-3 font-mono text-[12px] font-semibold text-neutral-900">
                                {ui.blogBadge}
                            </span>
                            <h2 className="text-[22px] font-semibold tracking-[-0.03em] text-neutral-950 sm:text-[26px]">
                                {ui.blogTitle}
                            </h2>
                        </div>
                        <Link
                            href={BLOG_BASE}
                            className="inline-flex items-center gap-1 text-[14px] font-medium text-neutral-600 transition-colors hover:text-neutral-950"
                        >
                            {ui.allPosts}
                            <ArrowUpRight size={15} aria-hidden="true" />
                        </Link>
                    </div>

                    <ul className="mt-6 divide-y divide-neutral-200/80 border-t border-neutral-200/80">
                        {posts.map((post) => {
                            const copy = post.locales[locale];
                            return (
                                <li key={post.slug}>
                                    <Link
                                        href={`${BLOG_BASE}/${post.slug}`}
                                        className="group flex items-start justify-between gap-4 py-4 transition-colors"
                                    >
                                        <div className="min-w-0">
                                            <span className="font-mono text-[11.5px] text-neutral-400">
                                                {CATEGORY_LABELS[post.category][locale]} · {readingMinutes(post, locale)} {ui.minRead}
                                            </span>
                                            <span className="mt-1 block text-[17px] font-semibold leading-snug tracking-[-0.02em] text-neutral-950 group-hover:underline group-hover:underline-offset-4">
                                                {copy.title}
                                            </span>
                                            <span className="mt-1 line-clamp-2 block text-[14px] leading-snug text-neutral-500">
                                                {copy.description}
                                            </span>
                                        </div>
                                        <ArrowUpRight
                                            size={18}
                                            aria-hidden="true"
                                            className="mt-1 shrink-0 text-neutral-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neutral-950"
                                        />
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </section>
    );
}

/** Сквозная перелинковка для статей блога: 2 релевантных кейса */
export async function BlogRelatedCases({ serviceHref, locale: rawLocale }: { serviceHref: string; locale: string }) {
    const locale = normalizeLocale(rawLocale);
    const ui = UI[locale];
    const dict = unpackTrDict((await getMessages({ locale })).Tr);
    const tr = (value: string) => translate(dict, value) as string;
    const projects = pickRelatedProjects(serviceHref, 2);

    return (
        <section aria-label={ui.casesTitle} className="mt-6">
            <div className="rounded-[28px] bg-home-sheet p-6 ring-1 ring-home-line/[0.06] sm:rounded-[36px] sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-[24px] font-semibold tracking-[-0.035em] text-home-fg sm:text-[32px]">
                        {ui.casesTitle}
                    </h2>
                    <Link
                        href={PROJECTS_BASE}
                        className="inline-flex items-center gap-1 text-[14px] font-medium text-home-muted transition-colors hover:text-home-fg"
                    >
                        {ui.allCases}
                        <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                </div>
                <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                    {projects.map((p) => (
                        <li key={p.slug}>
                            <Link
                                href={`${PROJECTS_BASE}/${p.slug}`}
                                className="group flex h-full items-start justify-between gap-4 rounded-[22px] bg-home-raised/80 p-5 ring-1 ring-home-line/[0.08] transition-colors hover:bg-home-sheet hover:ring-home-line/20"
                            >
                                <div className="min-w-0">
                                    <span className="font-mono text-[12px] text-home-subtle">{tr(p.type)}</span>
                                    <span className="mt-1 block text-[19px] font-semibold tracking-[-0.02em] text-home-fg group-hover:underline group-hover:underline-offset-4">
                                        {p.title}
                                    </span>
                                    <span className="mt-1.5 block text-[14.5px] leading-snug text-home-muted">
                                        {tr(p.summary)}
                                    </span>
                                </div>
                                <ArrowUpRight
                                    size={18}
                                    aria-hidden="true"
                                    className="mt-1 shrink-0 text-home-subtle transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-home-fg"
                                />
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

/** Сквозная перелинковка для страниц кейсов: 2 профильные статьи блога */
export function ProjectRelatedPosts({ serviceHref, locale: rawLocale }: { serviceHref: string; locale: string }) {
    const locale = normalizeLocale(rawLocale);
    const ui = UI[locale];
    const posts = pickRelatedPosts(serviceHref, 2);

    return (
        <section aria-label={ui.blogTitle} className="mx-auto w-full max-w-[1200px] px-5 pb-20 sm:px-8 sm:pb-24">
            <div className="border-t border-neutral-200 pt-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-[20px] font-semibold tracking-[-0.025em] text-neutral-950 sm:text-[24px]">
                        {ui.blogTitle}
                    </h2>
                    <Link
                        href={BLOG_BASE}
                        className="inline-flex items-center gap-1 text-[14px] font-medium text-neutral-500 transition-colors hover:text-neutral-950"
                    >
                        {ui.allPosts}
                        <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                </div>
                <ul className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                    {posts.map((post) => {
                        const copy = post.locales[locale];
                        return (
                            <li key={post.slug}>
                                <Link
                                    href={`${BLOG_BASE}/${post.slug}`}
                                    className="group flex h-full items-start justify-between gap-4 rounded-2xl bg-neutral-50 p-5 ring-1 ring-neutral-200/70 transition-colors hover:bg-white hover:ring-neutral-300"
                                >
                                    <div className="min-w-0">
                                        <span className="font-mono text-[11.5px] text-neutral-400">
                                            {CATEGORY_LABELS[post.category][locale]} · {readingMinutes(post, locale)} {ui.minRead}
                                        </span>
                                        <span className="mt-1 block text-[17px] font-semibold leading-snug tracking-[-0.02em] text-neutral-950 group-hover:underline group-hover:underline-offset-4">
                                            {copy.title}
                                        </span>
                                        <span className="mt-1 line-clamp-2 block text-[14px] leading-snug text-neutral-500">
                                            {copy.description}
                                        </span>
                                    </div>
                                    <ArrowUpRight
                                        size={18}
                                        aria-hidden="true"
                                        className="mt-1 shrink-0 text-neutral-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neutral-950"
                                    />
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
