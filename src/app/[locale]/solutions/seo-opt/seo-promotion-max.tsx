"use client";

import React from "react";
import { Layers, PenTool, Link2, ScanEye, Crosshair, Check, Minus, Plus, FileText, Rocket, Sparkles } from "lucide-react";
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
    id: "seo-promotion-max",
    num: "04",
    title: "SEO-продвижение",
    badge: "MAX",
    description: "Расширенное ежемесячное продвижение для конкурентных ниш Бишкека: углублённая оптимизация, развитие контента и внешние SEO-работы.",
    price: "34 900 сом/мес.",
    format: "Ежемесячно",
};

/* ============================================================
   КОНТЕНТ
   ============================================================ */

/* Что есть в стандартном продвижении — входит в MAX целиком */
const STANDARD_ITEMS = [
    "Подбор ключевых запросов",
    "Регулярная оптимизация страниц",
    "Работа с контентом",
    "Мониторинг позиций",
    "Анализ конкурентов",
    "Ежемесячный отчёт",
];

/* Что добавляет MAX */
const MAX_ITEMS: { icon: React.ElementType; title: string; text: string; span: string }[] = [
    {
        icon: Layers,
        title: "Расширенная работа с семантикой",
        text: "Больше запросов, включая длинные и редкие — больше точек входа из поиска.",
        span: "lg:col-span-3",
    },
    {
        icon: PenTool,
        title: "Создание и оптимизация SEO-контента",
        text: "Пишем новые статьи и страницы под запросы ваших клиентов.",
        span: "lg:col-span-3",
    },
    {
        icon: Link2,
        title: "Внешняя оптимизация и работа со ссылками",
        text: "Ссылки с тематических сайтов усиливают авторитет вашего сайта.",
        span: "lg:col-span-2",
    },
    {
        icon: ScanEye,
        title: "Расширенный анализ конкурентов",
        text: "Глубже разбираем стратегии конкурентов: контент, ссылки и структуру.",
        span: "lg:col-span-2",
    },
    {
        icon: Crosshair,
        title: "Приоритетная работа над точками роста",
        text: "Фокус на страницах и запросах, которые быстрее всего дадут результат.",
        span: "lg:col-span-2",
    },
];

/* Сравнение тарифов: true — входит, false — нет, строка — входит в расширенном виде */
const COMPARE: { label: string; standard: boolean | string; max: boolean | string }[] = [
    { label: "Подбор ключевых запросов", standard: true, max: "Расширенная семантика" },
    { label: "Регулярная оптимизация страниц", standard: true, max: true },
    { label: "Работа с контентом", standard: true, max: "+ создание SEO-контента" },
    { label: "Мониторинг позиций", standard: true, max: true },
    { label: "Анализ конкурентов", standard: true, max: "Расширенный" },
    { label: "Ежемесячный отчёт", standard: true, max: true },
    { label: "Внешняя оптимизация и работа со ссылками", standard: false, max: true },
    { label: "Приоритетная работа над точками роста", standard: false, max: true },
];

const PROBLEMS: ProblemItem[] = [
    { problem: "Высокая конкуренция в нише", solution: "Расширенная семантика, контент и ссылки помогают конкурировать с сильными сайтами." },
    { problem: "Мало страниц, которые приводят клиентов", solution: "Создаём SEO-контент под новые запросы — больше точек входа из поиска." },
    { problem: "Сайт слабее конкурентов по авторитету", solution: "Внешняя оптимизация и работа со ссылками усиливают сайт в глазах Google." },
    { problem: "Стандартного продвижения уже недостаточно", solution: "Углублённая работа по всем направлениям и приоритет на точках роста." },
];

const STEPS: Step[] = [
    { title: "Глубокий анализ", text: "Сайт, ниша, конкуренты и их ссылочные профили." },
    { title: "Расширенная семантика", text: "Собираем и группируем запросы, включая длинные и редкие." },
    { title: "Стратегия", text: "План контента, ссылок и оптимизации на месяц." },
    { title: "Контент и оптимизация", text: "Создаём и улучшаем страницы под выбранные запросы." },
    { title: "Внешняя оптимизация", text: "Работаем со ссылками на тематических площадках." },
    { title: "Отчёт и точки роста", text: "Показываем результаты и усиливаем то, что работает лучше всего." },
];

const DELIVERABLES: { icon: React.ElementType; title: string; text: string }[] = [
    { icon: Check, title: "Всё из стандартного продвижения", text: "Запросы, оптимизация, контент, мониторинг и анализ." },
    { icon: PenTool, title: "Новый SEO-контент", text: "Статьи и страницы под запросы ваших клиентов." },
    { icon: Link2, title: "Внешние ссылки", text: "Ссылки с тематических сайтов вашей ниши." },
    { icon: FileText, title: "Расширенный отчёт", text: "Позиции, трафик, контент и ссылки за месяц." },
];

