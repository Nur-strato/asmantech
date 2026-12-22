"use client";

import React from "react";
import { Gauge, ScanSearch, Users, Bug, FileText, Check, ListOrdered, Swords, Route } from "lucide-react";
import { useTr } from "@/i18n/tr";
import {
    EASE,
    DOT_PATTERN,
    gridLines,
    useInView,
    useCountUp,
    Reveal,
    SectionHeader,
    BrowserFrame,
    ServiceHero,
    ProblemsList,
    ProcessSteps,
    DurationBlock,
    hoursWord,
    Faq,
    LeadForm,
    type ProblemItem,
    type Step,
    type DurationStage,
    type FaqItem,
} from "./shared";

/* ============================================================
   НАСТРОЙКИ УСЛУГИ
   ============================================================ */
const SERVICE = {
    id: "seo-audit",
    num: "01",
    title: "SEO-аудит",
    description: "Находим технические ошибки сайта и оцениваем, насколько он может вырасти в поиске Бишкека и Кыргызстана.",
    price: "7 900 сом",
    format: "Разовая работа",
};

/* Сроки по этапам (в часах, поле days = часы). Итог — 24 часа, считается автоматически */
const DURATION: DurationStage[] = [
    { title: "Бриф и сбор данных", days: 2 },
    { title: "Технический анализ и индексация", days: 8 },
    { title: "Анализ конкурентов", days: 6 },
    { title: "Отчёт с рекомендациями", days: 6 },
    { title: "Разбор результатов", days: 2 },
];
const TOTAL_HOURS = DURATION.reduce((s, x) => s + x.days, 0);

/* ============================================================
   КОНТЕНТ
   ============================================================ */
const INCLUDES: { icon: React.ElementType; title: string; text: string; span: string }[] = [
    {
        icon: Gauge,
        title: "Анализ технического состояния сайта",
        text: "Скорость загрузки, мобильная версия, ошибки сервера, редиректы и битые ссылки.",
        span: "lg:col-span-3",
    },
    {
        icon: ScanSearch,
        title: "Проверка индексации Google",
        text: "Какие страницы попали в поиск, какие — нет, и что этому мешает.",
        span: "lg:col-span-3",
    },
    {
        icon: Users,
        title: "Анализ конкурентов",
        text: "Разбираем сайты, которые стоят выше вас, и за счёт чего они выигрывают.",
        span: "lg:col-span-2",
    },
    {
        icon: Bug,
        title: "Поиск ошибок SEO",
        text: "Мета-теги, заголовки, дубли страниц, структура и микроразметка.",
        span: "lg:col-span-2",
    },
    {
        icon: FileText,
        title: "Отчёт с рекомендациями",
        text: "Все находки с приоритетами и понятным планом исправления.",
        span: "lg:col-span-2",
    },
];

const PROBLEMS: ProblemItem[] = [
    { problem: "Сайт есть, а клиентов из Google нет", solution: "Аудит показывает, что именно мешает сайту появляться в поиске." },
    { problem: "Страницы не попадают в Google", solution: "Находим причины проблем с индексацией и объясняем, как их устранить." },
    { problem: "Конкуренты стоят выше в поиске", solution: "Показываем, за счёт чего они выигрывают и где вы можете их обойти." },
    { problem: "Непонятно, с чего начать SEO", solution: "Вы получаете план работ, где задачи расставлены по важности." },
];

const STEPS: Step[] = [
    { title: "Бриф", text: "Вы присылаете адрес сайта и рассказываете о целях и конкурентах." },
    { title: "Технический анализ", text: "Проверяем скорость, индексацию, ошибки, структуру и мета-теги." },
    { title: "Анализ конкурентов", text: "Сравниваем ваш сайт с лидерами поиска в вашей нише." },
    { title: "Отчёт", text: "Собираем все находки и рекомендации в понятный документ." },
    { title: "Разбор результатов", text: "Обсуждаем отчёт и отвечаем на ваши вопросы." },
];

const DELIVERABLES: { icon: React.ElementType; title: string; text: string }[] = [
    { icon: FileText, title: "Подробный отчёт", text: "Все проверки и найденные проблемы в одном документе." },
    { icon: ListOrdered, title: "Ошибки по приоритетам", text: "Сначала — то, что сильнее всего мешает росту в поиске." },
    { icon: Swords, title: "Сравнение с конкурентами", text: "Что делают сайты, которые стоят выше вас." },
    { icon: Route, title: "План дальнейших работ", text: "Пошаговые рекомендации, которые можно передать разработчику." },
];

