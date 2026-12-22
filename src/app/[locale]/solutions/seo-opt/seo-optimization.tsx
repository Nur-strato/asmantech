"use client";

import React, { useEffect, useState } from "react";
import {
    Tags,
    Heading,
    FileCode2,
    Zap,
    SearchCheck,
    BarChart3,
    Network,
    LayoutList,
    Wrench,
    LineChart,
    Check,
    X,
    ArrowRight,
    FileText,
    ScanSearch,
    Gauge,
} from "lucide-react";
import { useTr } from "@/i18n/tr";
import {
    EASE,
    gridLines,
    useInView,
    useCountUp,
    prefersReducedMotion,
    Reveal,
    SectionHeader,
    BrowserFrame,
    ServiceHero,
    ProblemsList,
    ProcessSteps,
    DurationBlock,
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
    id: "seo-optimization",
    num: "02",
    title: "Полная SEO-оптимизация",
    description: "Комплексная разовая настройка сайта, чтобы вас находили в Google в Бишкеке и по всему Кыргызстану.",
    price: "39 000 сом",
    format: "Разовая работа",
};

/* Сроки по этапам (рабочие дни). Итог — 10 рабочих дней, считается автоматически */
const DURATION: DurationStage[] = [
    { title: "Анализ сайта", days: 1 },
    { title: "План работ", days: 1 },
    { title: "Техническая настройка", days: 2 },
    { title: "Оптимизация страниц", days: 3 },
    { title: "Подключение аналитики", days: 1 },
    { title: "Проверка и сдача", days: 2 },
];
const TOTAL_DAYS = DURATION.reduce((s, x) => s + x.days, 0);

/* ============================================================
   КОНТЕНТ
   ============================================================ */

/* Что входит: 7 пунктов, разложенных по трём группам */
type IncludeItem = { icon: React.ElementType; title: string; text: string };
type IncludeGroup = { icon: React.ElementType; title: string; text: string; dark?: boolean; items: IncludeItem[] };

const INCLUDE_GROUPS: IncludeGroup[] = [
    {
        icon: LayoutList,
        title: "Страницы",
        text: "Чтобы Google правильно понимал каждую страницу.",
        items: [
            { icon: Tags, title: "Настройка метатегов", text: "Title и description для каждой страницы — так сайт выглядит в результатах поиска." },
            { icon: Heading, title: "Оптимизация заголовков", text: "Правильная структура H1–H3 с ключевыми словами." },
            { icon: Network, title: "Оптимизация структуры страниц", text: "Понятная иерархия разделов, внутренние ссылки и адреса страниц." },
        ],
    },
    {
        icon: Wrench,
        title: "Техника",
        text: "Чтобы сайт быстро открывался и корректно индексировался.",
        items: [
            { icon: FileCode2, title: "Настройка Sitemap.xml и Robots.txt", text: "Google находит нужные страницы и не тратит время на лишние." },
            { icon: Zap, title: "Оптимизация скорости загрузки", text: "Сжатие изображений, лишний код, ускорение первой загрузки." },
        ],
    },
    {
        icon: LineChart,
        title: "Аналитика",
        text: "Чтобы вы видели результат своими глазами.",
        dark: true,
        items: [
            { icon: SearchCheck, title: "Настройка Google Search Console", text: "Видно, как Google индексирует сайт и по каким запросам его находят." },
            { icon: BarChart3, title: "Настройка Google Analytics 4", text: "Посетители, источники трафика и заявки — в одном месте." },
        ],
    },
];

