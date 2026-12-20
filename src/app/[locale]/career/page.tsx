import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, Briefcase, Handshake, Megaphone, type LucideIcon } from "lucide-react";
import { getRouteMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { RouteJsonLd } from "@/components/seo/json-ld";
import { ThemedPage } from "@/components/home/themed-page";
import { GlowLink } from "@/components/home/glow-link";
import { Reveal } from "@/components/home/reveal";
import { CARD, CONTAINER, DARK_CARD, DarkCardBackdrop, EASE, FOCUS, GhostButton, PanelHead, PrimaryButton, SHEET } from "@/components/home/ui";
import { TrScope } from "@/i18n/tr-scope";
import { PageFaq } from "@/components/faq/page-faq";
import { PAGE_FAQ } from "@/data/faq";
import { BLOG_BASE, BLOG_POSTS, BLOG_UI } from "@/data/blog";
import { PostCard } from "@/components/blog/post-card";
import { normalizeLocale } from "@/lib/seo";
import { TEAM, TEAM_COPY, displayName, formatPhone, hasProfile, initials, profileLabel, profilePath, whatsappUrl } from "@/data/team";
import { Link } from "@/i18n/navigation";
import { TeamJsonLd } from "@/components/seo/json-ld";

type Props = { params: Promise<{ locale: string }> };

// Три направления сотрудничества. id — якорь, key — префикс ключей в messages → "Career".
// Первая карточка выделена тёмной — как первая услуга на главной. Вакансии ведут на /career/vacancies.
const SECTIONS: { id: string; key: "vacancies" | "partners" | "ambassadors"; icon: LucideIcon; href: string }[] = [
    { id: "vacancies", key: "vacancies", icon: Briefcase, href: "/career/vacancies" },
    { id: "partners", key: "partners", icon: Handshake, href: "/contacts" },
    { id: "ambassadors", key: "ambassadors", icon: Megaphone, href: "/career/ambassadors" },
];


export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return getRouteMetadata("career", locale);
}

