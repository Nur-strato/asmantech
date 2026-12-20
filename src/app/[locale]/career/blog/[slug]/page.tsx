import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ALL_LOCALES, buildPageMetadata, localizedUrl, normalizeLocale, SITE_URL } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { BlogPostingJsonLd } from "@/components/seo/json-ld";
import { BlogRelatedCases } from "@/components/seo/service-related";
import { ThemedPage } from "@/components/home/themed-page";
import { CONTAINER, DARK_CARD, DarkCardBackdrop, GhostButton, PrimaryButton, SHEET } from "@/components/home/ui";
import { ArticleBody } from "@/components/blog/article-body";
import { ReadingProgress, ShareButtons, TableOfContents } from "@/components/blog/article-chrome";
import { PostCard } from "@/components/blog/post-card";
import { RichText } from "@/components/blog/rich-text";
import { BLOG_BASE, BLOG_POSTS, BLOG_UI, CATEGORY_LABELS, formatDate, getPost, postWordCount, readingMinutes } from "@/data/blog";
import { TrScope } from "@/i18n/tr-scope";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return ALL_LOCALES.flatMap((locale) => BLOG_POSTS.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale: rawLocale, slug } = await params;
    const post = getPost(slug);
    if (!post) return {};
    const locale = normalizeLocale(rawLocale);
    const copy = post.locales[locale];
    const meta = buildPageMetadata({
        locale,
        path: `${BLOG_BASE}/${post.slug}`,
        title: copy.title,
        description: copy.description,
        ogType: "article",
        // Заголовок статьи без « | Asman Tech»: так он целиком влезает в выдачу Google
        absoluteTitle: true,
        image: `/og/blog-${post.slug}.${locale}.png`,
        imageAlt: copy.title,
    });
    return {
        ...meta,
        openGraph: { ...meta.openGraph, type: "article", publishedTime: post.date, modifiedTime: post.updated ?? post.date },
        ...(locale === "ru" ? { alternates: { ...meta.alternates, types: { "application/rss+xml": `${SITE_URL}/rss.xml` } } } : {}),
    };
}

