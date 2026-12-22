"use client";

import React from "react";
import { KeyRound, RefreshCw, PenLine, LineChart, Users, FileBarChart, ArrowUp, Target, FileText, TrendingUp } from "lucide-react";
import { useTr } from "@/i18n/tr";
import {
    EASE,
    DOT_PATTERN,
    gridLines,
    useInView,
    Reveal,
    SectionHeader,
    BrowserFrame,
    ServiceHero,
    ProblemsList,
    ProcessSteps,
    RoadmapBlock,
    Faq,
    LeadForm,
    type ProblemItem,
    type Step,
    type RoadmapPhase,
    type FaqItem,
} from "./shared";

/* ============================================================
   НАСТРОЙКИ УСЛУГИ
   ============================================================ */
const SERVICE = {
    id: "seo-promotion",
    num: "03",
    title: "SEO-продвижение",
    description: "Ежемесячная работа над позициями сайта, органическим трафиком и улучшением поисковой видимости.",
    price: "19 000 сом/мес.",
    format: "Ежемесячно",
};

/* ============================================================
   КОНТЕНТ
   ============================================================ */
const INCLUDES: { icon: React.ElementType; title: string; text: string }[] = [
    { icon: KeyRound, title: "Подбор ключевых запросов", text: "Собираем запросы, по которым ваши клиенты ищут товары и услуги." },
    { icon: RefreshCw, title: "Регулярная оптимизация страниц", text: "Каждый месяц улучшаем страницы под выбранные запросы." },
    { icon: PenLine, title: "Работа с контентом", text: "Улучшаем и дополняем тексты, чтобы они отвечали на вопросы клиентов." },
    { icon: LineChart, title: "Мониторинг позиций", text: "Отслеживаем, как меняются позиции сайта по ключевым запросам." },
    { icon: Users, title: "Анализ конкурентов", text: "Следим за конкурентами и находим, где их можно обойти." },
    { icon: FileBarChart, title: "Ежемесячный отчёт", text: "Что сделано за месяц и какие результаты получены." },
];

const PROBLEMS: ProblemItem[] = [
    { problem: "Сайт настроен, но трафик не растёт", solution: "Каждый месяц работаем над позициями и органическим трафиком." },
    { problem: "Нет времени заниматься SEO самому", solution: "Берём продвижение на себя и каждый месяц отчитываемся о результатах." },
    { problem: "Непонятно, по каким запросам продвигаться", solution: "Подбираем ключевые запросы, по которым ищут именно ваши клиенты." },
    { problem: "Конкуренты обходят в поиске", solution: "Анализируем конкурентов и усиливаем страницы там, где они сильнее." },
    { problem: "Непонятно, работает ли SEO", solution: "Мониторим позиции и присылаем ежемесячный отчёт с результатами." },
];

const STEPS: Step[] = [
    { title: "Старт и анализ", text: "Изучаем сайт, нишу и конкурентов." },
    { title: "Подбор запросов", text: "Собираем ключевые запросы и распределяем их по страницам." },
    { title: "План на месяц", text: "Согласовываем приоритетные задачи." },
    { title: "Оптимизация и контент", text: "Улучшаем страницы и тексты под выбранные запросы." },
    { title: "Мониторинг", text: "Отслеживаем позиции и трафик." },
    { title: "Отчёт и новый план", text: "Показываем результаты и планируем следующий месяц." },
];

const DELIVERABLES: { icon: React.ElementType; title: string; text: string }[] = [
    { icon: TrendingUp, title: "Регулярная работа над позициями", text: "Каждый месяц — новые улучшения, а не разовая настройка." },
    { icon: Target, title: "Семантика сайта", text: "Ключевые запросы, распределённые по страницам." },
    { icon: PenLine, title: "Улучшенные страницы и тексты", text: "Контент, который отвечает на вопросы клиентов." },
    { icon: FileText, title: "Ежемесячный отчёт", text: "Что сделано, позиции, трафик и план на следующий месяц." },
];