const ROADMAP: RoadmapPhase[] = [
    { period: "Первые недели", title: "Старт", items: ["Глубокий анализ и стратегия", "Расширенная семантика", "Первые оптимизации"] },
    { period: "Через несколько недель", title: "Первые изменения", items: ["Новый SEO-контент", "Работа со ссылками", "Мониторинг позиций"] },
    { period: "Через несколько месяцев", title: "Заметные результаты", items: ["Рост видимости в поиске", "Больше точек входа", "Усиление точек роста"] },
];

const FAQ: FaqItem[] = [
    {
        q: "Чем MAX отличается от обычного продвижения?",
        a: "MAX включает всё из стандартного продвижения и добавляет расширенную семантику, создание SEO-контента, внешнюю оптимизацию со ссылками, расширенный анализ конкурентов и приоритетную работу над точками роста.",
    },
    {
        q: "Кому подходит MAX?",
        a: "Компаниям в нишах с высокой конкуренцией и тем, кому стандартного продвижения уже недостаточно.",
    },
    {
        q: "Где вы получаете ссылки?",
        a: "На тематических сайтах, связанных с вашей нишей. Проделанная работа отражается в ежемесячном отчёте.",
    },
    {
        q: "Кто пишет SEO-контент?",
        a: "Мы — под согласованные запросы. Перед публикацией тексты можно согласовать с вами.",
    },
    {
        q: "Когда будут первые результаты?",
        a: "SEO — долгосрочная работа. Первые изменения могут появиться через несколько недель, а заметные результаты продвижения обычно требуют нескольких месяцев.",
    },
    {
        q: "Есть ли гарантия на работу?",
        a: "Да. Гарантия качества или 100% возврат средств.",
    },
];

/* ============================================================
   ВИЗУАЛ HERO: панель MAX
   ============================================================ */
const MAX_BARS = [30, 42, 38, 55, 62, 74, 88];