export default async function BlogPostPage({ params }: Props) {
    const { locale: rawLocale, slug } = await params;
    setRequestLocale(rawLocale);
    const post = getPost(slug);
    if (!post) notFound();
    const locale = normalizeLocale(rawLocale);
    const copy = post.locales[locale];
    const ui = BLOG_UI[locale];
    const minutes = readingMinutes(post, locale);
    const toc = copy.blocks.flatMap((b) => (b.type === "h2" ? [{ id: b.id, text: b.text }] : []));
    const url = localizedUrl(locale, `${BLOG_BASE}/${post.slug}`);
    const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);
    const words = postWordCount(post, locale);

    return (
        <TrScope route="career/blog/[slug]">
            <ThemedPage>
                <ReadingProgress targetId="article" />
                <BlogPostingJsonLd
                    locale={locale}
                    path={`${BLOG_BASE}/${post.slug}`}
                    title={copy.title}
                    description={copy.description}
                    image={`/og/blog-${post.slug}.${locale}.png`}
                    datePublished={post.date}
                    dateModified={post.updated ?? post.date}
                    wordCount={words}
                />
                <Breadcrumbs routeKey="career-blog" locale={locale} currentLabel={copy.title} />

                <main className={`${CONTAINER} pt-28 sm:pt-32`}>
                    <article id="article" className={SHEET}>
                        {/* Шапка статьи */}
                        <header className="reveal-in mx-auto max-w-[920px]">
                            <span className="inline-flex rounded-full bg-home-raised px-3 py-1 text-[13px] font-semibold text-home-fg ring-1 ring-home-line/10">
                                {CATEGORY_LABELS[post.category][locale]}
                            </span>
                            <h1 className="mt-6 text-balance text-[38px] font-semibold leading-[1.0] tracking-[-0.05em] text-home-fg sm:text-[56px] lg:text-[68px]">
                                {copy.title}
                            </h1>
                            <p className="mt-6 max-w-[62ch] text-pretty text-[18px] leading-relaxed text-home-muted sm:text-[20px]">{copy.description}</p>
                            <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[13px] tabular-nums text-home-subtle">
                                <span>{ui.by}</span>
                                <span aria-hidden="true">·</span>
                                <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
                                <span aria-hidden="true">·</span>
                                <span>
                                    {minutes} {ui.minRead}
                                </span>
                            </p>
                        </header>

                        {/* Коротко — для тех, кто не будет читать дальше */}
                        <section aria-label={ui.tldr} className="mx-auto mt-10 max-w-[920px] rounded-[22px] bg-home-raised p-6 ring-1 ring-home-line/10 sm:mt-12 sm:p-8">
                            <p className="text-[15px] font-semibold text-home-fg">{ui.tldr}</p>
                            <ul className="mt-4 space-y-3">
                                {copy.tldr.map((line, i) => (
                                    <li key={i} className="flex gap-4 text-[16.5px] leading-relaxed text-home-fg/80 sm:text-[17.5px]">
                                        <span aria-hidden="true" className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-home-fg" />
                                        <span>
                                            <RichText text={line} />
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        {/* Текст + боковая колонка */}
                        <div className="mx-auto mt-12 grid max-w-[1180px] gap-12 sm:mt-16 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-16">
                            <div className="min-w-0 max-w-[720px]">
                                <ArticleBody blocks={copy.blocks} />
                            </div>
                            <aside className="order-first lg:order-none">
                                <div className="space-y-10 lg:sticky lg:top-28">
                                    {toc.length > 0 && (
                                        <div className="hidden lg:block">
                                            <TableOfContents items={toc} title={ui.toc} />
                                        </div>
                                    )}
                                    <div className="hidden lg:block">
                                        <ShareButtons url={url} title={copy.title} labels={ui} />
                                    </div>
                                </div>
                            </aside>
                        </div>

                        {/* Призыв к действию */}
                        <section className={`home-dark-scope mx-auto mt-16 max-w-[1180px] p-7 sm:mt-20 sm:p-12 ${DARK_CARD}`}>
                            <DarkCardBackdrop at="10% 100%" />
                            <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
                                <div>
                                    <p className="max-w-[30ch] text-balance text-[30px] font-semibold leading-[1.05] tracking-[-0.045em] text-white sm:text-[42px]">
                                        {copy.cta}
                                    </p>
                                </div>
                                <div className="flex flex-wrap gap-3">
                                    <PrimaryButton href="/contacts">{ui.ctaButton}</PrimaryButton>
                                    <GhostButton href={post.service.href}>{post.service.label[locale]}</GhostButton>
                                </div>
                            </div>
                        </section>

                        <div className="mx-auto mt-10 max-w-[1180px] lg:hidden">
                            <ShareButtons url={url} title={copy.title} labels={ui} />
                        </div>
                    </article>

                    {/* Релевантные кейсы */}
                    <BlogRelatedCases serviceHref={post.service.href} locale={locale} />

                    {/* Читайте также */}
                    <section aria-labelledby="related-title" className="mt-6">
                        <div className={SHEET}>
                            <div className="flex flex-wrap items-end justify-between gap-4">
                                <h2 id="related-title" className="text-[32px] font-semibold leading-none tracking-[-0.045em] text-home-fg sm:text-[44px]">
                                    {ui.related}
                                </h2>
                                <GhostButton href={BLOG_BASE}>{ui.allPosts}</GhostButton>
                            </div>
                            <ul className="mt-8 grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3">
                                {related.map((p) => (
                                    <li key={p.slug}>
                                        <PostCard post={p} locale={locale} headingLevel="h3" />
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>
                </main>
            </ThemedPage>
        </TrScope>
    );
}