const ROADMAP: RoadmapPhase[] = [
    { period: "Первые недели", title: "Старт", items: ["Анализ сайта и конкурентов", "Подбор ключевых запросов", "Первые оптимизации"] },
    { period: "Через несколько недель", title: "Первые изменения", items: ["Регулярная оптимизация страниц", "Работа с контентом", "Мониторинг позиций"] },
    { period: "Через несколько месяцев", title: "Заметные результаты", items: ["Рост видимости в поиске", "Органический трафик", "Новые точки роста"] },
];

const FAQ: FaqItem[] = [
    {
        q: "Когда будут первые результаты?",
        a: "SEO — долгосрочная работа. Первые изменения могут появиться через несколько недель, а заметные результаты продвижения обычно требуют нескольких месяцев.",
    },
    {
        q: "Гарантируете ли вы первое место в Google?",
        a: "Конкретное место в поиске честно гарантировать не может никто — его определяет Google и конкуренция в нише. Мы гарантируем регулярную работу и прозрачную ежемесячную отчётность.",
    },
    {
        q: "Нужна ли перед продвижением SEO-оптимизация?",
        a: "Если сайт технически не настроен, начинаем с полной SEO-оптимизации — без неё продвижение идёт медленнее. Это определим на старте.",
    },
    {
        q: "Что входит в ежемесячный отчёт?",
        a: "Выполненные работы, изменения позиций и трафика, а также план на следующий месяц.",
    },
    {
        q: "Чем отличается SEO-продвижение MAX?",
        a: "MAX — расширенная версия: углублённая работа с семантикой, создание SEO-контента, внешняя оптимизация и работа со ссылками.",
    },
    {
        q: "Есть ли гарантия на работу?",
        a: "Да. Гарантия качества или 100% возврат средств.",
    },
];

/* ============================================================
   ВИЗУАЛ HERO: рост трафика и позиций
   ============================================================ */
const TRAFFIC_PATH = "M0 92 C 25 90, 45 86, 70 80 S 110 70, 135 60 S 175 42, 200 34 S 245 16, 280 8";
const KEYWORDS = [
    { w: "w-[72%]", pos: 3, up: 9 },
    { w: "w-[58%]", pos: 5, up: 12 },
    { w: "w-[66%]", pos: 8, up: 4 },
    { w: "w-[50%]", pos: 11, up: 7 },
];

