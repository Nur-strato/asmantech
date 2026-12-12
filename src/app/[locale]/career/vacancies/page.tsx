import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowDown, ArrowRight, Check, Code2, Cpu, PenTool, type LucideIcon } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getRouteMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { RouteJsonLd } from "@/components/seo/json-ld";
import { ThemedPage } from "@/components/home/themed-page";
import { Reveal } from "@/components/home/reveal";
import { CONTAINER, EASE, FOCUS, PrimaryButton, SHEET } from "@/components/home/ui";
import { TrScope } from "@/i18n/tr-scope";

/* Вакансии (/career/vacancies) — открывается с карточки «Vacancies» на /career.
   Шапка (с быстрыми ссылками на направления) → «Мы набираем»: три направления, у каждого —
   вопрос-крючок, портрет кандидата и своя кнопка отклика → «Как откликнуться».
   Тексты — messages → "Career" (vac*, hiringHeading, dir<Name>Title/Hook/P1…P3, how*, apply). */

type Props = { params: Promise<{ locale: string }> };

type Direction = { id: string; key: "dirDev" | "dirDesign" | "dirElec"; icon: LucideIcon; points: number };

const DIRECTIONS: Direction[] = [
    { id: "developers", key: "dirDev", icon: Code2, points: 3 },
    { id: "designers", key: "dirDesign", icon: PenTool, points: 3 },
    { id: "engineers", key: "dirElec", icon: Cpu, points: 2 },
];

const HOW = ["how1", "how2", "how3"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return getRouteMetadata("career-vacancies", locale);
}