export default async function CareerPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations({ locale, namespace: "Career" });

    return (
        <TrScope route="career">
            <ThemedPage>
                <RouteJsonLd routeKey="career" locale={locale} pageType="WebPage" />
                <Breadcrumbs routeKey="career" locale={locale} />
                <main className={`${CONTAINER} pt-28 sm:pt-32`}>
                    <div className={`${SHEET} space-y-10 sm:space-y-12`}>
                        <div>
                            <h1 className="text-balance text-[44px] font-semibold leading-[0.95] tracking-[-0.055em] text-home-fg sm:text-[64px] lg:text-[80px]">
                                {t("title")}
                            </h1>
                            <p className="mt-4 max-w-[52ch] text-pretty text-[17px] leading-relaxed text-home-muted sm:text-[19px]">{t("lead")}</p>
                        </div>

                        <ul className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-3">
                            {SECTIONS.map(({ id, key, icon: Icon, href }, i) => {
                                const featured = i === 0;
                                return (
                                    <li key={id} id={id} className="scroll-mt-28">
                                        <Reveal delay={i * 80} className="h-full">
                                            <GlowLink
                                                href={href}
                                                dark={featured}
                                                className={`flex h-full min-h-[260px] flex-col p-6 sm:min-h-[300px] sm:p-8 ${featured ? DARK_CARD : `${CARD} text-home-fg`} ${FOCUS}`}
                                            >
                                                {featured && <DarkCardBackdrop />}
                                                <Icon size={28} strokeWidth={1.6} aria-hidden="true" className={`relative ${featured ? "text-white" : "text-home-fg"}`} />
                                                <span
                                                    className={`relative mt-auto block pt-12 text-[26px] font-semibold leading-[1.05] tracking-[-0.04em] sm:text-[30px] ${
                                                        featured ? "text-white" : ""
                                                    }`}
                                                >
                                                    {t(`${key}Title`)}
                                                </span>
                                                <span className={`relative mt-2 block text-[15px] leading-snug sm:text-[16px] ${featured ? "text-neutral-400" : "text-home-muted"}`}>
                                                    {t(`${key}Text`)}
                                                </span>
                                                {/* Что произойдёт по нажатию — сразу видно, куда ведёт карточка */}
                                                <span
                                                    className={`relative mt-6 flex items-center justify-between gap-3 border-t pt-4 text-[15px] font-semibold sm:text-[16px] ${
                                                        featured ? "border-white/10 text-white" : "border-home-line/10 text-home-fg"
                                                    }`}
                                                >
                                                    {t(`${key}Action`)}
                                                    <ArrowRight
                                                        size={18}
                                                        strokeWidth={2}
                                                        aria-hidden="true"
                                                        className={`transition-transform duration-500 ${EASE} group-hover:translate-x-1`}
                                                    />
                                                </span>
                                            </GlowLink>
                                        </Reveal>
                                    </li>
                                );
                            })}
                        </ul>

                        <Reveal>
                            <div className="flex justify-start">
                                <PrimaryButton href="/contacts">{t("cta")}</PrimaryButton>
                            </div>
                        </Reveal>
                    </div>

                </main>
                <PageFaq items={PAGE_FAQ["career"]} tone="home" />
                {/* Свежие статьи блога — после FAQ */}
                <section aria-label={BLOG_UI[normalizeLocale(locale)].latest} className={`${CONTAINER} mt-6`}>
                    <div className={`${SHEET} space-y-8 sm:space-y-10`}>
                        <PanelHead
                            title={BLOG_UI[normalizeLocale(locale)].latest}
                            desc={BLOG_UI[normalizeLocale(locale)].lead}
                            aside={<GhostButton href={BLOG_BASE}>{BLOG_UI[normalizeLocale(locale)].allPosts}</GhostButton>}
                        />
                        <ul className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3">
                            {BLOG_POSTS.slice(0, 3).map((post, i) => (
                                <li key={post.slug}>
                                    <Reveal delay={i * 80} className="h-full">
                                        <PostCard post={post} locale={normalizeLocale(locale)} headingLevel="h3" />
                                    </Reveal>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* Developers — команда, в самом низу «Карьеры» */}
                <section id="developers" aria-labelledby="developers-title" className={`${CONTAINER} mt-6 scroll-mt-28`}>
                    <TeamJsonLd locale={locale} />
                    <div className={`${SHEET} space-y-8 sm:space-y-10`}>
                        <div>
                            <h2 id="developers-title" className="text-[36px] font-semibold leading-[0.98] tracking-[-0.05em] text-home-fg sm:text-[52px] lg:text-[60px]">
                                {TEAM_COPY[normalizeLocale(locale)].title}
                            </h2>
                            <p className="mt-4 max-w-[52ch] text-pretty text-[17px] leading-relaxed text-home-muted sm:text-[19px]">
                                {TEAM_COPY[normalizeLocale(locale)].lead}
                            </p>
                        </div>
                        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
                            {TEAM.map((m, i) => (
                                <li key={m.slug} id={m.slug} className="scroll-mt-28">
                                    <Reveal delay={(i % 4) * 60} className="h-full">
                                        <article className={`relative flex h-full items-center gap-4 rounded-[26px] bg-home-raised/80 p-5 ring-1 ring-home-line/[0.08] transition-[background-color,box-shadow] duration-300 has-[a[data-profile]:hover]:bg-home-sheet has-[a[data-profile]:hover]:ring-home-line/20 sm:p-6`}>
                                            <span
                                                aria-hidden="true"
                                                className={`grid size-14 shrink-0 place-items-center rounded-full text-[17px] font-semibold tracking-[-0.02em] ${
                                                    m.founder ? "bg-home-fg text-home-sheet" : "text-home-fg ring-1 ring-home-line/20"
                                                }`}
                                            >
                                                {initials(displayName(m, normalizeLocale(locale)))}
                                            </span>
                                            <div className="min-w-0">
                                                <h3 className="text-[17px] font-semibold leading-snug tracking-[-0.02em] text-home-fg sm:text-[18px]">
                                                    {hasProfile(m) ? (
                                                        /* Растянутая ссылка только на заполненные индексируемые профили */
                                                        <Link
                                                            href={profilePath(m)}
                                                            data-profile
                                                            className={`rounded after:absolute after:inset-0 after:rounded-[26px] after:content-[''] ${FOCUS}`}
                                                        >
                                                            {displayName(m, normalizeLocale(locale))}
                                                        </Link>
                                                    ) : (
                                                        displayName(m, normalizeLocale(locale))
                                                    )}
                                                </h3>
                                                <p className="mt-1 text-[15px] leading-snug text-home-muted">{m.role[normalizeLocale(locale)]}</p>
                                                {(m.phone || m.sameAs?.length) && (
                                                    <p className="relative z-10 mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[14px] leading-snug">
                                                        {m.phone && (
                                                            <a href={`tel:${m.phone}`} className={`whitespace-nowrap rounded font-medium text-home-fg underline decoration-home-line/25 underline-offset-4 hover:decoration-home-fg ${FOCUS}`}>
                                                                {formatPhone(m.phone)}
                                                            </a>
                                                        )}
                                                        {m.phone && m.whatsapp && (
                                                            <a
                                                                href={whatsappUrl(m.phone)}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className={`rounded font-medium text-home-fg underline decoration-home-line/25 underline-offset-4 hover:decoration-home-fg ${FOCUS}`}
                                                            >
                                                                WhatsApp
                                                            </a>
                                                        )}
                                                        {m.sameAs?.map((url) => (
                                                            <a
                                                                key={url}
                                                                href={url}
                                                                target="_blank"
                                                                rel="noopener noreferrer me"
                                                                className={`rounded font-medium text-home-fg underline decoration-home-line/25 underline-offset-4 hover:decoration-home-fg ${FOCUS}`}
                                                            >
                                                                {profileLabel(url)}
                                                            </a>
                                                        ))}
                                                    </p>
                                                )}
                                            </div>
                                        </article>
                                    </Reveal>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            </ThemedPage>
        </TrScope>
    );
}