const FAQ: FaqItem[] = [
    {
        q: "Что нужно от нас для аудита?",
        a: "Достаточно адреса сайта. Если у вас подключены Google Search Console или Google Analytics, гостевой доступ к ним сделает анализ точнее.",
    },
    {
        q: "Нужен ли доступ к админ-панели сайта?",
        a: "Нет. Аудит проводится без изменений на сайте — мы ничего не трогаем, только анализируем.",
    },
    {
        q: "Чем аудит отличается от полной SEO-оптимизации?",
        a: "Аудит показывает, что нужно исправить. Полная SEO-оптимизация — это внедрение исправлений и настройка сайта для корректной индексации.",
    },
    {
        q: "Можно ли исправить ошибки самостоятельно?",
        a: "Да. Отчёт написан понятным языком — его можно передать вашему разработчику. Или мы выполним исправления в рамках полной SEO-оптимизации.",
    },
    {
        q: "Гарантирует ли аудит рост позиций?",
        a: "Аудит — это диагностика: он показывает, что мешает росту. Позиции меняются после исправления ошибок и продвижения, а сроки зависят от ниши и конкуренции.",
    },
    {
        q: "Есть ли гарантия на работу?",
        a: "Да. Гарантия качества или 100% возврат средств.",
    },
];

/* ============================================================
   ВИЗУАЛ HERO: отчёт аудита
   ============================================================ */
