import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ShieldCheck } from "lucide-react";
import { getRouteMetadata, localizedUrl, normalizeLocale, SITE_URL } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { ItemListJsonLd, RouteJsonLd } from "@/components/seo/json-ld";
import { ThemedPage } from "@/components/home/themed-page";
import { Reveal } from "@/components/home/reveal";
import { CONTAINER, SHEET } from "@/components/home/ui";
import { PostCard } from "@/components/blog/post-card";
import { BLOG_BASE, BLOG_POSTS, BLOG_UI } from "@/data/blog";
import { TrScope } from "@/i18n/tr-scope";

type Props = { params: Promise<{ locale: string }> };

const H1 = { ru: "Блог о сайтах, скорости и AI", en: "A blog on websites, speed and AI", kg: "Сайттар, ылдамдык жана AI жөнүндө блог" } as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    const meta = getRouteMetadata("career-blog", locale);
    return { ...meta, alternates: { ...meta.alternates, types: { "application/rss+xml": `${SITE_URL}/rss.xml` } } };
}

export default async function BlogIndexPage({ params }: Props) {
    const { locale: rawLocale } = await params;
    setRequestLocale(rawLocale);
    const locale = normalizeLocale(rawLocale);
    const ui = BLOG_UI[locale];
    const [featured, ...rest] = BLOG_POSTS;

    return (
        <TrScope route="career/blog">
            <ThemedPage>
                <RouteJsonLd routeKey="career-blog" locale={locale} pageType="CollectionPage" />
                <ItemListJsonLd
                    name={H1[locale]}
                    items={BLOG_POSTS.map((p) => ({ name: p.locales[locale].title, url: localizedUrl(locale, `${BLOG_BASE}/${p.slug}`) }))}
                />
                <Breadcrumbs routeKey="career-blog" locale={locale} />
                <main className={`${CONTAINER} pt-28 sm:pt-32`}>
                    <div className={`${SHEET} space-y-10 sm:space-y-14`}>
                        <header className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
                            <div className="reveal-in">
                                <h1 className="text-balance text-[44px] font-semibold leading-[0.95] tracking-[-0.055em] text-home-fg sm:text-[64px] lg:text-[80px]">
                                    {H1[locale]}
                                </h1>
                                <p className="mt-5 max-w-[56ch] text-pretty text-[17px] leading-relaxed text-home-muted sm:text-[19px]">{ui.lead}</p>
                            </div>
                            <span className="inline-flex items-center gap-2 justify-self-start rounded-full bg-home-raised px-4 py-2 text-[14px] font-semibold text-home-fg ring-1 ring-home-line/10 lg:justify-self-end">
                                <ShieldCheck size={16} strokeWidth={2} aria-hidden="true" className="text-emerald-500" />
                                {ui.honest}
                            </span>
                        </header>

                        {featured && (
                            <div className="reveal-in" style={{ animationDelay: "120ms" }}>
                                <PostCard post={featured} locale={locale} featured />
                            </div>
                        )}

                        <ul className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {rest.map((post, i) => (
                                <li key={post.slug}>
                                    <Reveal delay={i * 80} className="h-full">
                                        <PostCard post={post} locale={locale} />
                                    </Reveal>
                                </li>
                            ))}
                        </ul>
                    </div>
                </main>
            </ThemedPage>
        </TrScope>
    );
}