const PROBLEMS: ProblemItem[] = [
    { problem: "Google не видит часть страниц", solution: "Настраиваем Sitemap.xml и Robots.txt, чтобы все важные страницы попали в индекс." },
    { problem: "В поиске неправильный заголовок и описание", solution: "Прописываем метатеги для каждой страницы — сайт выглядит в Google так, как нужно вам." },
    { problem: "Сайт медленно загружается", solution: "Ускоряем загрузку: посетители не уходят, а скорость — один из факторов ранжирования Google." },
    { problem: "Непонятно, откуда приходят посетители", solution: "Подключаем Google Analytics 4 и Search Console — видно трафик, источники и запросы." },
    { problem: "После аудита остался список ошибок", solution: "Внедряем исправления сами — не нужно искать отдельного исполнителя." },
];

const STEPS: Step[] = [
    { title: "Анализ сайта", text: "Проверяем индексацию, метатеги, скорость и структуру. Если аудит уже сделан — опираемся на него." },
    { title: "План работ", text: "Согласовываем список изменений и приоритеты." },
    { title: "Техническая настройка", text: "Sitemap.xml, Robots.txt и оптимизация скорости загрузки." },
    { title: "Оптимизация страниц", text: "Метатеги, заголовки и структура страниц." },
    { title: "Подключение аналитики", text: "Google Search Console и Google Analytics 4." },
    { title: "Проверка и сдача", text: "Проверяем, что всё работает, и передаём отчёт о проделанной работе." },
];

const DELIVERABLES: { icon: React.ElementType; title: string; text: string }[] = [
    { icon: ScanSearch, title: "Сайт, готовый к индексации", text: "Google корректно видит и обрабатывает страницы." },
    { icon: BarChart3, title: "Настроенная аналитика", text: "Search Console и Google Analytics 4 — в вашем аккаунте." },
    { icon: Gauge, title: "Быстрая загрузка", text: "Сайт открывается быстрее на телефоне и компьютере." },
    { icon: FileText, title: "Отчёт о проделанной работе", text: "Список всех изменений, которые мы внесли." },
];

const BEFORE_AFTER: { label: string; before: string; after: string }[] = [
    { label: "Индексация", before: "Частично", after: "Все важные страницы" },
    { label: "Метатеги", before: "Не настроены", after: "На каждой странице" },
    { label: "Скорость", before: "Медленно", after: "Оптимизирована" },
    { label: "Sitemap и Robots", before: "Нет", after: "Настроены" },
    { label: "Аналитика", before: "Не подключена", after: "GA4 + Search Console" },
];

const FAQ: FaqItem[] = [
    {
        q: "Нужен ли сначала SEO-аудит?",
        a: "Не обязательно: в начале работы мы сами анализируем сайт. Если аудит уже сделан — опираемся на него, и работа идёт быстрее.",
    },
    {
        q: "Какие доступы понадобятся?",
        a: "Для изменений на сайте — доступ к админ-панели или коду. Для аналитики — Google-аккаунт, к которому мы подключим Search Console и Google Analytics 4.",
    },
    {
        q: "Сайт сделан на конструкторе. Это подойдёт?",
        a: "Да. Настроим всё, что позволяет платформа. Если какое-то ограничение не обойти — предупредим заранее.",
    },
    {
        q: "Это разовая работа или ежемесячная?",
        a: "Разовая. Для постоянной работы над позициями и трафиком есть ежемесячное SEO-продвижение.",
    },
    {
        q: "Когда сайт поднимется в поиске?",
        a: "После оптимизации Google заново обходит сайт — на это обычно нужно от нескольких недель. Рост позиций зависит от ниши и конкуренции.",
    },
    {
        q: "Есть ли гарантия на работу?",
        a: "Да. Гарантия качества или 100% возврат средств.",
    },
];

/* ============================================================
   ВИЗУАЛ HERO: чек-лист настройки
   ============================================================ */
const SETUP_LIST = [
    "Метатеги",
    "Заголовки H1–H3",
    "Структура страниц",
    "Sitemap.xml и Robots.txt",
    "Скорость загрузки",
    "Google Search Console",
    "Google Analytics 4",
];

