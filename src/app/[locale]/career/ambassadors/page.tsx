import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getRouteMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { RouteJsonLd } from "@/components/seo/json-ld";
import { ThemedPage } from "@/components/home/themed-page";
import { Reveal } from "@/components/home/reveal";
import { CONTAINER, DARK_CARD, DarkCardBackdrop, PrimaryButton, SHEET } from "@/components/home/ui";
import { TrScope } from "@/i18n/tr-scope";

/* Амбассадоры (/career/ambassadors) — открывается с карточки «Ambassadors» на /career.
   Три уровня стоят рядом, как тарифы: строки критериев выровнены общей сеткой (subgrid),
   поэтому уровни сравниваются глазами без таблицы. Верхний уровень — тёмная карточка.
   Данные — messages → "Career": ambLevels (название, порог подписчиков, значения), ambCriteria (подписи строк). */

type Props = { params: Promise<{ locale: string }> };

type Level = { name: string; followers: string; values: string[] };

const HOW = ["ambHow1", "ambHow2", "ambHow3"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return getRouteMetadata("career-ambassadors", locale);
}

// Шкала уровня: заполнено столько делений, какой это уровень
function LevelMeter({ value, total, dark }: { value: number; total: number; dark: boolean }) {
    return (
        <span className="flex gap-1" aria-hidden="true">
            {Array.from({ length: total }, (_, i) => (
                <span
                    key={i}
                    className={`h-1.5 w-6 rounded-full ${
                        i < value ? (dark ? "bg-white" : "bg-home-fg") : dark ? "bg-white/15" : "bg-home-line/15"
                    }`}
                />
            ))}
        </span>
    );
}

export default async function AmbassadorsPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations({ locale, namespace: "Career" });
    const levels = t.raw("ambLevels") as Level[];
    const criteria = t.raw("ambCriteria") as string[];

    return (
        <TrScope route="career/ambassadors">
            <ThemedPage>
                <RouteJsonLd routeKey="career-ambassadors" locale={locale} pageType="WebPage" />
                <Breadcrumbs routeKey="career-ambassadors" locale={locale} />
                <main className={`${CONTAINER} pt-28 sm:pt-32`}>
                    <div className={`${SHEET} space-y-16 sm:space-y-20`}>
                        {/* ================= ШАПКА ================= */}
                        <header>
                            <h1 className="text-balance text-[48px] font-semibold leading-[0.92] tracking-[-0.06em] text-home-fg sm:text-[80px] lg:text-[96px]">
                                {t("ambTitle1")} <span className="whitespace-nowrap text-home-subtle">{t("ambTitle2")}</span>
                            </h1>
                            <p className="mt-6 max-w-[48ch] text-pretty text-[18px] leading-relaxed text-home-muted sm:text-[20px]">{t("ambLead")}</p>
                        </header>

                        {/* ================= УРОВНИ ================= */}
                        <section aria-labelledby="levels-title" className="space-y-6 sm:space-y-8">
                            <h2 id="levels-title" className="text-[32px] font-semibold leading-tight tracking-[-0.045em] text-home-fg sm:text-[44px]">
                                {t("ambLevelsTitle")}
                            </h2>

                            <ul className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3 md:grid-rows-[auto_repeat(5,auto)]">
                                {levels.map((level, li) => {
                                    const top = li === levels.length - 1;
                                    return (
                                        <li
                                            key={level.name}
                                            className={`flex flex-col p-6 sm:p-8 md:row-span-6 md:grid md:grid-rows-subgrid md:gap-y-0 ${
                                                top ? DARK_CARD : "rounded-[30px] bg-home-raised/80 ring-1 ring-home-line/[0.08]"
                                            }`}
                                        >
                                            {top && <DarkCardBackdrop />}

                                            {/* Уровень + главный порог */}
                                            <div className="relative pb-6">
                                                <div className="flex items-center justify-between gap-3">
                                                    <h3 className={`text-[22px] font-semibold tracking-[-0.03em] sm:text-[24px] ${top ? "text-white" : "text-home-fg"}`}>
                                                        {level.name}
                                                    </h3>
                                                    <LevelMeter value={li + 1} total={levels.length} dark={top} />
                                                </div>
                                                <p
                                                    className={`mt-8 whitespace-nowrap text-[44px] font-semibold leading-none tracking-[-0.05em] tabular-nums sm:text-[52px] md:text-[34px] lg:text-[44px] xl:text-[52px] ${
                                                        top ? "text-white" : "text-home-fg"
                                                    }`}
                                                >
                                                    {level.followers}
                                                </p>
                                                <p className={`mt-2 text-[15px] ${top ? "text-neutral-400" : "text-home-muted"}`}>{t("ambFollowers")}</p>
                                            </div>

                                            {/* Остальные требования — строки выровнены между карточками */}
                                            {criteria.map((label, ci) => (
                                                <div
                                                    key={label}
                                                    className={`relative flex flex-col gap-0.5 border-t py-3.5 ${top ? "border-white/10" : "border-home-line/10"}`}
                                                >
                                                    <span className={`text-[13px] leading-snug sm:text-[14px] ${top ? "text-neutral-400" : "text-home-muted"}`}>{label}</span>
                                                    <span
                                                        className={`text-[16px] font-semibold leading-snug sm:text-[17px] ${top ? "text-white" : "text-home-fg"}`}
                                                    >
                                                        {level.values[ci]}
                                                    </span>
                                                </div>
                                            ))}
                                        </li>
                                    );
                                })}
                            </ul>
                        </section>

                        {/* ================= КАК СТАТЬ АМБАССАДОРОМ ================= */}
                        <section aria-labelledby="amb-apply-title" className="space-y-6 sm:space-y-8">
                            <h2 id="amb-apply-title" className="text-[32px] font-semibold leading-tight tracking-[-0.045em] text-home-fg sm:text-[44px]">
                                {t("ambHowTitle")}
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
                                        <PrimaryButton href="/contacts">{t("ambassadorsAction")}</PrimaryButton>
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