export default async function VacanciesPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations({ locale, namespace: "Career" });

    return (
        <TrScope route="career/vacancies">
            <ThemedPage>
                <RouteJsonLd routeKey="career-vacancies" locale={locale} pageType="WebPage" />
                <Breadcrumbs routeKey="career-vacancies" locale={locale} />
                <main className={`${CONTAINER} pt-28 sm:pt-32`}>
                    <div className={`${SHEET} space-y-16 sm:space-y-20`}>
                        {/* ================= ШАПКА ================= */}
                        <header>
                            <h1 className="text-balance text-[48px] font-semibold leading-[0.92] tracking-[-0.06em] text-home-fg sm:text-[80px] lg:text-[96px]">
                                {t("vacTitle1")} <span className="whitespace-nowrap text-home-subtle">{t("vacTitle2")}</span>
                            </h1>
                            <p className="mt-6 max-w-[48ch] text-pretty text-[18px] leading-relaxed text-home-muted sm:text-[20px]">{t("vacLead")}</p>

                            {/* Быстрый переход к своему направлению */}
                            <nav aria-label={t("hiringHeading")} className="mt-10">
                                <ul className="grid gap-2 sm:grid-cols-3 sm:gap-3">
                                    {DIRECTIONS.map(({ id, key, icon: Icon }) => (
                                        <li key={id}>
                                            <a
                                                href={`#${id}`}
                                                className={`group flex h-full items-center gap-3 rounded-[20px] bg-home-raised/80 p-4 ring-1 ring-home-line/[0.08] transition-[background-color,box-shadow] duration-300 hover:bg-home-sheet hover:ring-home-line/20 ${FOCUS}`}
                                            >
                                                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-home-sheet text-home-fg ring-1 ring-home-line/10">
                                                    <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                                                </span>
                                                <span className="min-w-0 flex-1 text-[15px] font-semibold leading-snug text-home-fg sm:text-[16px]">{t(`${key}Title`)}</span>
                                                <ArrowDown
                                                    size={16}
                                                    strokeWidth={2}
                                                    aria-hidden="true"
                                                    className={`shrink-0 text-home-muted transition-transform duration-300 ${EASE} group-hover:translate-y-0.5`}
                                                />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        </header>

                        {/* ================= МЫ НАБИРАЕМ ================= */}
                        <section aria-labelledby="hiring-title" className="space-y-6 sm:space-y-8">
                            <h2 id="hiring-title" className="text-[32px] font-semibold leading-tight tracking-[-0.045em] text-home-fg sm:text-[44px]">
                                {t("hiringHeading")}
                            </h2>

                            <ul className="space-y-3 sm:space-y-4">
                                {DIRECTIONS.map(({ id, key, icon: Icon, points }) => (
                                    <li key={id} id={id} className="scroll-mt-28">
                                        <Reveal>
                                            <article className="grid gap-8 rounded-[30px] bg-home-raised/80 p-6 ring-1 ring-home-line/[0.08] sm:p-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
                                                {/* Кто */}
                                                <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-6">
                                                    <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-home-fg text-home-sheet">
                                                        <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
                                                    </span>
                                                    <h3 className="min-w-0 hyphens-auto break-words text-[28px] font-semibold leading-[1.02] tracking-[-0.045em] text-home-fg sm:text-[36px] lg:text-[26px] xl:text-[34px]">
                                                        {t(`${key}Title`)}
                                                    </h3>
                                                </div>

                                                {/* Портрет кандидата + отклик */}
                                                <div>
                                                    <p className="text-balance text-[22px] font-semibold leading-tight tracking-[-0.03em] text-home-fg sm:text-[28px]">
                                                        {t(`${key}Hook`)}
                                                    </p>
                                                    <p className="mt-6 text-[13px] font-semibold uppercase tracking-[0.12em] text-home-muted">{t("fitLabel")}</p>
                                                    <ul className="mt-3 space-y-3">
                                                        {Array.from({ length: points }, (_, i) => (
                                                            <li key={i} className="flex gap-3 text-[16px] leading-snug text-home-fg sm:text-[18px]">
                                                                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-home-fg text-home-sheet">
                                                                    <Check size={13} strokeWidth={3} aria-hidden="true" />
                                                                </span>
                                                                {t(`${key}P${i + 1}`)}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                    <Link
                                                        href="/contacts"
                                                        className={`group mt-8 inline-flex h-12 items-center gap-2.5 rounded-full px-5 text-[15px] font-semibold text-home-fg ring-[1.5px] ring-home-fg transition-colors duration-300 hover:bg-home-fg hover:text-home-sheet ${FOCUS}`}
                                                    >
                                                        {t("apply")}
                                                        <ArrowRight
                                                            size={17}
                                                            strokeWidth={2}
                                                            aria-hidden="true"
                                                            className={`transition-transform duration-300 ${EASE} group-hover:translate-x-0.5`}
                                                        />
                                                    </Link>
                                                </div>
                                            </article>
                                        </Reveal>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        {/* ================= КАК ОТКЛИКНУТЬСЯ ================= */}
                        <section aria-labelledby="apply-title" className="space-y-6 sm:space-y-8">
                            <h2 id="apply-title" className="text-[32px] font-semibold leading-tight tracking-[-0.045em] text-home-fg sm:text-[44px]">
                                {t("howTitle")}
                            </h2>
                            <Reveal>
                                <div className="grid gap-8 rounded-[30px] bg-home-raised/80 p-6 ring-1 ring-home-line/[0.08] sm:p-10 xl:grid-cols-[minmax(0,1fr)_auto] xl:items-center xl:gap-12">
                                    <ol className="grid gap-5 md:grid-cols-3 md:gap-6">
                                        {HOW.map((key, i) => (
                                            <li key={key} className="flex items-start gap-3">
                                                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-home-sheet font-mono text-[12px] font-semibold tabular-nums text-home-fg ring-1 ring-home-line/15">
                                                    {i + 1}
                                                </span>
                                                <span className="pt-0.5 text-[16px] font-medium leading-snug text-home-fg sm:text-[17px]">{t(key)}</span>
                                            </li>
                                        ))}
                                    </ol>
                                    <div className="justify-self-start xl:justify-self-end">
                                        <PrimaryButton href="/contacts">{t("apply")}</PrimaryButton>
                                    </div>
                                </div>
                            </Reveal>
                        </section>
                    </div>
                </main>
            </ThemedPage>
        </TrScope>
    );
}
