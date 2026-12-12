import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/routing";
import { BLOG_BASE, BLOG_UI, CATEGORY_LABELS, formatDate, readingMinutes, type BlogPost } from "@/data/blog";
import { GlowLink } from "@/components/home/glow-link";
import { CARD, DARK_CARD, DarkCardBackdrop, EASE, FOCUS } from "@/components/home/ui";

/** Карточка статьи. featured — большая тёмная (последняя статья на странице блога). */
export function PostCard({ post, locale, featured = false, headingLevel = "h2" }: { post: BlogPost; locale: Locale; featured?: boolean; headingLevel?: "h2" | "h3" }) {
    const copy = post.locales[locale];
    const ui = BLOG_UI[locale];
    const Heading = headingLevel;
    const meta = `${formatDate(post.date, locale)} · ${readingMinutes(post, locale)} ${ui.minRead}`;

    return (
        <GlowLink
            href={`${BLOG_BASE}/${post.slug}`}
            dark={featured}
            className={`flex h-full flex-col ${featured ? `${DARK_CARD} p-7 sm:p-10 lg:p-12` : `${CARD} p-6 text-home-fg sm:p-8`} ${FOCUS}`}
        >
            {featured && <DarkCardBackdrop at="90% 10%" />}
            <div className="relative flex items-center justify-between gap-4">
                <span
                    className={`inline-flex rounded-full px-3 py-1 text-[13px] font-semibold ${
                        featured ? "bg-white/10 text-white ring-1 ring-white/15" : "bg-home-sheet text-home-fg ring-1 ring-home-line/10"
                    }`}
                >
                    {CATEGORY_LABELS[post.category][locale]}
                </span>
                <span
                    aria-hidden="true"
                    className={`grid size-9 shrink-0 place-items-center rounded-full transition-transform duration-500 ${EASE} group-hover:rotate-45 ${
                        featured ? "bg-white text-neutral-950" : "ring-1 ring-home-line/20"
                    }`}
                >
                    <ArrowUpRight size={16} strokeWidth={2.2} />
                </span>
            </div>
            <Heading
                className={`relative mt-auto pt-10 text-balance font-semibold tracking-[-0.04em] ${
                    featured ? "text-[32px] leading-[1.02] text-white sm:text-[46px] lg:text-[54px]" : "text-[23px] leading-[1.12] sm:text-[26px]"
                }`}
            >
                {copy.title}
            </Heading>
            <p className={`relative mt-3 line-clamp-3 text-pretty leading-relaxed ${featured ? "max-w-[60ch] text-[16px] text-neutral-400 sm:text-[18px]" : "text-[15px] text-home-muted"}`}>
                {copy.description}
            </p>
            <p className={`relative mt-6 font-mono text-[12.5px] tabular-nums ${featured ? "text-neutral-500" : "text-home-subtle"}`}>{meta}</p>
        </GlowLink>
    );
}
