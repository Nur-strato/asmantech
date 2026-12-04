"use client";

import React, { useEffect, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import {
    ArrowUpRight,
    BadgeCheck,
    Check,
    FileSearch,
    Settings2,
    TrendingUp,
    Rocket,
    ArrowUp,
    Hourglass,
    Activity,
    FileText,
} from "lucide-react";
import { useTr } from "@/i18n/tr";
import { PromoOldPrice, PromoPrice } from "@/components/ui/promo-price";

// ============================================================
// ДЕКОРАТИВНЫЕ ФОНЫ (как на странице web-dev)
// ============================================================
const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";

const gridLines = (maskAt: string): React.CSSProperties => ({
    backgroundImage:
        "linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)",
    backgroundSize: "48px 48px",
    maskImage: `radial-gradient(ellipse at ${maskAt}, black 10%, transparent 70%)`,
    WebkitMaskImage: `radial-gradient(ellipse at ${maskAt}, black 10%, transparent 70%)`,
});

const prefersReducedMotion = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ============================================================
// ХУКИ
// ============================================================

// Срабатывает один раз, когда элемент появился в зоне видимости
function useInView<T extends Element>(threshold = 0.35) {
    const ref = useRef<T>(null);
    const [inView, setInView] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    io.disconnect();
                }
            },
            { threshold }
        );
        io.observe(el);
        return () => io.disconnect();
    }, [threshold]);
    return [ref, inView] as const;
}

// Плавный счётчик от 0 до target
function useCountUp(target: number, run: boolean, duration = 1500) {
    const [value, setValue] = useState(0);
    useEffect(() => {
        if (!run) return;
        if (prefersReducedMotion()) {
            setValue(target);
            return;
        }
        let raf = 0;
        const start = performance.now();
        const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
            if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [run, target, duration]);
    return value;
}

// ============================================================
// АНИМАЦИЯ ПОЯВЛЕНИЯ ПРИ СКРОЛЛЕ
// ============================================================
function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
    const [ref, shown] = useInView<HTMLDivElement>(0.12);
    return (
        <div
            ref={ref}
            style={{ transitionDelay: shown ? `${delay}ms` : "0ms" }}
            className={`transition-[opacity,transform] duration-1000 ${EASE} motion-reduce:transition-none ${
                shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 motion-reduce:opacity-100 motion-reduce:translate-y-0"
            } ${className}`}
        >
            {children}
        </div>
    );
}