function GrowthHeroVisual() {
    const tr = useTr();
    const [ref, active] = useInView<HTMLDivElement>(0.3);

    return (
        <div ref={ref}>
            <BrowserFrame dark>
                <div className="space-y-4 p-4 sm:p-5">
                    <div className="flex items-center justify-between">
                        <span className="text-[14px] font-bold tracking-tight">{tr("Органический трафик")}</span>
                        <span className="rounded-full bg-sky-400/15 px-2.5 py-1 text-[10px] font-semibold text-sky-300">{tr("Каждый месяц")}</span>
                    </div>

                    <div className="relative h-[110px] overflow-hidden rounded-lg bg-white/[0.04] ring-1 ring-white/10">
                        <div className="absolute inset-0 grid grid-rows-4" aria-hidden="true">
                            {[0, 1, 2, 3].map((r) => (
                                <span key={r} className="border-b border-white/[0.05]" />
                            ))}
                        </div>
                        <svg viewBox="0 0 280 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
                            <defs>
                                <linearGradient id="seo-promo-fill" x1="0" x2="0" y1="0" y2="1">
                                    <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.35" />
                                    <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                                </linearGradient>
                            </defs>
                            <path
                                d={`${TRAFFIC_PATH} L280 100 L0 100 Z`}
                                fill="url(#seo-promo-fill)"
                                className={`transition-opacity duration-1000 ${active ? "opacity-100" : "opacity-0"}`}
                                style={{ transitionDelay: active ? "700ms" : "0ms" }}
                            />
                            <path
                                d={TRAFFIC_PATH}
                                fill="none"
                                stroke="#38BDF8"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                vectorEffect="non-scaling-stroke"
                                pathLength={100}
                                strokeDasharray="100"
                                strokeDashoffset={active ? 0 : 100}
                                className={`transition-[stroke-dashoffset] duration-[1800ms] ${EASE} motion-reduce:transition-none`}
                            />
                        </svg>
                    </div>

                    <div>
                        <div className="mb-2 flex justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-neutral-500">
                            <span>{tr("Запрос")}</span>
                            <span>{tr("Позиция")}</span>
                        </div>
                        <ul className="space-y-1.5">
                            {KEYWORDS.map((k, i) => (
                                <li
                                    key={i}
                                    className={`flex items-center gap-3 rounded-lg bg-white/[0.04] px-3 py-2 ring-1 ring-white/10 transition-all duration-500 ${EASE} ${
                                        active ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                                    }`}
                                    style={{ transitionDelay: active ? `${900 + i * 120}ms` : "0ms" }}
                                >
                                    <span className="flex-1">
                                        <span className={`block h-1.5 rounded-full bg-white/20 ${k.w}`} />
                                    </span>
                                    <span className="w-8 text-right text-[12px] font-bold tabular-nums">#{k.pos}</span>
                                    <span className="inline-flex w-9 items-center justify-end gap-0.5 text-[11px] font-semibold tabular-nums text-emerald-400">
                                        <ArrowUp size={10} strokeWidth={3} aria-hidden="true" />
                                        {k.up}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </BrowserFrame>
        </div>
    );
}

/* ============================================================
   01 — ЧТО ВХОДИТ: 6 карточек 3 × 2, отчёт — тёмная
   ============================================================ */
function IncludesGrid() {
    const tr = useTr();
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {INCLUDES.map(({ icon: Icon, title, text }, i) => {
                const last = i === INCLUDES.length - 1;
                return (
                    <Reveal key={title} delay={(i % 3) * 90} className="h-full">
                        <article
                            className={`group relative flex h-full min-h-[250px] flex-col justify-between overflow-hidden rounded-[28px] border p-7 transition-all duration-500 ${EASE} hover:-translate-y-1 motion-reduce:hover:translate-y-0 sm:min-h-[280px] sm:p-8 ${
                                last
                                    ? "border-neutral-900 bg-neutral-950 text-white"
                                    : "border-neutral-200/80 bg-neutral-50/70 hover:border-neutral-300 hover:bg-white hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.2)]"
                            }`}
                        >
                            {last ? (
                                <div aria-hidden className="absolute inset-0" style={gridLines("top right")} />
                            ) : (
                                <div aria-hidden className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={DOT_PATTERN} />
                            )}

                            <div className="relative flex items-start justify-between gap-4">
                                <span
                                    className={`flex h-14 w-14 items-center justify-center rounded-[18px] transition-colors duration-500 ${
                                        last
                                            ? "bg-sky-400 text-neutral-950"
                                            : "bg-white text-neutral-700 ring-1 ring-neutral-200/80 group-hover:bg-neutral-950 group-hover:text-white group-hover:ring-neutral-950"
                                    }`}
                                >
                                    <Icon size={24} strokeWidth={1.7} />
                                </span>
                                <span className={`font-mono text-[12px] font-semibold tabular-nums ${last ? "text-neutral-500" : "text-neutral-400"}`}>
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                            </div>

                            <div className="relative mt-10 space-y-2.5">
                                <h3 className={`text-[23px] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[27px] ${last ? "text-white" : "text-neutral-950"}`}>
                                    {tr(title)}
                                </h3>
                                <p className={`max-w-[44ch] text-[15px] leading-relaxed sm:text-[17px] ${last ? "text-neutral-400" : "text-neutral-500"}`}>{tr(text)}</p>
                            </div>
                        </article>
                    </Reveal>
                );
            })}
        </div>
    );
}

/* ============================================================
   04 — ЧТО ПОЛУЧАЕТ КЛИЕНТ: ежемесячный отчёт + итоги
   ============================================================ */
function MonthlyReport() {
    const tr = useTr();
    const [ref, active] = useInView<HTMLDivElement>(0.35);
    const BARS = [38, 44, 41, 52, 58, 66];

    return (
        <div ref={ref} className="w-full overflow-hidden rounded-[20px] bg-white p-5 text-neutral-900 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
            <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[14px] font-bold tracking-tight">
                    <FileText size={16} className="text-sky-500" aria-hidden="true" />
                    {tr("Отчёт за месяц")}
                </span>
                <span className="rounded bg-neutral-950 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">PDF</span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
                {[
                    { label: "Позиции", hint: "по запросам" },
                    { label: "Трафик", hint: "из поиска" },
                    { label: "Задачи", hint: "выполнено" },
                ].map((k, i) => (
                    <div key={k.label} className="rounded-xl bg-neutral-50 p-2.5 ring-1 ring-neutral-100">
                        <div className="text-[11px] font-semibold text-neutral-800">{tr(k.label)}</div>
                        <div className="text-[9.5px] text-neutral-400">{tr(k.hint)}</div>
                        <div
                            className={`mt-1.5 inline-flex items-center gap-0.5 text-[11px] font-bold text-emerald-600 transition-opacity duration-500 ${active ? "opacity-100" : "opacity-0"}`}
                            style={{ transitionDelay: active ? `${300 + i * 150}ms` : "0ms" }}
                        >
                            <ArrowUp size={10} strokeWidth={3} aria-hidden="true" />
                            {tr("рост")}
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-4 flex h-[70px] items-end gap-1.5 rounded-xl bg-neutral-50 p-2.5 ring-1 ring-neutral-100" aria-hidden="true">
                {BARS.map((h, i) => (
                    <span
                        key={i}
                        className={`flex-1 origin-bottom rounded-[3px] transition-transform duration-700 ${EASE} motion-reduce:transition-none ${
                            i === BARS.length - 1 ? "bg-sky-500" : "bg-sky-500/25"
                        }`}
                        style={{
                            height: `${h}%`,
                            transform: active ? "scaleY(1)" : "scaleY(0)",
                            transitionDelay: active ? `${200 + i * 90}ms` : "0ms",
                        }}
                    />
                ))}
            </div>

            <div className="mt-4 space-y-1.5 border-t border-neutral-100 pt-3">
                <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-neutral-400">{tr("План на следующий месяц")}</div>
                <div className="h-1.5 w-full rounded-full bg-neutral-100" />
                <div className="h-1.5 w-3/4 rounded-full bg-neutral-100" />
            </div>
        </div>
    );
}

function Deliverables() {
    const tr = useTr();
    return (
        <div className="relative overflow-hidden rounded-[28px] bg-neutral-950 p-2 text-white">
            <div className="grid gap-2 lg:grid-cols-12">
                <div className="relative flex items-center justify-center overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.03] px-5 py-10 sm:px-10 lg:col-span-5">
                    <div aria-hidden className="absolute inset-0" style={gridLines("center")} />
                    <div aria-hidden className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/25 blur-[100px]" />
                    <div className="relative w-full max-w-[380px]">
                        <MonthlyReport />
                    </div>
                </div>

                <ul className="grid content-center gap-px overflow-hidden rounded-[22px] sm:grid-cols-2 lg:col-span-7">
                    {DELIVERABLES.map(({ icon: Icon, title, text }, i) => (
                        <li key={title} className="flex flex-col justify-between gap-8 bg-white/[0.03] p-6 transition-colors duration-500 hover:bg-white/[0.06] sm:p-8">
                            <div className="flex items-center justify-between">
                                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.06] text-sky-300 ring-1 ring-white/10">
                                    <Icon size={21} strokeWidth={1.8} />
                                </span>
                                <span className="font-mono text-[12px] font-semibold tabular-nums text-neutral-600">{String(i + 1).padStart(2, "0")}</span>
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-[22px] font-semibold leading-tight tracking-[-0.03em] sm:text-[24px]">{tr(title)}</h3>
                                <p className="text-[15px] leading-relaxed text-neutral-400 sm:text-[16px]">{tr(text)}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

/* ============================================================
   СТРАНИЦА
   ============================================================ */
export default function SeoPromotionPage() {
    return (
        <main className="mx-auto max-w-[1544px] space-y-28 overflow-x-clip bg-white px-5 pb-32 pt-28 font-sans text-neutral-900 sm:space-y-40 sm:px-10">
            {/* HERO */}
            <ServiceHero
                eyebrow="SEO-оптимизация"
                num={SERVICE.num}
                title="SEO-продвижение в Бишкеке"
                description={SERVICE.description}
                price={SERVICE.price}
                facts={[
                    { label: "Формат", value: SERVICE.format },
                    { label: "Отчёт", value: "Каждый месяц" },
                ]}
                primaryCta={{ label: "Начать продвижение", href: "#request" }}
                secondaryCta={{ label: "Что входит", href: "#includes" }}
                visual={<GrowthHeroVisual />}
                glow="bg-sky-500/35"
            />

            {/* 01 / ЧТО ВХОДИТ */}
            <section id="includes" className="scroll-mt-28 space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="01" label="Что входит в услугу" title="Работа над сайтом" muted="каждый месяц" />
                </Reveal>
                <IncludesGrid />
            </section>

            {/* 02 / КАКУЮ ПРОБЛЕМУ РЕШАЕТ */}
            <section className="space-y-14 sm:space-y-16">
                <Reveal>
                    <SectionHeader num="02" label="Какую проблему решает" title="Когда нужно продвижение" muted="и что оно даёт" />
                </Reveal>
                <ProblemsList items={PROBLEMS} solutionLabel="Что даёт продвижение" />
            </section>

            {/* 03 / ЭТАПЫ */}
            <ProcessSteps num="03" label="Этапы выполнения работы" title="Как проходит месяц" muted="продвижения" steps={STEPS} />

            {/* 04 / ЧТО ПОЛУЧАЕТ КЛИЕНТ */}
            <section className="space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="04" label="Что вы получаете" title="Постоянный рост" muted="и прозрачный отчёт" />
                </Reveal>
                <Reveal>
                    <Deliverables />
                </Reveal>
            </section>

            {/* 05 / СРОКИ */}
            <section className="space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="05" label="Сроки выполнения" title="SEO — это марафон" muted="а не спринт" />
                </Reveal>
                <Reveal>
                    <RoadmapBlock
                        value="1"
                        unit="месяц"
                        caption="Один рабочий цикл с отчётом"
                        note="Первые изменения могут появиться через несколько недель, а заметные результаты продвижения обычно требуют нескольких месяцев."
                        phases={ROADMAP}
                    />
                </Reveal>
            </section>

            {/* 06 / FAQ */}
            <section className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
                <Reveal className="lg:col-span-4">
                    <div className="lg:sticky lg:top-28">
                        <SectionHeader num="06" label="FAQ" title="Частые вопросы" />
                    </div>
                </Reveal>
                <Reveal className="lg:col-span-8">
                    <Faq items={FAQ} />
                </Reveal>
            </section>

            {/* 07 / ЗАЯВКА */}
            <Reveal>
                <LeadForm
                    id="request"
                    service={SERVICE.id}
                    serviceTitle={SERVICE.title}
                    title="Начните SEO-продвижение"
                    text="Оставьте заявку — изучим сайт и нишу и предложим план продвижения."
                    points={["Гарантия качества или 100% возврат средств", "Отчёт о результатах каждый месяц"]}
                />
            </Reveal>
        </main>
    );
}