function SetupHeroVisual() {
    const tr = useTr();
    const [ref, active] = useInView<HTMLDivElement>(0.3);
    const [done, setDone] = useState(0);
    const pages = useCountUp(128, done === SETUP_LIST.length, 1200);

    // Пункты отмечаются по очереди
    useEffect(() => {
        if (!active) return;
        if (prefersReducedMotion()) {
            setDone(SETUP_LIST.length);
            return;
        }
        let i = 0;
        const id = window.setInterval(() => {
            i += 1;
            setDone(i);
            if (i >= SETUP_LIST.length) window.clearInterval(id);
        }, 260);
        return () => window.clearInterval(id);
    }, [active]);

    const finished = done === SETUP_LIST.length;

    return (
        <div ref={ref}>
            <BrowserFrame>
                <div className="space-y-3 p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-3">
                        <span className="text-[14px] font-bold tracking-tight">{tr("SEO-настройка")}</span>
                        <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold ring-1 transition-colors duration-500 ${
                                finished ? "bg-emerald-50 text-emerald-700 ring-emerald-200" : "bg-amber-50 text-amber-700 ring-amber-200"
                            }`}
                        >
                            <span className={`h-1.5 w-1.5 rounded-full ${finished ? "bg-emerald-500" : "animate-pulse bg-amber-400"}`} />
                            {tr(finished ? "Индексация: OK" : "Настройка…")}
                        </span>
                    </div>

                    <ul className="space-y-1.5">
                        {SETUP_LIST.map((item, i) => {
                            const ok = i < done;
                            return (
                                <li
                                    key={item}
                                    className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 ring-1 transition-colors duration-500 ${
                                        ok ? "bg-emerald-50/60 ring-emerald-100" : "bg-neutral-50 ring-neutral-100"
                                    }`}
                                >
                                    <span
                                        className={`grid h-4 w-4 shrink-0 place-items-center rounded-full transition-all duration-300 ${
                                            ok ? "bg-emerald-500 text-white" : "border border-neutral-300 bg-white text-transparent"
                                        }`}
                                    >
                                        <Check size={9} strokeWidth={3.5} />
                                    </span>
                                    <span className={`flex-1 text-[11.5px] font-medium transition-colors duration-300 ${ok ? "text-neutral-800" : "text-neutral-400"}`}>
                                        {tr(item)}
                                    </span>
                                </li>
                            );
                        })}
                    </ul>

                    <div className="flex items-center justify-between border-t border-neutral-100 pt-3">
                        <span className="text-[10.5px] text-neutral-500">{tr("Страниц в индексе Google")}</span>
                        <span className="text-[15px] font-bold tabular-nums">{pages}</span>
                    </div>
                </div>
            </BrowserFrame>
        </div>
    );
}

/* ============================================================
   01 — ЧТО ВХОДИТ: три группы
   ============================================================ */