// ============================================================
// ОКНО БРАУЗЕРА ДЛЯ МОКАПОВ
// ============================================================
function BrowserFrame({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
    return (
        <div className="w-full overflow-hidden rounded-t-[14px] border-2 border-b-0 border-[#2A2A2A] bg-[#1A1A1A] shadow-2xl">
            <div className="flex items-center gap-1.5 px-3 py-2">
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <span className="ml-2 flex-1 truncate rounded-md bg-white/[0.06] px-2 py-0.5 font-mono text-[8.5px] text-neutral-400">
                    yoursite.com
                </span>
            </div>
            <div className={dark ? "bg-[#0A0D14] text-white" : "bg-white text-neutral-900"}>{children}</div>
        </div>
    );
}

// ============================================================
// МОКАПЫ НАПРАВЛЕНИЙ (оживают при появлении на экране)
// ============================================================
type MockupProps = { active: boolean };

// 01 — SEO-АУДИТ: оценка сайта и найденные проблемы
function AuditMockup({ active }: MockupProps) {
    const tr = useTr();
    const score = useCountUp(62, active);

    return (
        <BrowserFrame>
            <div className="space-y-3 p-3.5">
                <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-tight">{tr("Аудит сайта")}</span>
                    <span className="font-mono text-[8.5px] text-neutral-400">{tr("153 проверки")}</span>
                </div>

                <div className="grid grid-cols-5 items-center gap-3">
                    <div className="relative col-span-2 grid place-items-center">
                        <svg viewBox="0 0 64 64" className="h-[74px] w-[74px] -rotate-90">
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
                                <div className="text-[19px] font-bold tabular-nums">{score}</div>
                                <div className="mt-0.5 text-[6.5px] text-neutral-400">{tr("из 100")}</div>
                            </div>
                        </div>
                    </div>

                    <div className="col-span-3 space-y-1.5">
                        {[
                            { label: "Ошибки", value: 14, dot: "bg-red-500" },
                            { label: "Предупреждения", value: 27, dot: "bg-amber-400" },
                            { label: "В порядке", value: 112, dot: "bg-emerald-500" },
                        ].map((r) => (
                            <div key={r.label} className="flex items-center gap-1.5 rounded-md bg-neutral-50 px-2 py-1 ring-1 ring-neutral-100">
                                <span className={`h-1.5 w-1.5 rounded-full ${r.dot}`} />
                                <span className="flex-1 text-[8.5px] text-neutral-600">{tr(r.label)}</span>
                                <span className="text-[9px] font-bold tabular-nums">{r.value}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-1.5 pb-1">
                    {[
                        { label: "Скорость", w: 58, c: "bg-amber-400" },
                        { label: "Мета-теги", w: 36, c: "bg-red-500" },
                        { label: "Индексация", w: 84, c: "bg-emerald-500" },
                    ].map((b, i) => (
                        <div key={b.label} className="flex items-center gap-2">
                            <span className="w-[58px] shrink-0 text-[8px] text-neutral-500">{tr(b.label)}</span>
                            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-neutral-100">
                                <span
                                    className={`block h-full origin-left rounded-full ${b.c} transition-transform duration-700 ${EASE} motion-reduce:transition-none`}
                                    style={{
                                        width: `${b.w}%`,
                                        transform: active ? "scaleX(1)" : "scaleX(0)",
                                        transitionDelay: active ? `${300 + i * 120}ms` : "0ms",
                                    }}
                                />
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </BrowserFrame>
    );
}

// 02 — ПОЛНАЯ SEO-ОПТИМИЗАЦИЯ: чек-лист настройки
const SETUP_ITEMS = ["robots.txt и sitemap.xml", "Мета-теги и заголовки", "Микроразметка Schema", "Скорость загрузки", "Мобильная версия"];

function SetupMockup({ active }: MockupProps) {
    const tr = useTr();
    return (
        <BrowserFrame>
            <div className="space-y-2.5 p-3.5">
                <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-tight">{tr("SEO-настройка")}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[8px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                        <span className="h-1 w-1 rounded-full bg-emerald-500" />
                        {tr("Индексация: OK")}
                    </span>
                </div>

                <ul className="space-y-1.5">
                    {SETUP_ITEMS.map((item, i) => (
                        <li key={item} className="flex items-center gap-2 rounded-md bg-neutral-50 px-2 py-1.5 ring-1 ring-neutral-100">
                            <span
                                className={`grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full bg-emerald-500 text-white transition-all duration-500 ${EASE} motion-reduce:transition-none ${
                                    active ? "scale-100 opacity-100" : "scale-50 opacity-0"
                                }`}
                                style={{ transitionDelay: active ? `${200 + i * 140}ms` : "0ms" }}
                            >
                                <Check size={8} strokeWidth={3.5} />
                            </span>
                            <span className="flex-1 text-[9px] font-medium text-neutral-700">{tr(item)}</span>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center justify-between border-t border-neutral-100 pb-1 pt-2">
                    <span className="text-[8.5px] text-neutral-500">{tr("Страниц в индексе Google")}</span>
                    <span className="text-[11px] font-bold tabular-nums">128</span>
                </div>
            </div>
        </BrowserFrame>
    );
}

// 03 — SEO-ПРОДВИЖЕНИЕ: рост трафика и позиций
const TRAFFIC_PATH = "M0 70 C 20 66, 35 62, 50 58 S 80 50, 100 44 S 135 34, 150 28 S 185 14, 200 8";

function GrowthMockup({ active }: MockupProps) {
    const tr = useTr();
    return (
        <BrowserFrame dark>
            <div className="space-y-2.5 p-3.5">
                <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-tight">{tr("Органический трафик")}</span>
                    <span className="rounded-full bg-sky-400/15 px-2 py-0.5 text-[8px] font-semibold text-sky-300">{tr("Каждый месяц")}</span>
                </div>

                <div className="relative h-[70px] rounded-md bg-white/[0.04] ring-1 ring-white/10">
                    <svg viewBox="0 0 200 78" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                        <defs>
                            <linearGradient id="seo-growth-fill" x1="0" x2="0" y1="0" y2="1">
                                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.35" />
                                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                            </linearGradient>
                        </defs>
                        <path
                            d={`${TRAFFIC_PATH} L200 78 L0 78 Z`}
                            fill="url(#seo-growth-fill)"
                            className={`transition-opacity duration-1000 ${active ? "opacity-100" : "opacity-0"}`}
                            style={{ transitionDelay: active ? "600ms" : "0ms" }}
                        />
                        <path
                            d={TRAFFIC_PATH}
                            fill="none"
                            stroke="#38BDF8"
                            strokeWidth="2"
                            strokeLinecap="round"
                            vectorEffect="non-scaling-stroke"
                            pathLength={100}
                            strokeDasharray="100"
                            strokeDashoffset={active ? 0 : 100}
                            className={`transition-[stroke-dashoffset] duration-[1600ms] ${EASE} motion-reduce:transition-none`}
                        />
                    </svg>
                </div>

                <div className="space-y-1 pb-1">
                    {[
                        { pos: 3, up: 9 },
                        { pos: 5, up: 12 },
                        { pos: 8, up: 4 },
                    ].map((k, i) => (
                        <div key={i} className="flex items-center gap-2 rounded-md bg-white/[0.04] px-2 py-1 ring-1 ring-white/10">
                            <span className="h-[3px] flex-1 rounded-full bg-white/15" />
                            <span className="text-[9px] font-bold tabular-nums">#{k.pos}</span>
                            <span className="inline-flex items-center gap-0.5 text-[8px] font-semibold text-emerald-400 tabular-nums">
                                <ArrowUp size={8} strokeWidth={3} />
                                {k.up}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </BrowserFrame>
    );
}

// 04 — SEO-ПРОДВИЖЕНИЕ MAX: оптимизация + контент + внешние работы
const MAX_BARS = [30, 42, 38, 55, 62, 74, 88];

function MaxMockup({ active }: MockupProps) {
    const tr = useTr();
    return (
        <BrowserFrame dark>
            <div className="space-y-2.5 p-3.5">
                <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-tight">{tr("Продвижение")}</span>
                    <span className="rounded-full bg-purple-500 px-2 py-0.5 text-[8px] font-bold tracking-wider text-white">MAX</span>
                </div>

                <div className="grid grid-cols-3 gap-1.5">
                    {[
                        { label: "Оптимизация", value: "24" },
                        { label: "Статей", value: "12" },
                        { label: "Ссылок", value: "40" },
                    ].map((k) => (
                        <div key={k.label} className="rounded-md bg-white/[0.04] p-1.5 ring-1 ring-white/10">
                            <div className="truncate text-[7px] text-neutral-400">{tr(k.label)}</div>
                            <div className="text-[12px] font-bold tabular-nums">{k.value}</div>
                        </div>
                    ))}
                </div>

                <div className="flex h-[44px] items-end gap-1 rounded-md bg-white/[0.04] p-1.5 ring-1 ring-white/10">
                    {MAX_BARS.map((h, i) => (
                        <span
                            key={i}
                            className={`flex-1 origin-bottom rounded-[2px] transition-transform duration-700 ${EASE} motion-reduce:transition-none ${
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

                <div className="space-y-1 pb-1">
                    {[
                        { text: "Статья опубликована", dot: "bg-purple-400" },
                        { text: "Получена внешняя ссылка", dot: "bg-emerald-400" },
                    ].map((n) => (
                        <div key={n.text} className="flex items-center gap-1.5 rounded-md bg-white/[0.04] px-2 py-1 ring-1 ring-white/10">
                            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${n.dot}`} />
                            <span className="truncate text-[8.5px] text-neutral-300">{tr(n.text)}</span>
                        </div>
                    ))}
                </div>
            </div>
        </BrowserFrame>
    );
}

// ============================================================
// ДАННЫЕ
// ============================================================
/* Адреса страниц услуг: /solutions/seo-opt/<slug> (роуты — seo-opt/<slug>/page.tsx) */
const SEO_BASE = "/solutions/seo-opt";

interface SeoDirection {
    num: string;
    slug: string;
    title: string;
    description: string;
    format: string;
    price: string;
    term: string;
    icon: React.ElementType;
    glow: string;
    Mockup: React.ComponentType<MockupProps>;
    badge?: string;
    includes: string[];
}

const DIRECTIONS: SeoDirection[] = [
    {
        num: "01",
        slug: "seo-audit",
        title: "SEO-аудит",
        description: "Анализ сайта, выявление технических ошибок и оценка потенциала поискового продвижения.",
        format: "Разовая работа",
        price: "7 900 сом",
        term: "24 часа",
        icon: FileSearch,
        glow: "bg-amber-500/30",
        Mockup: AuditMockup,
        includes: [
            "Анализ технического состояния сайта.",
            "Проверка индексации Google.",
            "Анализ конкурентов.",
            "Поиск ошибок SEO.",
            "Отчёт с рекомендациями.",
        ],
    },
    {
        num: "02",
        slug: "seo-optimization",
        title: "Полная SEO-оптимизация",
        description: "Комплексная разовая настройка сайта для корректной индексации и повышения видимости в Google.",
        format: "Разовая работа",
        price: "39 000 сом",
        term: "10 рабочих дней",
        icon: Settings2,
        glow: "bg-emerald-500/35",
        Mockup: SetupMockup,
        includes: [
            "Настройка метатегов.",
            "Оптимизация заголовков.",
            "Настройка Sitemap.xml и Robots.txt.",
            "Оптимизация скорости загрузки.",
            "Настройка Google Search Console.",
            "Настройка Google Analytics 4.",
            "Оптимизация структуры страниц.",
        ],
    },
    {
        num: "03",
        slug: "seo-promotion",
        title: "SEO-продвижение",
        description: "Ежемесячная работа над позициями сайта, органическим трафиком и улучшением поисковой видимости.",
        format: "Ежемесячно",
        price: "19 000 сом/мес.",
        term: "Ежемесячно",
        icon: TrendingUp,
        glow: "bg-sky-500/35",
        Mockup: GrowthMockup,
        includes: [
            "Подбор ключевых запросов.",
            "Регулярная оптимизация страниц.",
            "Работа с контентом.",
            "Мониторинг позиций.",
            "Анализ конкурентов.",
            "Ежемесячный отчёт.",
        ],
    },
    {
        num: "04",
        slug: "seo-promotion-max",
        title: "SEO-продвижение",
        badge: "MAX",
        description: "Расширенное ежемесячное продвижение с углублённой оптимизацией, развитием контента и внешними SEO-работами.",
        format: "Ежемесячно",
        price: "34 900 сом/мес.",
        term: "Ежемесячно",
        icon: Rocket,
        glow: "bg-purple-500/40",
        Mockup: MaxMockup,
        includes: [
            "Всё из стандартного продвижения.",
            "Расширенная работа с семантикой.",
            "Создание и оптимизация SEO-контента.",
            "Внешняя оптимизация и работа со ссылками.",
            "Расширенный анализ конкурентов.",
            "Приоритетная работа над точками роста.",
        ],
    },
];

// ============================================================
// ЗАГОЛОВОК РАЗДЕЛА (крупная подпись: номер + название)
// ============================================================
function SectionHeader({ num, label, as = "h2", children }: { num: string; label: string; as?: "h1" | "h2"; children?: React.ReactNode }) {
    const tr = useTr();
    const Heading = as;
    return (
        <div className="max-w-4xl space-y-6">
            <div className="flex items-center gap-3 sm:gap-4">
                <span className="inline-flex h-9 min-w-9 items-center justify-center rounded-full bg-neutral-950 px-3 font-mono text-[14px] font-semibold tabular-nums text-white sm:h-10 sm:min-w-10 sm:text-[15px]">
                    {num}
                </span>
                <span className="text-[18px] font-semibold tracking-[-0.02em] text-neutral-900 sm:text-[22px]">{tr(label)}</span>
                <span className="hidden h-px w-16 bg-neutral-300 sm:block" />
            </div>
            {children && (
                <Heading className="text-[38px] font-semibold leading-[1.02] tracking-[-0.045em] text-neutral-950 sm:text-6xl lg:text-[72px]">
                    {children}
                </Heading>
            )}
        </div>
    );
}

// ============================================================
// 01 — НАПРАВЛЕНИЯ: 4 КАРТОЧКИ (2 × 2)
// ============================================================
function DirectionCard({ d }: { d: SeoDirection }) {
    const tr = useTr();
    const [visualRef, inView] = useInView<HTMLDivElement>(0.4);
    const Icon = d.icon;
    const Mockup = d.Mockup;

    return (
        <Link
            href={`${SEO_BASE}/${d.slug}`}
            className={`group flex h-full flex-col rounded-[28px] border border-neutral-200/80 bg-white p-2 transition-all duration-500 ${EASE} hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_30px_60px_-25px_rgba(0,0,0,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/70 focus-visible:ring-offset-2 motion-reduce:hover:translate-y-0`}
        >
            {/* Визуал */}
            <div ref={visualRef} className="relative h-[300px] overflow-hidden rounded-[22px] bg-neutral-950">
                <div aria-hidden className="absolute inset-0" style={gridLines("center")} />
                <div
                    aria-hidden
                    className={`absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-[90px] transition-opacity duration-700 group-hover:opacity-100 ${d.glow}`}
                />

                <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between p-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white backdrop-blur">
                        <Icon size={16} />
                    </span>
                    <span className="font-mono text-[11px] font-semibold tabular-nums tracking-widest text-neutral-500">{d.num}</span>
                </div>

                <div className="absolute inset-x-0 bottom-0 flex justify-center px-6">
                    <div
                        className={`w-full max-w-[340px] origin-bottom scale-[0.8] sm:scale-100 transition-transform duration-700 ${EASE} lg:group-hover:-translate-y-1.5 lg:group-hover:scale-[1.03]`}
                    >
                        <Mockup active={inView} />
                    </div>
                </div>
            </div>

            {/* Текст */}
            <div className="flex flex-1 flex-col p-5 sm:p-7">
                <h2 className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[26px] font-semibold leading-[1.1] tracking-[-0.035em] text-neutral-950 sm:text-[32px]">
                    {tr(d.title)}
                    {d.badge && (
                        <span className="rounded-full bg-neutral-950 px-2.5 py-1 font-mono text-[12px] font-bold tracking-wider text-white">
                            {d.badge}
                        </span>
                    )}
                </h2>

                <p className="mt-3 max-w-[52ch] text-[16px] leading-relaxed text-neutral-600 sm:text-[17px]">{tr(d.description)}</p>

                <div className="mt-auto pt-6">
                    <div className="flex items-center justify-between gap-4 border-t border-neutral-200/80 pt-5">
                        <dl className="flex flex-wrap items-start gap-x-8 gap-y-3">
                            <div>
                                <dt className="font-mono text-[10px] font-semibold uppercase tracking-widest text-neutral-400">{tr("Стоимость")}</dt>
                                <dd className="mt-1">
                                    <PromoOldPrice price={tr(d.price)} />
                                </dd>
                            </div>
                            <div>
                                <dt className="font-mono text-[10px] font-semibold uppercase tracking-widest text-neutral-400">{tr("Срок")}</dt>
                                <dd className="mt-1 whitespace-nowrap text-[17px] font-semibold tracking-tight text-neutral-950 sm:text-[19px]">{tr(d.term)}</dd>
                            </div>
                        </dl>
                        <span className="flex items-center gap-3">
                            <span className="hidden text-[14px] font-semibold text-neutral-500 transition-colors duration-300 group-hover:text-neutral-950 sm:inline">
                                {tr("Подробнее")}
                            </span>
                            <span
                                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 transition-all duration-500 ${EASE} group-hover:rotate-45 group-hover:border-neutral-950 group-hover:bg-neutral-950 group-hover:text-white`}
                            >
                                <ArrowUpRight size={18} />
                            </span>
                        </span>
                    </div>
                    {/* Акция −50% до 31 декабря: новая цена — отдельно, ниже срока */}
                    <PromoPrice price={tr(d.price)} link={false} className="mt-4" />
                </div>
            </div>
        </Link>
    );
}

function DirectionsCards() {
    return (
        <div className="grid grid-cols-1 items-stretch gap-5 sm:gap-6 md:grid-cols-2">
            {DIRECTIONS.map((d, i) => (
                <Reveal key={d.num} delay={(i % 2) * 100} className="h-full">
                    <DirectionCard d={d} />
                </Reveal>
            ))}
        </div>
    );
}

// ============================================================
// 02 — ЧТО ВХОДИТ В РАБОТУ
// ============================================================
function IncludesSection() {
    const tr = useTr();

    return (
        <ul className="border-b border-neutral-200">
            {DIRECTIONS.map((d) => {
                const Icon = d.icon;
                return (
                    <li key={d.num}>
                        <Reveal>
                            <div className="grid gap-8 border-t border-neutral-200 py-10 sm:py-14 lg:grid-cols-12 lg:gap-12">
                                {/* Слева: направление */}
                                <div className="lg:col-span-4">
                                    <div className="flex items-center gap-3">
                                        <span className="font-mono text-[12px] font-semibold tabular-nums text-neutral-400">{d.num}</span>
                                        <span className="h-px w-8 bg-neutral-300" />
                                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-neutral-950 text-white">
                                            <Icon size={19} strokeWidth={1.8} />
                                        </span>
                                    </div>
                                    <h3 className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[28px] font-semibold leading-[1.08] tracking-[-0.04em] text-neutral-950 sm:text-[36px]">
                                        {tr(d.title)}
                                        {d.badge && (
                                            <span className="rounded-full bg-neutral-950 px-2.5 py-1 font-mono text-[12px] font-bold tracking-wider text-white">
                                                {d.badge}
                                            </span>
                                        )}
                                    </h3>
                                    <span className="mt-4 inline-flex rounded-full bg-neutral-100 px-3 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                                        {tr(d.format)}
                                    </span>
                                    <div className="mt-6">
                                        <Link
                                            href={`${SEO_BASE}/${d.slug}`}
                                            className="group/more inline-flex items-center gap-2 rounded-full text-[15px] font-semibold text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/70 focus-visible:ring-offset-2"
                                        >
                                            <span className="border-b border-neutral-300 pb-0.5 transition-colors duration-300 group-hover/more:border-neutral-950">
                                                {tr("Подробнее об услуге")}
                                            </span>
                                            <ArrowUpRight
                                                size={16}
                                                className={`transition-transform duration-500 ${EASE} group-hover/more:-translate-y-0.5 group-hover/more:translate-x-0.5`}
                                                aria-hidden="true"
                                            />
                                        </Link>
                                    </div>
                                </div>

                                {/* Справа: что входит */}
                                <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:col-span-8 lg:pt-2">
                                    {d.includes.map((item, i) => {
                                        // «Всё из стандартного продвижения» у MAX — выделяем как основу пакета
                                        const base = d.badge && i === 0;
                                        return (
                                            <li
                                                key={item}
                                                className={`flex items-start gap-3 text-[16px] leading-snug sm:text-[18px] ${
                                                    base ? "font-semibold text-neutral-950 sm:col-span-2" : "text-neutral-700"
                                                }`}
                                            >
                                                <span
                                                    className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ${
                                                        base ? "bg-neutral-950 text-white" : "bg-[#E7F8EE] text-[#058447]"
                                                    }`}
                                                >
                                                    <Check size={13} strokeWidth={3} />
                                                </span>
                                                {tr(item)}
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        </Reveal>
                    </li>
                );
            })}
        </ul>
    );
}

// ============================================================
// 03 — РЕЗУЛЬТАТ И ОТЧЁТНОСТЬ: визуалы
// ============================================================
const DOT_PATTERN: React.CSSProperties = {
    backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.07) 1px, transparent 1px)",
    backgroundSize: "16px 16px",
};

// Сроки: медленный старт → первые изменения → заметный результат
const TIMELINE_PATH = "M10 120 C 70 119, 110 116, 150 108 S 230 88, 270 66 S 350 22, 390 12";

function TimelineVisual({ active }: MockupProps) {
    const tr = useTr();
    const points = [
        { x: 10, y: 120, label: "Старт", note: "", accent: false },
        { x: 150, y: 108, label: "Через несколько недель", note: "Первые изменения", accent: false },
        { x: 390, y: 12, label: "Через несколько месяцев", note: "Заметные результаты", accent: true },
    ];

    return (
        <div className="relative w-full max-w-[560px] px-2">
            <svg viewBox="0 0 400 132" className="w-full overflow-visible" aria-hidden>
                <defs>
                    <linearGradient id="seo-time-grad" x1="0" x2="1" y1="0" y2="0">
                        <stop offset="0%" stopColor="#34D399" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#34D399" />
                    </linearGradient>
                </defs>
                <line x1="10" y1="124" x2="390" y2="124" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                <path
                    d={TIMELINE_PATH}
                    fill="none"
                    stroke="url(#seo-time-grad)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    pathLength={100}
                    strokeDasharray="100"
                    strokeDashoffset={active ? 0 : 100}
                    className={`transition-[stroke-dashoffset] duration-[1800ms] ${EASE} motion-reduce:transition-none`}
                />
                {points.map((p, i) => (
                    <circle
                        key={p.label}
                        cx={p.x}
                        cy={p.y}
                        r={p.accent ? 6 : 4.5}
                        fill={p.accent ? "#34D399" : "#0A0A0A"}
                        stroke={p.accent ? "rgba(52,211,153,0.35)" : "rgba(255,255,255,0.7)"}
                        strokeWidth={p.accent ? 6 : 2}
                        className={`transition-opacity duration-500 ${active ? "opacity-100" : "opacity-0"}`}
                        style={{ transitionDelay: active ? `${300 + i * 600}ms` : "0ms" }}
                    />
                ))}
            </svg>

            <div className="mt-5 grid grid-cols-3 gap-3">
                {points.map((p, i) => (
                    <div
                        key={p.label}
                        className={`transition-all duration-700 ${EASE} ${i === 1 ? "text-center" : i === 2 ? "text-right" : ""} ${
                            active ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                        }`}
                        style={{ transitionDelay: active ? `${300 + i * 600}ms` : "0ms" }}
                    >
                        <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">{tr(p.label)}</div>
                        {p.note && (
                            <div className={`mt-1 text-[13px] font-semibold sm:text-[14px] ${p.accent ? "text-emerald-400" : "text-white"}`}>
                                {tr(p.note)}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

// Аналитика: трафик, позиции, динамика
const ANALYTICS_BARS = [34, 40, 37, 48, 55, 61, 70, 78];

function AnalyticsVisual({ active }: MockupProps) {
    const tr = useTr();
    return (
        <div className="w-[300px] rounded-[18px] bg-white p-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)] ring-1 ring-neutral-200 sm:w-[340px]">
            <div className="flex items-center justify-between">
                <span className="text-[12px] font-bold tracking-tight">{tr("Поисковый трафик")}</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                    <span className="h-1 w-1 rounded-full bg-emerald-500" />
                    {tr("Онлайн")}
                </span>
            </div>
            <div className="mt-3 flex h-[78px] items-end gap-1.5">
                {ANALYTICS_BARS.map((h, i) => (
                    <span
                        key={i}
                        className={`flex-1 origin-bottom rounded-t-[4px] transition-transform duration-700 ${EASE} motion-reduce:transition-none ${
                            i === ANALYTICS_BARS.length - 1 ? "bg-[#058447]" : "bg-[#058447]/20"
                        }`}
                        style={{
                            height: `${h}%`,
                            transform: active ? "scaleY(1)" : "scaleY(0)",
                            transitionDelay: active ? `${150 + i * 80}ms` : "0ms",
                        }}
                    />
                ))}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
                {[
                    { label: "Позиции", icon: TrendingUp },
                    { label: "Динамика", icon: ArrowUp },
                ].map(({ label, icon: I }) => (
                    <div key={label} className="flex items-center gap-2 rounded-lg bg-neutral-50 px-2.5 py-2 ring-1 ring-neutral-100">
                        <I size={13} strokeWidth={2.5} className="text-[#058447]" />
                        <span className="text-[11px] font-semibold text-neutral-700">{tr(label)}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

// Отчётность: стопка ежемесячных отчётов
function ReportVisual({ active }: MockupProps) {
    const tr = useTr();
    return (
        <div className="relative h-[200px] w-[260px] sm:w-[290px]">
            {/* листы предыдущих месяцев */}
            <div className="absolute inset-x-6 top-0 h-[180px] rotate-[-5deg] rounded-[14px] bg-white ring-1 ring-neutral-200 transition-transform duration-700 group-hover:rotate-[-8deg]" />
            <div className="absolute inset-x-3 top-1 h-[180px] rotate-[3deg] rounded-[14px] bg-white ring-1 ring-neutral-200 transition-transform duration-700 group-hover:rotate-[6deg]" />

            {/* текущий отчёт */}
            <div className="absolute inset-x-0 top-3 rounded-[14px] bg-white p-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.3)] ring-1 ring-neutral-200">
                <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-[12px] font-bold tracking-tight">
                        <FileText size={14} className="text-[#058447]" />
                        {tr("Отчёт за месяц")}
                    </span>
                    <span className="rounded bg-neutral-950 px-1.5 py-0.5 font-mono text-[8.5px] font-bold text-white">PDF</span>
                </div>
                <ul className="mt-3 space-y-2">
                    {["Проделанная работа", "Позиции и трафик", "Достигнутые результаты"].map((t, i) => (
                        <li key={t} className="flex items-center gap-2">
                            <span
                                className={`grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#058447] text-white transition-all duration-500 ${EASE} motion-reduce:transition-none ${
                                    active ? "scale-100 opacity-100" : "scale-50 opacity-0"
                                }`}
                                style={{ transitionDelay: active ? `${250 + i * 180}ms` : "0ms" }}
                            >
                                <Check size={9} strokeWidth={3.5} />
                            </span>
                            <span className="text-[11.5px] font-medium text-neutral-700">{tr(t)}</span>
                        </li>
                    ))}
                </ul>
                <div className="mt-3 space-y-1.5 border-t border-neutral-100 pt-3">
                    <div className="h-1.5 w-full rounded-full bg-neutral-100" />
                    <div className="h-1.5 w-2/3 rounded-full bg-neutral-100" />
                </div>
            </div>
        </div>
    );
}

// ============================================================
// 03 — РЕЗУЛЬТАТ И ОТЧЁТНОСТЬ: карточки
// ============================================================
interface ExtraBlock {
    icon: React.ElementType;
    title: string;
    text: string;
    Visual: React.ComponentType<MockupProps>;
    span: string;
    dark: boolean;
}

const EXTRA_BLOCKS: ExtraBlock[] = [
    {
        icon: Hourglass,
        title: "Сроки достижения результатов",
        text: "SEO — долгосрочная работа. Первые изменения могут появиться через несколько недель, а заметные результаты продвижения обычно требуют нескольких месяцев.",
        Visual: TimelineVisual,
        span: "lg:col-span-12",
        dark: true,
    },
    {
        icon: Activity,
        title: "Прозрачная аналитика",
        text: "Отслеживание поискового трафика, позиций и динамики продвижения.",
        Visual: AnalyticsVisual,
        span: "lg:col-span-6",
        dark: false,
    },
    {
        icon: FileText,
        title: "Ежемесячная отчётность",
        text: "Клиент получает отчёт о проделанной работе и достигнутых результатах.",
        Visual: ReportVisual,
        span: "lg:col-span-6",
        dark: false,
    },
];

function ExtraCard({ item }: { item: ExtraBlock }) {
    const tr = useTr();
    const [visualRef, inView] = useInView<HTMLDivElement>(0.4);
    const { icon: Icon, title, text, Visual, dark } = item;

    // Тёмная широкая карточка: текст слева, визуал справа
    if (dark) {
        return (
            <article className="relative h-full overflow-hidden rounded-[28px] bg-neutral-950 p-2 text-white">
                <div className="grid items-stretch gap-2 lg:grid-cols-12">
                    <div className="flex flex-col justify-between gap-10 p-5 sm:p-8 lg:col-span-5">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-emerald-400">
                            <Icon size={19} strokeWidth={2} />
                        </span>
                        <div className="space-y-3">
                            <h3 className="text-[28px] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-[36px]">{tr(title)}</h3>
                            <p className="max-w-md text-[16px] leading-relaxed text-neutral-400 sm:text-[17px]">{tr(text)}</p>
                        </div>
                    </div>
                    <div
                        ref={visualRef}
                        className="relative flex min-h-[280px] items-center justify-center overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.03] px-4 py-10 sm:min-h-[320px] lg:col-span-7"
                    >
                        <div aria-hidden className="absolute inset-0" style={gridLines("70% 30%")} />
                        <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-500/25 blur-[100px]" />
                        <div className="relative w-full flex justify-center">
                            <Visual active={inView} />
                        </div>
                    </div>
                </div>
            </article>
        );
    }

    // Светлая карточка: визуал сверху, текст снизу
    return (
        <article className="group flex h-full flex-col rounded-[28px] border border-neutral-200/80 bg-neutral-50/70 p-2 transition-colors duration-300 hover:border-neutral-300">
            <div
                ref={visualRef}
                className="relative flex h-[270px] items-center justify-center overflow-hidden rounded-[22px] border border-neutral-200/70 bg-white sm:h-[300px]"
            >
                <div aria-hidden className="absolute inset-0" style={DOT_PATTERN} />
                <div className="relative">
                    <Visual active={inView} />
                </div>
            </div>
            <div className="flex flex-1 items-end justify-between gap-6 p-5 sm:p-7">
                <div className="max-w-md space-y-1.5">
                    <h3 className="text-2xl font-semibold tracking-[-0.03em] text-neutral-950 sm:text-[28px]">{tr(title)}</h3>
                    <p className="text-[15px] leading-relaxed text-neutral-500 sm:text-base">{tr(text)}</p>
                </div>
                <span
                    className={`hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white text-emerald-600 transition-transform duration-500 ${EASE} group-hover:-rotate-12 sm:flex`}
                >
                    <Icon size={19} strokeWidth={2} />
                </span>
            </div>
        </article>
    );
}

function ExtraBlocks() {
    return (
        <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12">
            {EXTRA_BLOCKS.map((item, i) => (
                <Reveal key={item.title} delay={i === 2 ? 100 : 0} className={item.span}>
                    <ExtraCard item={item} />
                </Reveal>
            ))}
        </div>
    );
}

// ============================================================
// СТРАНИЦА
// ============================================================
export default function SeoPage() {
    const tr = useTr();

    return (
        <main className="mx-auto max-w-[1544px] space-y-28 overflow-x-clip bg-white px-5 pb-32 pt-28 font-sans text-neutral-900 sm:space-y-40 sm:px-10">

            {/* 01 / НАПРАВЛЕНИЯ */}
            <section className="space-y-14 sm:space-y-20">
                <SectionHeader num="01" label="Наши направления" as="h1">
                    {tr("SEO-оптимизация")} <span className="block text-neutral-300">{tr("от аудита до продвижения")}</span>
                </SectionHeader>

                <DirectionsCards />
            </section>

            {/* 02 / ЧТО ВХОДИТ В РАБОТУ */}
            <section className="space-y-14 sm:space-y-16">
                <Reveal>
                    <SectionHeader num="02" label="Что входит в работу">
                        {tr("Понятный объём работ")} <span className="block text-neutral-300">{tr("в каждом направлении")}</span>
                    </SectionHeader>
                </Reveal>
                <IncludesSection />
            </section>

            {/* 03 / РЕЗУЛЬТАТ И ОТЧЁТНОСТЬ */}
            <section className="space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="03" label="Результат и отчётность">
                        {tr("Прозрачно")} <span className="block text-neutral-300">{tr("на каждом этапе")}</span>
                    </SectionHeader>
                </Reveal>
                <ExtraBlocks />
            </section>

            {/* 04 / ГАРАНТИИ */}
            <section className="space-y-14 sm:space-y-16">
                <Reveal>
                    <SectionHeader num="04" label="Наши гарантии" />
                </Reveal>

                <div className="border-b border-neutral-200">
                    <Reveal>
                        <div className="group grid grid-cols-12 items-start gap-4 border-t border-neutral-200 py-10 sm:gap-6 sm:py-14">
                            <p className="col-span-12 text-[32px] font-semibold leading-[1.05] tracking-[-0.045em] text-neutral-950 sm:col-span-10 sm:text-5xl lg:text-[64px]">
                                {tr("Гарантия качества")}{" "}
                                <span className="text-neutral-300 transition-colors duration-500 group-hover:text-neutral-500">
                                    {tr("или 100% возврат средств")}
                                </span>
                            </p>
                            <div className="col-span-2 hidden justify-end pt-2 sm:flex">
                                <span
                                    className={`flex h-14 w-14 items-center justify-center rounded-full border border-neutral-200 text-neutral-950 transition-all duration-500 ${EASE} group-hover:-rotate-12 group-hover:border-neutral-950 group-hover:bg-neutral-950 group-hover:text-white`}
                                >
                                    <BadgeCheck size={22} strokeWidth={1.8} />
                                </span>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* ФИНАЛЬНЫЙ CTA */}
            <Reveal>
                <section className="relative overflow-hidden rounded-[32px] bg-neutral-950 px-6 py-10 text-white sm:px-12 sm:py-12">
                    <div aria-hidden className="absolute inset-0" style={gridLines("top right")} />

                    <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                        <div className="max-w-3xl space-y-3">
                            <h2 className="text-[32px] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:text-[56px]">
                                {tr("Обсудим SEO для вашего сайта")}
                            </h2>
                            <p className="max-w-md text-[15px] leading-relaxed text-neutral-400 sm:text-base">
                                {tr("Начнём с аудита и покажем, что можно улучшить.")}
                            </p>
                        </div>

                        <Link
                            href="/contacts"
                            className="group inline-flex w-full shrink-0 items-center justify-between gap-4 rounded-full bg-white py-2 pl-7 pr-2 font-mono text-sm font-bold uppercase tracking-wider text-neutral-950 transition-all duration-300 hover:bg-neutral-100 active:scale-95 sm:w-auto sm:justify-center"
                        >
                            <span>{tr("Обсудить SEO")}</span>
                            <span
                                className={`flex h-11 w-11 items-center justify-center rounded-full bg-neutral-950 text-white transition-transform duration-500 ${EASE} group-hover:rotate-45`}
                            >
                                <ArrowUpRight size={18} />
                            </span>
                        </Link>
                    </div>
                </section>
            </Reveal>
        </main>
    );
}
