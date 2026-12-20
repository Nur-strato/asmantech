import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { ALL_LOCALES, buildPageMetadata, normalizeLocale } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { ProfilePageJsonLd } from "@/components/seo/json-ld";
import { ThemedPage } from "@/components/home/themed-page";
import { CONTAINER, FOCUS, SHEET } from "@/components/home/ui";
import {
    PROFILE_UI,
    TEAM,
    displayName,
    formatPhone,
    getMember,
    hasProfile,
    initials,
    profileLabel,
    profilePath,
    text,
    whatsappUrl,
    type TeamMember,
} from "@/data/team";
import { TrScope } from "@/i18n/tr-scope";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return ALL_LOCALES.flatMap((locale) => TEAM.map((m) => ({ locale, slug: m.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale: rawLocale, slug } = await params;
    const m = getMember(slug);
    if (!m) return {};
    const locale = normalizeLocale(rawLocale);
    const name = displayName(m, locale);
    const role = m.role[locale];
    return buildPageMetadata({
        locale,
        path: profilePath(m),
        title: `${name} — ${role}`,
        description: m.bio?.[locale] ?? PROFILE_UI[locale].description(name, role),
        ogType: "profile",
        // Превью ссылки: настоящее фото, а без него — общая картинка бренда.
        // Карточку с текстом не генерируем: Google показывает её рядом с именем как будто это фото человека
        ...(m.photo ? { image: m.photo, imageWidth: 800, imageHeight: 800, imageAlt: name } : {}),
        // Пока в профиле только имя и роль — страница слишком пустая для поиска
        noIndex: !hasProfile(m),
    });
}

/** Второе написание имени под заголовком: латиница на ru/kg, кириллица на en — человека находят по обоим */
function otherSpelling(m: TeamMember, locale: Locale) {
    const other = locale === "en" ? displayName(m, "kg") : m.name;
    return other === displayName(m, locale) ? null : other;
}

const LINK = `inline-flex h-11 items-center gap-1.5 rounded-full px-5 text-[15px] font-semibold text-home-fg ring-1 ring-home-line/15 transition-colors hover:bg-home-raised hover:ring-home-line/30 ${FOCUS}`;

/** Строка раздела: подпись слева, содержимое справа; на телефоне — друг под другом */
function Row({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section className="grid gap-5 border-t border-home-line/10 pt-8 sm:pt-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12">
            <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-home-muted">{title}</h2>
            <div className="min-w-0">{children}</div>
        </section>
    );
}

function Meta({ children }: { children: React.ReactNode }) {
    return <p className="mt-1 text-[15px] leading-snug text-home-muted">{children}</p>;
}

function Title({ href, children }: { href?: string; children: React.ReactNode }) {
    const cls = "text-[17px] font-semibold leading-snug tracking-[-0.02em] text-home-fg";
    if (!href) return <p className={cls}>{children}</p>;
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={`${cls} group rounded hover:underline hover:underline-offset-4 ${FOCUS}`}>
            {children}
            {/* Стрелка в строке текста: при переносе остаётся рядом с последним словом */}
            <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" className="ml-1 inline align-[-1px] text-home-subtle transition-colors group-hover:text-home-fg" />
        </a>
    );
}

export default async function TeamMemberPage({ params }: Props) {
    const { locale: rawLocale, slug } = await params;
    setRequestLocale(rawLocale);
    const m = getMember(slug);
    if (!m) notFound();
    const locale = normalizeLocale(rawLocale);
    const ui = PROFILE_UI[locale];
    const name = displayName(m, locale);
    const alt = otherSpelling(m, locale);
    const others = TEAM.filter((t) => t.slug !== m.slug);

    return (
        <TrScope route="career/team/[slug]">
            <ThemedPage>
                <ProfilePageJsonLd member={m} locale={locale} />
                <Breadcrumbs routeKey="career" locale={locale} currentLabel={name} />

                <main className={`${CONTAINER} pt-28 sm:pt-32`}>
                    <article className={SHEET}>
                        <div className="mx-auto max-w-[980px]">
                            {/* Шапка: фото, имя, роль, контакты */}
                            <header className="reveal-in flex flex-col gap-8 sm:flex-row sm:items-center sm:gap-10">
                                {m.photo ? (
                                    <Image
                                        src={m.photo}
                                        alt={name}
                                        width={160}
                                        height={160}
                                        priority
                                        className="size-28 shrink-0 rounded-full object-cover ring-1 ring-home-line/10 sm:size-40"
                                    />
                                ) : (
                                    <span
                                        aria-hidden="true"
                                        className={`grid size-28 shrink-0 place-items-center rounded-full text-[38px] font-semibold tracking-[-0.04em] sm:size-40 sm:text-[52px] ${
                                            m.founder ? "bg-home-fg text-home-sheet" : "text-home-fg ring-1 ring-home-line/20"
                                        }`}
                                    >
                                        {initials(name)}
                                    </span>
                                )}
                                <div className="min-w-0">
                                    <p className="text-[16px] font-medium text-home-muted sm:text-[17px]">
                                        {m.role[locale]} · Asman Tech
                                    </p>
                                    <h1 className="mt-2 text-balance text-[38px] font-semibold leading-[1.0] tracking-[-0.05em] text-home-fg sm:text-[54px] lg:text-[64px]">
                                        {name}
                                    </h1>
                                    {alt && <p className="mt-3 text-[15px] text-home-subtle">{alt}</p>}
                                </div>
                            </header>

                            {m.bio && <p className="mt-10 max-w-[60ch] text-pretty text-[19px] leading-relaxed text-home-fg/85 sm:mt-12 sm:text-[21px]">{m.bio[locale]}</p>}

                            {(m.phone || m.sameAs?.length) && (
                                <div className="mt-8 flex flex-wrap gap-2">
                                    {m.phone && (
                                        <a href={`tel:${m.phone}`} className={LINK}>
                                            {formatPhone(m.phone)}
                                        </a>
                                    )}
                                    {m.phone && m.whatsapp && (
                                        <a href={whatsappUrl(m.phone)} target="_blank" rel="noopener noreferrer" className={LINK}>
                                            WhatsApp
                                            <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
                                        </a>
                                    )}
                                    {m.sameAs?.map((url) => (
                                        <a key={url} href={url} target="_blank" rel="noopener noreferrer me" className={LINK}>
                                            {profileLabel(url)}
                                            <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
                                        </a>
                                    ))}
                                </div>
                            )}

                            {/* Разделы — только заполненные */}
                            <div className="mt-14 space-y-10 sm:mt-16 sm:space-y-12">
                                {m.education?.length ? (
                                    <Row title={ui.education}>
                                        <ul className="space-y-6">
                                            {m.education.map((e, i) => {
                                                const school = text(e.school, locale);
                                                return (
                                                    <li key={i} className="flex items-center gap-4">
                                                        {e.logo ? (
                                                            <Image
                                                                src={e.logo}
                                                                alt={school}
                                                                width={56}
                                                                height={56}
                                                                className="size-14 shrink-0 rounded-2xl bg-white object-contain p-1.5 ring-1 ring-home-line/10"
                                                            />
                                                        ) : (
                                                            <span aria-hidden="true" className="grid size-14 shrink-0 place-items-center rounded-2xl bg-home-raised text-[20px] font-semibold text-home-fg ring-1 ring-home-line/10">
                                                                {school[0]}
                                                            </span>
                                                        )}
                                                        <div className="min-w-0">
                                                            <Title href={e.url}>{school}</Title>
                                                            {(e.program || e.years) && <Meta>{[e.program && text(e.program, locale), e.years].filter(Boolean).join(" · ")}</Meta>}
                                                        </div>
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                    </Row>
                                ) : null}

                                {m.courses?.length ? (
                                    <Row title={ui.courses}>
                                        <ul className="space-y-5">
                                            {m.courses.map((c, i) => (
                                                <li key={i}>
                                                    <Title href={c.url}>{text(c.title, locale)}</Title>
                                                    {(c.provider || c.year) && <Meta>{[c.provider, c.year].filter(Boolean).join(" · ")}</Meta>}
                                                </li>
                                            ))}
                                        </ul>
                                    </Row>
                                ) : null}

                                {m.achievements?.length ? (
                                    <Row title={ui.achievements}>
                                        <ul className="space-y-5">
                                            {m.achievements.map((a, i) => (
                                                <li key={i} className="grid grid-cols-[52px_minmax(0,1fr)] gap-4">
                                                    <span className="pt-[3px] font-mono text-[13px] tabular-nums text-home-subtle">{a.year}</span>
                                                    <div className="min-w-0">
                                                        <Title href={a.url}>{text(a.title, locale)}</Title>
                                                        {a.note && <Meta>{text(a.note, locale)}</Meta>}
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    </Row>
                                ) : null}

                                {m.skills?.length ? (
                                    <Row title={ui.skills}>
                                        <ul className="flex flex-wrap gap-2">
                                            {m.skills.map((s) => (
                                                <li key={s} className="rounded-full px-3.5 py-1.5 text-[14px] font-medium text-home-fg ring-1 ring-home-line/15">
                                                    {s}
                                                </li>
                                            ))}
                                        </ul>
                                    </Row>
                                ) : null}

                                {!m.education?.length && !m.courses?.length && !m.achievements?.length && !m.skills?.length && (
                                    <p className="border-t border-home-line/10 pt-8 text-[15px] text-home-subtle">{ui.soon}</p>
                                )}
                            </div>
                        </div>
                    </article>

                    {/* Остальная команда */}
                    <nav aria-labelledby="team-title" className={`${SHEET} mt-6`}>
                        <div className="mx-auto max-w-[980px]">
                            <h2 id="team-title" className="text-[15px] font-semibold text-home-muted">
                                {ui.team}
                            </h2>
                            <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                                {others.map((t) => (
                                    <li key={t.slug}>
                                        {hasProfile(t) ? (
                                            <Link href={profilePath(t)} className={`group block border-b border-home-line/10 py-3.5 pr-2 lg:mr-6 ${FOCUS}`}>
                                                <span className="block truncate text-[16px] font-semibold tracking-[-0.01em] text-home-fg group-hover:underline group-hover:underline-offset-4">
                                                    {displayName(t, locale)}
                                                </span>
                                                <span className="mt-0.5 block truncate text-[14px] text-home-subtle">{t.role[locale]}</span>
                                            </Link>
                                        ) : (
                                            <div className="block border-b border-home-line/10 py-3.5 pr-2 lg:mr-6">
                                                <span className="block truncate text-[16px] font-semibold tracking-[-0.01em] text-home-fg">
                                                    {displayName(t, locale)}
                                                </span>
                                                <span className="mt-0.5 block truncate text-[14px] text-home-subtle">{t.role[locale]}</span>
                                            </div>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </nav>
                </main>
            </ThemedPage>
        </TrScope>
    );
}