function IncludesGroups() {
    const tr = useTr();
    let counter = 0;

    return (
        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-3">
            {INCLUDE_GROUPS.map((g, gi) => {
                const GIcon = g.icon;
                const dark = Boolean(g.dark);
                return (
                    <Reveal key={g.title} delay={gi * 100} className="h-full">
                        <article
                            className={`relative flex h-full flex-col overflow-hidden rounded-[28px] border p-2 ${
                                dark ? "border-neutral-900 bg-neutral-950 text-white" : "border-neutral-200/80 bg-neutral-50/70"
                            }`}
                        >
                            {dark && <div aria-hidden className="absolute inset-0" style={gridLines("top right")} />}

                            {/* Шапка группы */}
                            <div className="relative flex items-start justify-between gap-4 p-5 sm:p-6">
                                <div className="space-y-2">
                                    <h3 className="text-[26px] font-semibold leading-tight tracking-[-0.035em] sm:text-[30px]">{tr(g.title)}</h3>
                                    <p className={`text-[15px] leading-snug sm:text-[16px] ${dark ? "text-neutral-400" : "text-neutral-500"}`}>{tr(g.text)}</p>
                                </div>
                                <span
                                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                                        dark ? "bg-emerald-400 text-neutral-950" : "bg-neutral-950 text-white"
                                    }`}
                                >
                                    <GIcon size={21} strokeWidth={1.8} />
                                </span>
                            </div>

                            {/* Пункты */}
                            <ul className="relative flex flex-1 flex-col gap-2">
                                {g.items.map(({ icon: Icon, title, text }) => {
                                    counter += 1;
                                    const n = String(counter).padStart(2, "0");
                                    return (
                                        <li
                                            key={title}
                                            className={`group flex flex-1 gap-4 rounded-[20px] p-5 transition-colors duration-500 sm:p-6 ${
                                                dark
                                                    ? "bg-white/[0.04] ring-1 ring-white/10 hover:bg-white/[0.07]"
                                                    : "bg-white ring-1 ring-neutral-200/70 hover:ring-neutral-300"
                                            }`}
                                        >
                                            <span
                                                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] transition-colors duration-500 ${
                                                    dark
                                                        ? "bg-white/[0.06] text-emerald-300 ring-1 ring-white/10"
                                                        : "bg-neutral-50 text-neutral-700 ring-1 ring-neutral-200/80 group-hover:bg-neutral-950 group-hover:text-white group-hover:ring-neutral-950"
                                                }`}
                                            >
                                                <Icon size={19} strokeWidth={1.8} />
                                            </span>
                                            <div className="min-w-0 space-y-1.5">
                                                <div className="flex items-baseline gap-2">
                                                    <span className={`font-mono text-[11px] font-semibold tabular-nums ${dark ? "text-neutral-500" : "text-neutral-400"}`}>{n}</span>
                                                    <h4 className="text-[18px] font-semibold leading-snug tracking-[-0.02em] sm:text-[19px]">{tr(title)}</h4>
                                                </div>
                                                <p className={`text-[14.5px] leading-relaxed sm:text-[15px] ${dark ? "text-neutral-400" : "text-neutral-500"}`}>{tr(text)}</p>
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>
                        </article>
                    </Reveal>
                );
            })}
        </div>
    );
}

/* ============================================================
   04 — ЧТО ПОЛУЧАЕТ КЛИЕНТ: «было → стало» + итоги
   ============================================================ */