function AuditHeroVisual() {
    const tr = useTr();
    const [ref, active] = useInView<HTMLDivElement>(0.3);
    const score = useCountUp(62, active, 1600);

    const rows = [
        { label: "Ошибки", value: 14, dot: "bg-red-500" },
        { label: "Предупреждения", value: 27, dot: "bg-amber-400" },
        { label: "В порядке", value: 112, dot: "bg-emerald-500" },
    ];
    const bars = [
        { label: "Скорость", w: 58, c: "bg-amber-400" },
        { label: "Мета-теги", w: 36, c: "bg-red-500" },
        { label: "Индексация", w: 84, c: "bg-emerald-500" },
        { label: "Мобильная версия", w: 72, c: "bg-emerald-500" },
    ];

    return (
        <div ref={ref}>
            <BrowserFrame>
                <div className="space-y-4 p-4 sm:p-5">
                    <div className="flex items-center justify-between">
                        <span className="text-[14px] font-bold tracking-tight">{tr("Аудит сайта")}</span>
                        <span className="font-mono text-[10px] text-neutral-400">{tr("153 проверки")}</span>
                    </div>

                    <div className="grid grid-cols-5 items-center gap-4">
                        <div className="relative col-span-2 grid place-items-center">
                            <svg viewBox="0 0 64 64" className="h-[104px] w-[104px] -rotate-90" aria-hidden="true">
                                <circle cx="32" cy="32" r="26" fill="none" stroke="#F1F1F1" strokeWidth="7" />
                                <circle
                                    cx="32"
                                    cy="32"
                                    r="26"
                                    fill="none"
                                    stroke="#F59E0B"
                                    strokeWidth="7"
                                    strokeLinecap="round"
                                    pathLength={100}
                                    strokeDasharray="100"
                                    strokeDashoffset={100 - score}
                                />
                            </svg>
                            <div className="absolute inset-0 grid place-items-center">
                                <div className="text-center leading-none">
                                    <div className="text-[28px] font-bold tabular-nums">{score}</div>
                                    <div className="mt-1 text-[9px] text-neutral-400">{tr("из 100")}</div>
                                </div>
                            </div>
                        </div>

                        <div className="col-span-3 space-y-2">
                            {rows.map((r, i) => (
                                <div
                                    key={r.label}
                                    className={`flex items-center gap-2 rounded-lg bg-neutral-50 px-2.5 py-1.5 ring-1 ring-neutral-100 transition-all duration-500 ${EASE} ${
                                        active ? "translate-x-0 opacity-100" : "translate-x-2 opacity-0"
                                    }`}
                                    style={{ transitionDelay: active ? `${200 + i * 120}ms` : "0ms" }}
                                >
                                    <span className={`h-2 w-2 rounded-full ${r.dot}`} />
                                    <span className="flex-1 text-[11px] text-neutral-600">{tr(r.label)}</span>
                                    <span className="text-[12px] font-bold tabular-nums">{r.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-2 border-t border-neutral-100 pt-4">
                        {bars.map((b, i) => (
                            <div key={b.label} className="flex items-center gap-3">
                                <span className="w-[100px] shrink-0 text-[10.5px] text-neutral-500">{tr(b.label)}</span>
                                <span className="h-2 flex-1 overflow-hidden rounded-full bg-neutral-100">
                                    <span
                                        className={`block h-full origin-left rounded-full ${b.c} transition-transform duration-700 ${EASE} motion-reduce:transition-none`}
                                        style={{
                                            width: `${b.w}%`,
                                            transform: active ? "scaleX(1)" : "scaleX(0)",
                                            transitionDelay: active ? `${500 + i * 120}ms` : "0ms",
                                        }}
                                    />
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </BrowserFrame>
        </div>
    );
}

/* ============================================================
   01 — ЧТО ВХОДИТ: бенто из 5 карточек (3+3 / 2+2+2 из 6 колонок)
   ============================================================ */
function IncludesGrid() {
    const tr = useTr();
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-6">
            {INCLUDES.map(({ icon: Icon, title, text, span }, i) => {
                const wide = span === "lg:col-span-3";
                const last = i === INCLUDES.length - 1;
                return (
                    <Reveal key={title} delay={(i % 3) * 90} className={`${span} ${last ? "sm:col-span-2 lg:col-span-2" : ""}`}>
                        <article
                            className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] border p-7 transition-all duration-500 ${EASE} hover:-translate-y-1 motion-reduce:hover:translate-y-0 sm:p-8 ${
                                last
                                    ? "border-neutral-900 bg-neutral-950 text-white"
                                    : "border-neutral-200/80 bg-neutral-50/70 hover:border-neutral-300 hover:bg-white hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.2)]"
                            } ${wide ? "min-h-[260px] sm:min-h-[300px]" : "min-h-[240px] sm:min-h-[280px]"}`}
                        >
                            {last && <div aria-hidden className="absolute inset-0" style={gridLines("top right")} />}
                            {!last && <div aria-hidden className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={DOT_PATTERN} />}

                            <div className="relative flex items-start justify-between gap-4">
                                <span
                                    className={`flex h-14 w-14 items-center justify-center rounded-[18px] transition-colors duration-500 ${
                                        last
                                            ? "bg-emerald-400 text-neutral-950"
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
                                <h3
                                    className={`font-semibold leading-[1.12] tracking-[-0.03em] ${wide ? "text-[26px] sm:text-[32px]" : "text-[22px] sm:text-[26px]"} ${
                                        last ? "text-white" : "text-neutral-950"
                                    }`}
                                >
                                    {tr(title)}
                                </h3>
                                <p className={`max-w-[46ch] text-[15px] leading-relaxed sm:text-[17px] ${last ? "text-neutral-400" : "text-neutral-500"}`}>{tr(text)}</p>
                            </div>
                        </article>
                    </Reveal>
                );
            })}
        </div>
    );
}

/* ============================================================
   04 — ЧТО ПОЛУЧАЕТ КЛИЕНТ: отчёт слева, список справа
   ============================================================ */
function ReportStack() {
    const tr = useTr();
    const [ref, active] = useInView<HTMLDivElement>(0.35);
    const sections = ["Техническое состояние", "Индексация Google", "Ошибки SEO", "Конкуренты", "Рекомендации"];

    return (
        <div ref={ref} className="relative mx-auto h-[360px] w-full max-w-[340px]">
            <div className="absolute inset-x-8 top-2 h-[320px] rotate-[-6deg] rounded-[18px] bg-white/90 transition-transform duration-700 group-hover:rotate-[-9deg]" />
            <div className="absolute inset-x-4 top-3 h-[320px] rotate-[3deg] rounded-[18px] bg-white/95 transition-transform duration-700 group-hover:rotate-[6deg]" />

            <div className="absolute inset-x-0 top-5 rounded-[18px] bg-white p-5 text-neutral-900 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
                <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-[14px] font-bold tracking-tight">
                        <FileText size={16} className="text-[#058447]" />
                        {tr("Отчёт SEO-аудита")}
                    </span>
                    <span className="rounded bg-neutral-950 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">PDF</span>
                </div>

                <ul className="mt-4 space-y-2.5">
                    {sections.map((s, i) => (
                        <li key={s} className="flex items-center gap-2.5">
                            <span
                                className={`grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#058447] text-white transition-all duration-500 ${EASE} motion-reduce:transition-none ${
                                    active ? "scale-100 opacity-100" : "scale-50 opacity-0"
                                }`}
                                style={{ transitionDelay: active ? `${200 + i * 150}ms` : "0ms" }}
                            >
                                <Check size={11} strokeWidth={3.5} />
                            </span>
                            <span className="flex-1 text-[13px] font-medium text-neutral-700">{tr(s)}</span>
                            <span className="h-1.5 w-10 rounded-full bg-neutral-100" />
                        </li>
                    ))}
                </ul>

                <div className="mt-5 space-y-2 border-t border-neutral-100 pt-4">
                    <div className="h-2 w-full rounded-full bg-neutral-100" />
                    <div className="h-2 w-4/5 rounded-full bg-neutral-100" />
                    <div className="h-2 w-3/5 rounded-full bg-neutral-100" />
                </div>
            </div>
        </div>
    );
}

function Deliverables() {
    const tr = useTr();
    return (
        <div className="group relative overflow-hidden rounded-[28px] bg-neutral-950 p-2 text-white">
            <div className="grid gap-2 lg:grid-cols-12">
                <div className="relative flex items-center justify-center overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.03] px-6 py-12 lg:col-span-5">
                    <div aria-hidden className="absolute inset-0" style={gridLines("center")} />
                    <div aria-hidden className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/25 blur-[100px]" />
                    <div className="relative w-full">
                        <ReportStack />
                    </div>
                </div>

                <ul className="grid content-center gap-px overflow-hidden rounded-[22px] sm:grid-cols-2 lg:col-span-7">
                    {DELIVERABLES.map(({ icon: Icon, title, text }, i) => (
                        <li key={title} className="flex flex-col justify-between gap-8 bg-white/[0.03] p-6 transition-colors duration-500 hover:bg-white/[0.06] sm:p-8">
                            <div className="flex items-center justify-between">
                                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.06] text-emerald-400 ring-1 ring-white/10">
                                    <Icon size={21} strokeWidth={1.8} />
                                </span>
                                <span className="font-mono text-[12px] font-semibold tabular-nums text-neutral-600">{String(i + 1).padStart(2, "0")}</span>
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-[22px] font-semibold leading-tight tracking-[-0.03em] sm:text-[26px]">{tr(title)}</h3>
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
export default function SeoAuditPage() {
    const tr = useTr();

    return (
        <main className="mx-auto max-w-[1544px] space-y-28 overflow-x-clip bg-white px-5 pb-32 pt-28 font-sans text-neutral-900 sm:space-y-40 sm:px-10">
            {/* HERO */}
            <ServiceHero
                eyebrow="SEO-оптимизация"
                num={SERVICE.num}
                title={SERVICE.title}
                description={SERVICE.description}
                price={SERVICE.price}
                facts={[
                    { label: "Формат", value: SERVICE.format },
                    { label: "Срок", value: `${TOTAL_HOURS} ${tr(hoursWord(TOTAL_HOURS))}` },
                ]}
                primaryCta={{ label: "Заказать аудит", href: "#request" }}
                secondaryCta={{ label: "Что входит", href: "#includes" }}
                visual={<AuditHeroVisual />}
                glow="bg-amber-500/30"
            />

            {/* 01 / ЧТО ВХОДИТ */}
            <section id="includes" className="scroll-mt-28 space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="01" label="Что входит в услугу" title="Полная диагностика сайта" muted="за одну работу" />
                </Reveal>
                <IncludesGrid />
            </section>

            {/* 02 / КАКУЮ ПРОБЛЕМУ РЕШАЕТ */}
            <section className="space-y-14 sm:space-y-16">
                <Reveal>
                    <SectionHeader num="02" label="Какую проблему решает" title="Когда нужен аудит" muted="и что он даёт" />
                </Reveal>
                <ProblemsList items={PROBLEMS} solutionLabel="Что даёт аудит" />
            </section>

            {/* 03 / ЭТАПЫ */}
            <ProcessSteps num="03" label="Этапы выполнения работы" title="Как проходит аудит" muted="шаг за шагом" steps={STEPS} />

            {/* 04 / ЧТО ПОЛУЧАЕТ КЛИЕНТ */}
            <section className="space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="04" label="Что вы получаете" title="Понятный результат" muted="который можно внедрить" />
                </Reveal>
                <Reveal>
                    <Deliverables />
                </Reveal>
            </section>

            {/* 05 / СРОКИ */}
            <section className="space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="05" label="Сроки выполнения" title="Быстро и по плану" muted="без затягивания" />
                </Reveal>
                <Reveal>
                    <DurationBlock
                        total={TOTAL_HOURS}
                        unit={hoursWord(TOTAL_HOURS)}
                        stageUnit="hours"
                        note="Срок зависит от размера сайта. Точный срок назовём после брифа."
                        stages={DURATION}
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
                    title="Закажите SEO-аудит"
                    text="Оставьте заявку — уточним задачу и назовём стоимость и сроки для вашего сайта."
                    points={["Гарантия качества или 100% возврат средств", "Отчёт с рекомендациями по приоритетам"]}
                />
            </Reveal>
        </main>
    );
}