function MaxHeroVisual() {
    const tr = useTr();
    const [ref, active] = useInView<HTMLDivElement>(0.3);
    const opt = useCountUp(24, active, 1300);
    const posts = useCountUp(12, active, 1300);
    const links = useCountUp(40, active, 1300);

    return (
        <div ref={ref}>
            <BrowserFrame dark>
                <div className="space-y-4 p-4 sm:p-5">
                    <div className="flex items-center justify-between">
                        <span className="text-[14px] font-bold tracking-tight">{tr("Продвижение")}</span>
                        <span className="rounded-full bg-purple-500 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white">MAX</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                        {[
                            { label: "Оптимизация", value: opt },
                            { label: "Статей", value: posts },
                            { label: "Ссылок", value: links },
                        ].map((k) => (
                            <div key={k.label} className="rounded-lg bg-white/[0.04] p-2.5 ring-1 ring-white/10">
                                <div className="truncate text-[9.5px] text-neutral-400">{tr(k.label)}</div>
                                <div className="text-[18px] font-bold tabular-nums">{k.value}</div>
                            </div>
                        ))}
                    </div>

                    <div className="flex h-[84px] items-end gap-1.5 rounded-lg bg-white/[0.04] p-2.5 ring-1 ring-white/10" aria-hidden="true">
                        {MAX_BARS.map((h, i) => (
                            <span
                                key={i}
                                className={`flex-1 origin-bottom rounded-[3px] transition-transform duration-700 ${EASE} motion-reduce:transition-none ${
                                    i === MAX_BARS.length - 1 ? "bg-emerald-400" : "bg-purple-500"
                                }`}
                                style={{
                                    height: `${h}%`,
                                    transform: active ? "scaleY(1)" : "scaleY(0)",
                                    transitionDelay: active ? `${150 + i * 90}ms` : "0ms",
                                }}
                            />
                        ))}
                    </div>

                    <ul className="space-y-1.5">
                        {[
                            { text: "Статья опубликована", dot: "bg-purple-400" },
                            { text: "Получена внешняя ссылка", dot: "bg-emerald-400" },
                            { text: "Страница оптимизирована", dot: "bg-sky-400" },
                        ].map((n, i) => (
                            <li
                                key={n.text}
                                className={`flex items-center gap-2 rounded-lg bg-white/[0.04] px-3 py-2 ring-1 ring-white/10 transition-all duration-500 ${EASE} ${
                                    active ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                                }`}
                                style={{ transitionDelay: active ? `${800 + i * 140}ms` : "0ms" }}
                            >
                                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${n.dot}`} />
                                <span className="truncate text-[11.5px] text-neutral-300">{tr(n.text)}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </BrowserFrame>
        </div>
    );
}

/* ============================================================
   01 — ЧТО ВХОДИТ: база + то, что добавляет MAX + сравнение
   ============================================================ */
function StandardBanner() {
    const tr = useTr();
    return (
        <div className="relative overflow-hidden rounded-[28px] bg-neutral-950 p-7 text-white sm:p-10">
            <div aria-hidden className="absolute inset-0" style={gridLines("90% 10%")} />
            <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-purple-500/30 blur-[100px]" />
            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
                <div className="lg:col-span-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-neutral-950">
                        <Check size={22} strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <h3 className="mt-6 text-[28px] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-[34px]">{tr("Всё из стандартного продвижения")}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-neutral-400 sm:text-[17px]">{tr("MAX включает базовое SEO-продвижение целиком.")}</p>
                </div>
                <ul className="flex flex-wrap gap-2.5 lg:col-span-8">
                    {STANDARD_ITEMS.map((s) => (
                        <li
                            key={s}
                            className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-4 py-2.5 text-[14px] font-medium text-neutral-200 ring-1 ring-white/10 sm:text-[15px]"
                        >
                            <Check size={15} strokeWidth={2.75} className="text-emerald-400" aria-hidden="true" />
                            {tr(s)}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

function MaxItemsGrid() {
    const tr = useTr();
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-6">
            {MAX_ITEMS.map(({ icon: Icon, title, text, span }, i) => {
                const wide = span === "lg:col-span-3";
                const last = i === MAX_ITEMS.length - 1;
                return (
                    <Reveal key={title} delay={(i % 3) * 90} className={`${span} ${last ? "sm:col-span-2 lg:col-span-2" : ""}`}>
                        <article
                            className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] border border-neutral-200/80 bg-neutral-50/70 p-7 transition-all duration-500 ${EASE} hover:-translate-y-1 hover:border-neutral-300 hover:bg-white hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.2)] motion-reduce:hover:translate-y-0 sm:p-8 ${
                                wide ? "min-h-[260px] sm:min-h-[290px]" : "min-h-[250px] sm:min-h-[280px]"
                            }`}
                        >
                            <div aria-hidden className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={DOT_PATTERN} />

                            <div className="relative flex items-start justify-between gap-4">
                                <span className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-white text-purple-600 ring-1 ring-neutral-200/80 transition-colors duration-500 group-hover:bg-purple-600 group-hover:text-white group-hover:ring-purple-600">
                                    <Icon size={24} strokeWidth={1.7} />
                                </span>
                                <span className="inline-flex items-center gap-1 rounded-full bg-purple-50 px-2.5 py-1 font-mono text-[10.5px] font-bold tracking-wider text-purple-700 ring-1 ring-purple-100">
                                    <Plus size={11} strokeWidth={3} aria-hidden="true" />
                                    MAX
                                </span>
                            </div>

                            <div className="relative mt-10 space-y-2.5">
                                <h3 className={`font-semibold leading-[1.12] tracking-[-0.03em] text-neutral-950 ${wide ? "text-[26px] sm:text-[32px]" : "text-[22px] sm:text-[25px]"}`}>
                                    {tr(title)}
                                </h3>
                                <p className="max-w-[46ch] text-[15px] leading-relaxed text-neutral-500 sm:text-[17px]">{tr(text)}</p>
                            </div>
                        </article>
                    </Reveal>
                );
            })}
        </div>
    );
}