function BeforeAfter() {
    const tr = useTr();
    const [ref, active] = useInView<HTMLDivElement>(0.35);

    return (
        <div ref={ref} className="w-full overflow-hidden rounded-[20px] bg-white text-neutral-900 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
            <div className="grid grid-cols-2 gap-3 border-b border-neutral-100 px-4 py-3 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-neutral-400 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.2fr)] sm:gap-2 sm:px-5">
                <span className="hidden sm:block" />
                <span>{tr("Было")}</span>
                <span className="text-[#058447]">{tr("Стало")}</span>
            </div>
            <ul className="divide-y divide-neutral-100">
                {BEFORE_AFTER.map((r, i) => (
                    <li
                        key={r.label}
                        className="grid grid-cols-2 items-center gap-x-3 gap-y-1.5 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.2fr)] sm:gap-2 sm:px-5"
                    >
                        <span className="col-span-2 text-[12px] font-semibold text-neutral-800 sm:col-span-1 sm:text-[13px]">{tr(r.label)}</span>
                        <span className="flex min-w-0 items-center gap-1.5 text-[11.5px] text-neutral-400 sm:text-[12px]">
                            <X size={11} strokeWidth={3} className="shrink-0 text-red-400" />
                            {tr(r.before)}
                        </span>
                        <span
                            className={`flex min-w-0 items-center gap-1.5 text-[11.5px] font-semibold text-neutral-900 transition-all duration-500 ${EASE} motion-reduce:transition-none sm:text-[12px] ${
                                active ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
                            }`}
                            style={{ transitionDelay: active ? `${250 + i * 150}ms` : "0ms" }}
                        >
                            <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#058447] text-white">
                                <Check size={9} strokeWidth={3.5} />
                            </span>
                            {tr(r.after)}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

function Deliverables() {
    const tr = useTr();
    return (
        <div className="relative overflow-hidden rounded-[28px] bg-neutral-950 p-2 text-white">
            <div className="grid gap-2 lg:grid-cols-12">
                <div className="relative flex flex-col justify-center gap-5 overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.03] px-5 py-10 sm:px-8 lg:col-span-6">
                    <div aria-hidden className="absolute inset-0" style={gridLines("center")} />
                    <div aria-hidden className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/25 blur-[100px]" />
                    <div className="relative flex items-center gap-3 text-[13px] font-semibold text-neutral-300">
                        <span>{tr("До оптимизации")}</span>
                        <ArrowRight size={15} className="text-neutral-500" aria-hidden="true" />
                        <span className="text-emerald-400">{tr("После")}</span>
                    </div>
                    <div className="relative">
                        <BeforeAfter />
                    </div>
                </div>

                <ul className="grid content-center gap-px overflow-hidden rounded-[22px] sm:grid-cols-2 lg:col-span-6">
                    {DELIVERABLES.map(({ icon: Icon, title, text }, i) => (
                        <li key={title} className="flex flex-col justify-between gap-8 bg-white/[0.03] p-6 transition-colors duration-500 hover:bg-white/[0.06] sm:p-8">
                            <div className="flex items-center justify-between">
                                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.06] text-emerald-400 ring-1 ring-white/10">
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
export default function SeoOptimizationPage() {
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
                    { label: "Срок", value: `${TOTAL_DAYS} ${tr("рабочих дней")}` },
                ]}
                primaryCta={{ label: "Заказать оптимизацию", href: "#request" }}
                secondaryCta={{ label: "Что входит", href: "#includes" }}
                visual={<SetupHeroVisual />}
                glow="bg-emerald-500/35"
            />

            {/* 01 / ЧТО ВХОДИТ */}
            <section id="includes" className="scroll-mt-28 space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="01" label="Что входит в услугу" title="7 настроек" muted="в трёх направлениях" />
                </Reveal>
                <IncludesGroups />
            </section>

            {/* 02 / КАКУЮ ПРОБЛЕМУ РЕШАЕТ */}
            <section className="space-y-14 sm:space-y-16">
                <Reveal>
                    <SectionHeader num="02" label="Какую проблему решает" title="Когда нужна оптимизация" muted="и что она даёт" />
                </Reveal>
                <ProblemsList items={PROBLEMS} solutionLabel="Что даёт оптимизация" />
            </section>

            {/* 03 / ЭТАПЫ */}
            <ProcessSteps num="03" label="Этапы выполнения работы" title="Как проходит оптимизация" muted="шаг за шагом" steps={STEPS} />

            {/* 04 / ЧТО ПОЛУЧАЕТ КЛИЕНТ */}
            <section className="space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="04" label="Что вы получаете" title="Сайт, готовый" muted="к росту в поиске" />
                </Reveal>
                <Reveal>
                    <Deliverables />
                </Reveal>
            </section>

            {/* 05 / СРОКИ */}
            <section className="space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="05" label="Сроки выполнения" title="Чёткий план" muted="по дням" />
                </Reveal>
                <Reveal>
                    <DurationBlock
                        total={TOTAL_DAYS}
                        unit="рабочих дней"
                        note="Срок зависит от размера сайта и платформы. Точный срок назовём после анализа."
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
                    title="Закажите SEO-оптимизацию"
                    text="Оставьте заявку — посмотрим сайт и назовём стоимость и сроки."
                    points={["Гарантия качества или 100% возврат средств", "Аналитика подключается к вашему аккаунту"]}
                />
            </Reveal>
        </main>
    );
}