function Cell({ value, highlight = false }: { value: boolean | string; highlight?: boolean }) {
    const tr = useTr();
    if (value === false) {
        return (
            <span className="inline-flex items-center gap-2 text-neutral-300">
                <Minus size={16} strokeWidth={2.5} aria-hidden="true" />
                <span className="sr-only">{tr("Не входит")}</span>
            </span>
        );
    }
    return (
        <span className={`inline-flex items-start gap-2 text-[14px] leading-snug sm:text-[15px] ${highlight ? "font-semibold text-neutral-950" : "text-neutral-600"}`}>
            <span
                className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                    highlight ? "bg-purple-600 text-white" : "bg-[#E7F8EE] text-[#058447]"
                }`}
            >
                <Check size={11} strokeWidth={3} aria-hidden="true" />
            </span>
            {typeof value === "string" ? tr(value) : <span className="sr-only">{tr("Входит")}</span>}
        </span>
    );
}

function CompareTable() {
    const tr = useTr();
    return (
        <>
            {/* Телефон: карточки «название → стандарт / MAX» */}
            <ul className="overflow-hidden rounded-[24px] border border-neutral-200/80 bg-white sm:hidden">
                {COMPARE.map((row) => (
                    <li key={row.label} className="border-b border-neutral-100 p-4 last:border-b-0">
                        <p className="text-[15px] font-semibold leading-snug text-neutral-900">{tr(row.label)}</p>
                        <div className="mt-3 grid grid-cols-2 gap-2">
                            <div className="rounded-xl bg-neutral-50 p-2.5">
                                <div className="mb-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-neutral-400">{tr("Стандарт")}</div>
                                <Cell value={row.standard} />
                            </div>
                            <div className="rounded-xl bg-purple-50/70 p-2.5">
                                <div className="mb-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-purple-600">MAX</div>
                                <Cell value={row.max} highlight={typeof row.max === "string" || row.standard === false} />
                            </div>
                        </div>
                    </li>
                ))}
            </ul>

            {/* Планшет и десктоп: таблица */}
            <CompareTableWide />
        </>
    );
}

function CompareTableWide() {
    const tr = useTr();
    return (
        <div className="hidden overflow-hidden rounded-[28px] border border-neutral-200/80 bg-white sm:block">
            <table className="w-full border-collapse text-left">
                <caption className="sr-only">{tr("Сравнение SEO-продвижения и SEO-продвижения MAX")}</caption>
                <thead>
                <tr className="border-b border-neutral-200">
                    <th scope="col" className="w-[46%] p-4 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-neutral-400 sm:p-6">
                        {tr("Что входит")}
                    </th>
                    <th scope="col" className="p-4 text-[15px] font-semibold tracking-[-0.02em] text-neutral-700 sm:p-6 sm:text-[17px]">
                        {tr("Стандарт")}
                    </th>
                    <th scope="col" className="bg-purple-50/60 p-4 sm:p-6">
                            <span className="inline-flex items-center gap-2 text-[15px] font-semibold tracking-[-0.02em] text-neutral-950 sm:text-[17px]">
                                MAX
                                <Sparkles size={15} className="text-purple-600" aria-hidden="true" />
                            </span>
                    </th>
                </tr>
                </thead>
                <tbody>
                {COMPARE.map((row) => (
                    <tr key={row.label} className="border-b border-neutral-100 last:border-b-0">
                        <th scope="row" className="p-4 text-[14px] font-medium leading-snug text-neutral-900 sm:p-6 sm:text-[16px]">
                            {tr(row.label)}
                        </th>
                        <td className="p-4 align-middle sm:p-6">
                            <Cell value={row.standard} />
                        </td>
                        <td className="bg-purple-50/60 p-4 align-middle sm:p-6">
                            <Cell value={row.max} highlight={typeof row.max === "string" || row.standard === false} />
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

/* ============================================================
   04 — ЧТО ПОЛУЧАЕТ КЛИЕНТ: расширенный отчёт + итоги
   ============================================================ */
function MaxReport() {
    const tr = useTr();
    const [ref, active] = useInView<HTMLDivElement>(0.35);
    const rows = [
        { label: "Позиции", color: "bg-sky-500", w: 78 },
        { label: "Трафик", color: "bg-emerald-500", w: 66 },
        { label: "Контент", color: "bg-purple-500", w: 84 },
        { label: "Ссылки", color: "bg-amber-400", w: 58 },
    ];

    return (
        <div ref={ref} className="w-full overflow-hidden rounded-[20px] bg-white p-5 text-neutral-900 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
            <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[14px] font-bold tracking-tight">
                    <FileText size={16} className="text-purple-600" aria-hidden="true" />
                    {tr("Отчёт за месяц")}
                </span>
                <span className="rounded-full bg-purple-600 px-2 py-0.5 font-mono text-[9px] font-bold tracking-wider text-white">MAX</span>
            </div>

            <ul className="mt-5 space-y-3">
                {rows.map((r, i) => (
                    <li key={r.label} className="flex items-center gap-3">
                        <span className="w-[62px] shrink-0 text-[12px] font-semibold text-neutral-700">{tr(r.label)}</span>
                        <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-neutral-100">
                            <span
                                className={`block h-full origin-left rounded-full ${r.color} transition-transform duration-700 ${EASE} motion-reduce:transition-none`}
                                style={{
                                    width: `${r.w}%`,
                                    transform: active ? "scaleX(1)" : "scaleX(0)",
                                    transitionDelay: active ? `${200 + i * 140}ms` : "0ms",
                                }}
                            />
                        </span>
                    </li>
                ))}
            </ul>

            <div className="mt-5 grid grid-cols-2 gap-2 border-t border-neutral-100 pt-4">
                {["Новые статьи", "Внешние ссылки"].map((t) => (
                    <div key={t} className="rounded-xl bg-neutral-50 px-3 py-2.5 ring-1 ring-neutral-100">
                        <div className="text-[10px] text-neutral-400">{tr("За месяц")}</div>
                        <div className="text-[12px] font-semibold text-neutral-800">{tr(t)}</div>
                    </div>
                ))}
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
                    <div aria-hidden className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/30 blur-[100px]" />
                    <div className="relative w-full max-w-[380px]">
                        <MaxReport />
                    </div>
                </div>

                <ul className="grid content-center gap-px overflow-hidden rounded-[22px] sm:grid-cols-2 lg:col-span-7">
                    {DELIVERABLES.map(({ icon: Icon, title, text }, i) => (
                        <li key={title} className="flex flex-col justify-between gap-8 bg-white/[0.03] p-6 transition-colors duration-500 hover:bg-white/[0.06] sm:p-8">
                            <div className="flex items-center justify-between">
                                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.06] text-purple-300 ring-1 ring-white/10">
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
export default function SeoPromotionMaxPage() {
    return (
        <main className="mx-auto max-w-[1544px] space-y-28 overflow-x-clip bg-white px-5 pb-32 pt-28 font-sans text-neutral-900 sm:space-y-40 sm:px-10">
            {/* HERO */}
            <ServiceHero
                eyebrow="SEO-оптимизация"
                num={SERVICE.num}
                title={SERVICE.title}
                badge={SERVICE.badge}
                description={SERVICE.description}
                price={SERVICE.price}
                facts={[
                    { label: "Формат", value: SERVICE.format },
                    { label: "Отчёт", value: "Расширенный, каждый месяц" },
                ]}
                primaryCta={{ label: "Начать продвижение MAX", href: "#request" }}
                secondaryCta={{ label: "Сравнить со стандартом", href: "#compare" }}
                visual={<MaxHeroVisual />}
                glow="bg-purple-500/40"
            />

            {/* 01 / ЧТО ВХОДИТ */}
            <section id="includes" className="scroll-mt-28 space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="01" label="Что входит в услугу" title="Всё из стандарта" muted="и ещё пять усилений" />
                </Reveal>
                <div className="space-y-4 sm:space-y-5">
                    <Reveal>
                        <StandardBanner />
                    </Reveal>
                    <MaxItemsGrid />
                </div>

                <div id="compare" className="scroll-mt-28 space-y-6 pt-4">
                    <Reveal>
                        <div className="flex items-center gap-4">
                            <Rocket size={20} className="text-purple-600" aria-hidden="true" />
                            <h3 className="text-[26px] font-semibold tracking-[-0.035em] text-neutral-950 sm:text-[34px]">
                                <CompareTitle />
                            </h3>
                        </div>
                    </Reveal>
                    <Reveal>
                        <CompareTable />
                    </Reveal>
                </div>
            </section>

            {/* 02 / КАКУЮ ПРОБЛЕМУ РЕШАЕТ */}
            <section className="space-y-14 sm:space-y-16">
                <Reveal>
                    <SectionHeader num="02" label="Какую проблему решает" title="Когда нужен MAX" muted="и что он даёт" />
                </Reveal>
                <ProblemsList items={PROBLEMS} solutionLabel="Что даёт MAX" />
            </section>

            {/* 03 / ЭТАПЫ */}
            <ProcessSteps num="03" label="Этапы выполнения работы" title="Как проходит месяц" muted="продвижения MAX" steps={STEPS} />

            {/* 04 / ЧТО ПОЛУЧАЕТ КЛИЕНТ */}
            <section className="space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="04" label="Что вы получаете" title="Максимум работы" muted="над вашим сайтом" />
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
                        caption="Один рабочий цикл с расширенным отчётом"
                        note="Первые изменения могут появиться через несколько недель, а заметные результаты продвижения обычно требуют нескольких месяцев."
                        phases={ROADMAP}
                        accent="purple"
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
                    serviceTitle="SEO-продвижение MAX"
                    title="Начните продвижение MAX"
                    text="Оставьте заявку — изучим нишу и конкурентов и предложим стратегию продвижения."
                    points={["Гарантия качества или 100% возврат средств", "Расширенный отчёт каждый месяц"]}
                />
            </Reveal>
        </main>
    );
}

function CompareTitle() {
    const tr = useTr();
    return <>{tr("Стандарт или MAX")}</>;
}
