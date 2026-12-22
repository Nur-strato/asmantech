"use client";

import React, { useEffect, useState } from "react";
import {
    ArrowRight,
    ArrowUpRight,
    BellRing,
    Check,
    Clock,
    Cloud,
    CreditCard,
    Gauge,
    KeyRound,
    LayoutGrid,
    MapPin,
    Plug,
    RefreshCw,
    ScanFace,
    ShieldCheck,
    Smartphone,
    Sparkles,
    Store,
    Tablet,
    WifiOff,
    type LucideIcon,
} from "lucide-react";
import { useTr } from "@/i18n/tr";
import { PromoStack } from "@/components/ui/promo-price";
import { LeadForm } from "../../seo-opt/shared";
import {
    EASE,
    FOCUS,
    gridLines,
    DOT_PATTERN,
    useInView,
    Reveal,
    appear,
    SectionHeader,
    AppleGlyph,
    Phone,
    IosScreen,
    BackLink,
    FeatureGridDark,
    ProcessGrid,
    FaqList,
    type Feature,
    type Step,
    type FaqItem,
} from "../mobile-shared";

/* ============================================================
   iOS APP DEVELOPMENT — /solutions/mobile-apps/ios
   ============================================================ */

const IOS_BLUE = "#0A84FF";
type VisualProps = { active: boolean };
const CARD = "rounded-[18px] bg-white p-4 text-neutral-900 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)] ring-1 ring-neutral-200";

// ============================================================
// 01 — HERO: iPad + iPhone
// ============================================================
function TabletFrame({ children, width, height }: { children: React.ReactNode; width: number; height: number }) {
    return (
        <div
            className="relative shrink-0 rounded-[30px] bg-neutral-900 p-[10px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.85)] ring-1 ring-white/10"
            style={{ width, height }}
        >
            <span className="absolute left-1/2 top-[4px] h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-neutral-600" />
            <div className="relative h-full overflow-hidden rounded-[21px] bg-white">{children}</div>
        </div>
    );
}

const SALES_PATH = "M0 58 C 25 54, 40 48, 60 46 S 100 30, 125 33 S 170 18, 195 14 S 225 8, 240 6";

function IpadScreen({ active }: VisualProps) {
    const tr = useTr();
    const nav = ["Обзор", "Заказы", "Клиенты", "Настройки"];
    const stats = [
        { label: "Заказы", value: "128" },
        { label: "Выручка", value: "312 400" },
        { label: "Клиенты", value: "86" },
    ];
    return (
        <div className="flex h-full bg-[#F2F2F7] text-neutral-900">
            <aside className="w-[118px] shrink-0 border-r border-neutral-200 bg-white/80 px-2.5 pt-5">
                <div className="px-1.5 text-[11px] font-bold tracking-tight">Your App</div>
                <ul className="mt-3 space-y-1">
                    {nav.map((n, i) => (
                        <li
                            key={n}
                            className={`rounded-lg px-2 py-1.5 text-[9.5px] font-medium ${i === 0 ? "text-white" : "text-neutral-600"}`}
                            style={i === 0 ? { background: IOS_BLUE } : undefined}
                        >
                            {tr(n)}
                        </li>
                    ))}
                </ul>
            </aside>
            <div className="min-w-0 flex-1 p-4">
                <div className="text-[17px] font-bold tracking-[-0.03em]">{tr("Обзор")}</div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                    {stats.map((s, i) => (
                        <div key={s.label} {...appear(active, 250 + i * 120)}>
                            <div className="rounded-xl bg-white p-2 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                                <div className="text-[8px] text-neutral-400">{tr(s.label)}</div>
                                <div className="mt-0.5 text-[13px] font-bold tabular-nums tracking-tight">{s.value}</div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-2.5 rounded-xl bg-white p-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                    <div className="text-[8.5px] font-semibold text-neutral-500">{tr("Продажи за месяц")}</div>
                    <svg viewBox="0 0 240 64" className="mt-1.5 h-[92px] w-full" preserveAspectRatio="none" aria-hidden>
                        <defs>
                            <linearGradient id="ios-ipad-fill" x1="0" x2="0" y1="0" y2="1">
                                <stop offset="0%" stopColor={IOS_BLUE} stopOpacity="0.22" />
                                <stop offset="100%" stopColor={IOS_BLUE} stopOpacity="0" />
                            </linearGradient>
                        </defs>
                        <path
                            d={`${SALES_PATH} L240 64 L0 64 Z`}
                            fill="url(#ios-ipad-fill)"
                            className={`transition-opacity duration-1000 motion-reduce:transition-none ${active ? "opacity-100" : "opacity-0"}`}
                            style={{ transitionDelay: active ? "700ms" : "0ms" }}
                        />
                        <path
                            d={SALES_PATH}
                            fill="none"
                            stroke={IOS_BLUE}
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
            </div>
        </div>
    );
}

function HeroVisual({ active }: VisualProps) {
    const tr = useTr();
    const at = (delay: number, left: number, top: number, from?: string) => {
        const a = appear(active, delay, from);
        return { className: a.className, style: { ...a.style, position: "absolute" as const, left, top } };
    };
    return (
        <div className="relative shrink-0" style={{ width: 600, height: 500 }}>
            <div {...at(100, 0, 50, "translate-y-6")}>
                <TabletFrame width={470} height={330}>
                    <IpadScreen active={active} />
                </TabletFrame>
            </div>
            <div {...at(0, 380, 40, "translate-y-6")}>
                <Phone width={210} height={430}>
                    <IosScreen active={active} />
                </Phone>
            </div>
            <div {...at(1000, 24, 408, "-translate-x-3")}>
                <span className="inline-flex items-center gap-2.5 rounded-2xl bg-white py-2 pl-2 pr-4 text-neutral-900 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.6)]">
                    <span className="grid h-8 w-8 place-items-center rounded-xl text-white" style={{ background: IOS_BLUE }}>
                        <ScanFace size={16} aria-hidden="true" />
                    </span>
                    <span>
                        <span className="block text-[12px] font-bold">{tr("Вход с Face ID")}</span>
                        <span className="block text-[10.5px] text-neutral-500">{tr("Без паролей и SMS")}</span>
                    </span>
                    <Check size={15} strokeWidth={3} className="ml-1 text-[#058447]" aria-hidden="true" />
                </span>
            </div>
        </div>
    );
}

function Hero() {
    const tr = useTr();
    const [visualRef, inView] = useInView<HTMLDivElement>(0.25);
    const chips: { icon: LucideIcon; label: string }[] = [
        { icon: Smartphone, label: "iPhone" },
        { icon: Tablet, label: "iPad" },
        { icon: Store, label: "App Store" },
    ];

    return (
        <section className="space-y-10 sm:space-y-12">
            <Reveal immediate>
                <BackLink href="/solutions/mobile-apps" label="Мобильные приложения" />
            </Reveal>

            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
                <Reveal immediate className="flex flex-col justify-center lg:col-span-6">
                    <span className="inline-flex w-fit items-center gap-2 rounded-full bg-neutral-100 py-1.5 pl-2.5 pr-3.5 text-[13px] font-semibold text-neutral-700 sm:text-[14px]">
                        <AppleGlyph size={14} />
                        iOS App Development
                    </span>

                    <h1 className="mt-6 text-[44px] font-semibold leading-[0.98] tracking-[-0.055em] text-neutral-950 min-[400px]:text-[48px] sm:text-[72px] lg:text-[60px] xl:text-[76px] 2xl:text-[88px]">
                        {tr("Разработка приложений")}{" "}
                        <span className="block">
                            <span className="text-neutral-300">{tr("для")} </span>
                            <span style={{ color: IOS_BLUE }}>{tr("iPhone и iPad")}</span>
                        </span>
                    </h1>

                    <p className="mt-6 max-w-[42ch] text-[19px] leading-[1.5] text-neutral-500 sm:text-[22px]">
                        {tr("Создаём в Бишкеке нативные приложения для iOS — быстрые, плавные и привычные пользователям Apple. От идеи до публикации в App Store.")}
                    </p>

                    <ul className="mt-8 flex flex-wrap gap-2">
                        {chips.map(({ icon: I, label }) => (
                            <li key={label} className="inline-flex items-center gap-2 rounded-full bg-white py-1 pl-1 pr-3.5 text-[14px] font-medium text-neutral-800 ring-1 ring-neutral-200">
                                <span className="grid h-7 w-7 place-items-center rounded-full bg-neutral-100 text-neutral-900">
                                    <I size={14} aria-hidden="true" />
                                </span>
                                {label}
                            </li>
                        ))}
                    </ul>

                    <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                        <a
                            href="#request"
                            className={`group inline-flex items-center justify-between gap-5 rounded-full bg-neutral-950 py-2 pl-7 pr-2 text-[15px] font-semibold tracking-tight text-white transition-all duration-300 hover:bg-neutral-800 active:scale-[0.98] sm:justify-center ${FOCUS}`}
                        >
                            <span>{tr("Обсудить проект")}</span>
                            <span className={`flex h-11 w-11 items-center justify-center rounded-full bg-white text-neutral-950 transition-transform duration-500 ${EASE} group-hover:rotate-45`}>
                                <ArrowUpRight size={18} aria-hidden="true" />
                            </span>
                        </a>
                        <a
                            href="#pricing"
                            className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-[15px] font-semibold text-neutral-700 ring-1 ring-neutral-200 transition-colors duration-300 hover:bg-neutral-50 hover:text-neutral-950 ${FOCUS}`}
                        >
                            {tr("Стоимость")}
                            <ArrowRight size={16} className={`transition-transform duration-500 ${EASE} group-hover:translate-x-1`} aria-hidden="true" />
                        </a>
                    </div>
                </Reveal>

                <Reveal immediate delay={120} className="lg:col-span-6">
                    <div
                        ref={visualRef}
                        className="relative flex h-[300px] items-center justify-center overflow-hidden rounded-[28px] bg-neutral-950 min-[420px]:h-[340px] sm:h-[480px] md:h-[560px] lg:h-full lg:min-h-[600px]"
                    >
                        <div aria-hidden className="absolute inset-0" style={gridLines("center")} />
                        <div aria-hidden className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0A84FF]/25 blur-[120px]" />
                        <div aria-hidden className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-violet-500/15 blur-[110px]" />
                        <div className="relative scale-[0.52] min-[420px]:scale-[0.6] sm:scale-[0.85] md:scale-100 lg:scale-[0.74] xl:scale-[0.92] 2xl:scale-100">
                            <HeroVisual active={inView} />
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}

// ============================================================
// 02 — WHY iOS: визуалы
// ============================================================

// Экосистема Apple вокруг вашего приложения
const ECOSYSTEM: { icon: LucideIcon; label: string }[] = [
    { icon: CreditCard, label: "Apple Pay" },
    { icon: KeyRound, label: "Sign in with Apple" },
    { icon: ScanFace, label: "Face ID" },
    { icon: LayoutGrid, label: "Виджеты" },
    { icon: Cloud, label: "iCloud" },
    { icon: BellRing, label: "Push-уведомления" },
];

function EcosystemVisual({ active }: VisualProps) {
    const tr = useTr();
    const chip = (item: (typeof ECOSYSTEM)[number], i: number, side: "left" | "right") => {
        const a = appear(active, 300 + i * 120, side === "left" ? "translate-x-3" : "-translate-x-3");
        const I = item.icon;
        return (
            <li key={item.label} className={`flex items-center gap-2 ${side === "right" ? "sm:flex-row-reverse" : ""} ${a.className}`} style={a.style}>
                <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white/[0.06] py-1.5 pl-1.5 pr-3.5 text-[12.5px] font-semibold text-white ring-1 ring-white/10">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-white/10 text-sky-300">
                        <I size={12} aria-hidden="true" />
                    </span>
                    {tr(item.label)}
                </span>
                <span className="hidden h-px w-8 bg-gradient-to-r from-white/0 via-white/25 to-white/0 sm:block" />
            </li>
        );
    };

    return (
        <div className="flex w-full flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-2">
            <ul className="order-2 grid grid-cols-2 gap-2 sm:order-1 sm:flex sm:flex-col sm:items-end sm:gap-3">
                {ECOSYSTEM.slice(0, 3).map((it, i) => chip(it, i, "left"))}
            </ul>
            <div className="relative order-1 shrink-0 sm:order-2">
                <span aria-hidden className="absolute inset-0 rounded-[26px] bg-[#0A84FF]/40 blur-2xl" />
                <span
                    className={`relative grid h-[88px] w-[88px] place-items-center rounded-[24px] bg-gradient-to-br from-[#0A84FF] to-[#5E5CE6] text-white shadow-[0_20px_40px_-12px_rgba(10,132,255,0.7)] transition-all duration-700 ${EASE} motion-reduce:transition-none ${
                        active ? "scale-100 opacity-100" : "scale-90 opacity-0"
                    }`}
                >
                    <Sparkles size={34} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span className="mt-2 block text-center font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">Your App</span>
            </div>
            <ul className="order-3 grid grid-cols-2 gap-2 sm:flex sm:flex-col sm:items-start sm:gap-3">
                {ECOSYSTEM.slice(3).map((it, i) => chip(it, i + 3, "right"))}
            </ul>
        </div>
    );
}

// Face ID: сканирование → вход выполнен
function FaceIdVisual({ active }: VisualProps) {
    const tr = useTr();
    const [done, setDone] = useState(false);
    useEffect(() => {
        if (!active) return;
        const t = setTimeout(() => setDone(true), 1200);
        return () => clearTimeout(t);
    }, [active]);

    return (
        <div className={`flex w-[230px] flex-col items-center py-6 ${CARD}`}>
            <span className="relative grid h-16 w-16 place-items-center">
                {!done && active && <span aria-hidden className="absolute inset-0 animate-ping rounded-2xl bg-[#0A84FF]/25 motion-reduce:animate-none" />}
                <span
                    className={`relative grid h-16 w-16 place-items-center rounded-2xl transition-colors duration-500 ${done ? "bg-[#E7F8EE] text-[#058447]" : "bg-sky-50"}`}
                    style={done ? undefined : { color: IOS_BLUE }}
                >
                    {done ? <Check size={28} strokeWidth={3} aria-hidden="true" /> : <ScanFace size={30} strokeWidth={1.6} aria-hidden="true" />}
                </span>
            </span>
            <div className="mt-4 text-[14px] font-bold">{done ? tr("Вход выполнен") : "Face ID"}</div>
            <div className="mt-0.5 text-[11px] text-neutral-500">{done ? tr("Добро пожаловать!") : tr("Посмотрите на экран")}</div>
        </div>
    );
}

// Apple Pay: оплата → оплачено
function ApplePayVisual({ active }: VisualProps) {
    const tr = useTr();
    const [paid, setPaid] = useState(false);
    useEffect(() => {
        if (!active) return;
        const t = setTimeout(() => setPaid(true), 1300);
        return () => clearTimeout(t);
    }, [active]);

    return (
        <div className={`w-[250px] ${CARD}`}>
            <div className="flex items-center gap-1 text-[15px] font-semibold">
                <AppleGlyph size={15} />
                Pay
            </div>
            <div className="mt-3 space-y-1.5 text-[11px]">
                <div className="flex justify-between rounded-lg bg-neutral-50 px-2.5 py-2 ring-1 ring-neutral-100">
                    <span className="text-neutral-500">{tr("Заказ #1024")}</span>
                    <span className="font-bold tabular-nums">4 200 {tr("сом")}</span>
                </div>
                <div className="flex justify-between rounded-lg bg-neutral-50 px-2.5 py-2 ring-1 ring-neutral-100">
                    <span className="text-neutral-500">{tr("Карта")}</span>
                    <span className="font-mono font-semibold">•••• 4821</span>
                </div>
            </div>
            <div
                className={`mt-3 flex items-center justify-center gap-1.5 rounded-full py-2 text-[11.5px] font-semibold text-white transition-colors duration-500 ${paid ? "bg-[#058447]" : "bg-neutral-950"}`}
            >
                {paid ? (
                    <>
                        <Check size={13} strokeWidth={3} aria-hidden="true" />
                        {tr("Оплачено")}
                    </>
                ) : (
                    <>
                        <ScanFace size={13} aria-hidden="true" />
                        {tr("Оплатить с Face ID")}
                    </>
                )}
            </div>
        </div>
    );
}

type Bento = { icon: LucideIcon; title: string; text: string; Visual: React.ComponentType<VisualProps>; span: string; dark: boolean };

const WHY_BENTO: Bento[] = [
    {
        icon: Sparkles,
        title: "Экосистема Apple",
        text: "Приложение работает с Apple Pay, Face ID, виджетами, iCloud и уведомлениями — пользователи получают привычный и цельный опыт.",
        Visual: EcosystemVisual,
        span: "lg:col-span-12",
        dark: true,
    },
    {
        icon: ShieldCheck,
        title: "Безопасность",
        text: "Защита данных на уровне системы, вход и подтверждение действий через Face ID и Touch ID.",
        Visual: FaceIdVisual,
        span: "lg:col-span-6",
        dark: false,
    },
    {
        icon: CreditCard,
        title: "Удобная оплата",
        text: "Пользователи iOS привыкли платить в приложениях — Apple Pay и подписки делают покупку быстрой.",
        Visual: ApplePayVisual,
        span: "lg:col-span-6",
        dark: false,
    },
];

const WHY_SMALL: Feature[] = [
    { icon: Gauge, title: "Высокая производительность", text: "Нативный код работает быстро и плавно на актуальных iPhone и iPad." },
    { icon: RefreshCw, title: "Актуальные версии iOS", text: "Пользователи быстро обновляют iOS — можно сразу использовать новые возможности системы." },
    { icon: Store, title: "Доверие к App Store", text: "Каждое приложение проходит проверку Apple перед публикацией." },
];

function BentoCard({ item }: { item: Bento }) {
    const tr = useTr();
    const [visualRef, inView] = useInView<HTMLDivElement>(0.4);
    const { icon: Icon, title, text, Visual, dark } = item;

    if (dark) {
        return (
            <article className="relative h-full overflow-hidden rounded-[28px] bg-neutral-950 p-2 text-white">
                <div className="grid items-stretch gap-2 lg:grid-cols-12">
                    <div className="flex flex-col justify-between gap-10 p-5 sm:p-8 lg:col-span-5">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-sky-300">
                            <Icon size={19} strokeWidth={2} aria-hidden="true" />
                        </span>
                        <div className="space-y-3">
                            <h3 className="text-[28px] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-[36px]">{tr(title)}</h3>
                            <p className="max-w-md text-[16px] leading-relaxed text-neutral-400 sm:text-[17px]">{tr(text)}</p>
                        </div>
                    </div>
                    <div
                        ref={visualRef}
                        className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.03] px-4 py-10 sm:min-h-[340px] lg:col-span-7"
                    >
                        <div aria-hidden className="absolute inset-0" style={gridLines("50% 50%")} />
                        <div aria-hidden className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0A84FF]/20 blur-[100px]" />
                        <div className="relative flex w-full justify-center">
                            <Visual active={inView} />
                        </div>
                    </div>
                </div>
            </article>
        );
    }

    return (
        <article className="group flex h-full flex-col rounded-[28px] border border-neutral-200/80 bg-neutral-50/70 p-2 transition-colors duration-300 hover:border-neutral-300">
            <div ref={visualRef} className="relative flex h-[270px] items-center justify-center overflow-hidden rounded-[22px] border border-neutral-200/70 bg-white sm:h-[300px]">
                <div aria-hidden className="absolute inset-0" style={DOT_PATTERN} />
                <div className="relative flex w-full justify-center px-5">
                    <Visual active={inView} />
                </div>
            </div>
            <div className="flex flex-1 items-end justify-between gap-6 p-5 sm:p-7">
                <div className="max-w-md space-y-1.5">
                    <h3 className="text-2xl font-semibold tracking-[-0.03em] text-neutral-950 sm:text-[28px]">{tr(title)}</h3>
                    <p className="text-[15px] leading-relaxed text-neutral-500 sm:text-base">{tr(text)}</p>
                </div>
                <span
                    className={`hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white transition-transform duration-500 ${EASE} group-hover:-rotate-12 sm:flex`}
                    style={{ color: IOS_BLUE }}
                >
                    <Icon size={19} strokeWidth={2} aria-hidden="true" />
                </span>
            </div>
        </article>
    );
}

// ============================================================
// 03 — APP FEATURES
// ============================================================
const FEATURES: Feature[] = [
    { icon: ScanFace, title: "Sign in with Apple и Face ID", text: "Быстрый и безопасный вход без паролей." },
    { icon: CreditCard, title: "Apple Pay и подписки", text: "Оплата в одно касание и встроенные покупки через App Store." },
    { icon: BellRing, title: "Push-уведомления", text: "Сообщения о заказах, акциях и важных событиях." },
    { icon: LayoutGrid, title: "Виджеты", text: "Важная информация прямо на экране «Домой»." },
    { icon: MapPin, title: "Геолокация и карты", text: "Apple Maps, адреса, маршруты и поиск ближайших точек." },
    { icon: WifiOff, title: "Офлайн-режим", text: "Приложение работает без интернета и синхронизирует данные позже." },
    { icon: Cloud, title: "Синхронизация через iCloud", text: "Данные пользователя доступны на всех его устройствах Apple." },
    { icon: Plug, title: "API и интеграции", text: "CRM, платёжные системы и ваши внутренние сервисы." },
];

// ============================================================
// 04 — TECHNOLOGIES: визуалы
// ============================================================
type TokKind = "k" | "t" | "s" | "f" | "p";
type Tok = [string, TokKind];
const TOK: Record<TokKind, string> = {
    k: "text-[#FF7AB2]", // ключевые слова
    t: "text-[#6BDFFF]", // типы
    s: "text-[#FF8170]", // строки
    f: "text-[#67B7A4]", // функции
    p: "text-neutral-200", // остальное
};

function CodeBlock({ lines, active, title }: { lines: Tok[][]; active: boolean; title: string }) {
    return (
        <div className="w-full max-w-[380px] overflow-hidden rounded-[14px] bg-[#1F1F24] text-left shadow-[0_30px_60px_-24px_rgba(0,0,0,0.7)] ring-1 ring-white/10">
            <div className="flex items-center gap-1.5 border-b border-white/10 px-3.5 py-2.5">
                {["bg-[#FF5F57]", "bg-[#FEBC2E]", "bg-[#28C840]"].map((c) => (
                    <span key={c} className={`h-2.5 w-2.5 rounded-full ${c}`} />
                ))}
                <span className="ml-2 font-mono text-[10px] text-neutral-500">{title}</span>
            </div>
            <pre className="overflow-hidden px-3.5 py-3.5 font-mono text-[9.5px] leading-[1.75] min-[400px]:text-[10.5px] sm:px-4 sm:text-[11.5px]">
                {lines.map((ln, i) => {
                    const a = appear(active, 150 + i * 90, "-translate-x-1.5");
                    return (
                        <div key={i} className={a.className} style={a.style}>
                            {ln.length ? ln.map(([t, k], j) => <span key={j} className={TOK[k]}>{t}</span>) : " "}
                        </div>
                    );
                })}
            </pre>
        </div>
    );
}

const SWIFT_CODE: Tok[][] = [
    [["struct ", "k"], ["Order", "t"], [": ", "p"], ["Codable", "t"], [" {", "p"]],
    [["    let ", "k"], ["id", "p"], [": ", "p"], ["Int", "t"]],
    [["    let ", "k"], ["total", "p"], [": ", "p"], ["Decimal", "t"]],
    [["}", "p"]],
    [],
    [["func ", "k"], ["loadOrders", "f"], ["() ", "p"], ["async throws ", "k"], ["-> [", "p"], ["Order", "t"], ["] {", "p"]],
    [["    try await ", "k"], ["api", "p"], [".", "p"], ["get", "f"], ["(", "p"], ['"/orders"', "s"], [")", "p"]],
    [["}", "p"]],
];

const SWIFTUI_CODE: Tok[][] = [
    [["Button", "t"], ["(", "p"], ['"Оформить заказ"', "s"], [") {", "p"]],
    [["    cart", "p"], [".", "p"], ["checkout", "f"], ["()", "p"]],
    [["}", "p"]],
    [[".", "p"], ["buttonStyle", "f"], ["(.", "p"], ["borderedProminent", "p"], [")", "p"]],
];

function SwiftVisual({ active }: VisualProps) {
    return <CodeBlock lines={SWIFT_CODE} active={active} title="Order.swift" />;
}

function SwiftUIVisual({ active }: VisualProps) {
    const tr = useTr();
    const swiftUiCode: Tok[][] = [
        [["Button", "t"], ["(", "p"], [`"${tr("Оформить заказ")}"`, "s"], [") {", "p"]],
        ...SWIFTUI_CODE.slice(1),
    ];
    return (
        <div className="flex w-full flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <div className="w-full max-w-[290px]">
                <CodeBlock lines={swiftUiCode} active={active} title="CartView.swift" />
            </div>
            <ArrowRight size={18} className="shrink-0 rotate-90 text-neutral-400 sm:rotate-0" aria-hidden="true" />
            <div className="w-[150px] rounded-[18px] bg-[#F2F2F7] p-3 ring-1 ring-neutral-200">
                <div className="h-1.5 w-1/2 rounded-full bg-neutral-300" />
                <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-neutral-200" />
                <span
                    className={`mt-4 block rounded-full py-2 text-center text-[10.5px] font-semibold text-white transition-transform duration-300 motion-reduce:transition-none ${active ? "scale-100" : "scale-95"}`}
                    style={{ background: IOS_BLUE, transitionDelay: active ? "700ms" : "0ms" }}
                >
                    {tr("Оформить заказ")}
                </span>
            </div>
        </div>
    );
}

// UIKit: «разобранная» иерархия представлений
function UIKitVisual({ active }: VisualProps) {
    const layers = [
        { label: "UIWindow", cls: "bg-white ring-neutral-200 text-neutral-400" },
        { label: "UINavigationController", cls: "bg-sky-50 ring-sky-200 text-sky-500" },
        { label: "UIViewController", cls: "bg-sky-100 ring-sky-300 text-sky-600" },
        { label: "UIView", cls: "bg-[#0A84FF] ring-[#0A84FF] text-white" },
    ];
    return (
        <div className="relative h-[200px] w-[260px]" style={{ perspective: 1000 }}>
            <div className="absolute inset-0" style={{ transform: "rotateX(55deg) rotateZ(-38deg)", transformStyle: "preserve-3d" }}>
                {layers.map((l, i) => (
                    <div
                        key={l.label}
                        className={`absolute left-[40px] top-[30px] flex h-[130px] w-[180px] items-end rounded-2xl p-3 font-mono text-[10px] font-semibold shadow-[0_10px_30px_-12px_rgba(0,0,0,0.25)] ring-1 transition-transform duration-1000 ${EASE} motion-reduce:transition-none ${l.cls}`}
                        style={{ transform: `translateZ(${active ? i * 34 : 0}px)`, transitionDelay: active ? `${i * 120}ms` : "0ms" }}
                    >
                        {l.label}
                    </div>
                ))}
            </div>
        </div>
    );
}

// APIs: системные фреймворки Apple и интеграции
const APIS = ["MapKit", "StoreKit", "CloudKit", "HealthKit", "WidgetKit", "Core Location", "AVFoundation", "Push Notifications", "Sign in with Apple", "REST API"];

function ApisVisual({ active }: VisualProps) {
    return (
        <ul className="flex max-w-[440px] flex-wrap justify-center gap-2">
            {APIS.map((name, i) => {
                const a = appear(active, 150 + i * 70, "translate-y-1.5");
                const accent = name === "REST API";
                return (
                    <li
                        key={name}
                        className={`${a.className} rounded-full px-3.5 py-2 font-mono text-[11.5px] font-semibold ring-1 ${
                            accent ? "bg-emerald-400/15 text-emerald-300 ring-emerald-400/30" : "bg-white/[0.06] text-neutral-200 ring-white/10"
                        }`}
                        style={a.style}
                    >
                        {name}
                    </li>
                );
            })}
        </ul>
    );
}

const TECH: { name: string; tag: string; text: string; dark: boolean; span: string; Visual: React.ComponentType<VisualProps> }[] = [
    {
        name: "Swift",
        tag: "Язык программирования",
        text: "Современный язык Apple — быстрый, безопасный и выразительный. Основной язык нативной разработки под iOS.",
        dark: true,
        span: "lg:col-span-7",
        Visual: SwiftVisual,
    },
    {
        name: "SwiftUI",
        tag: "Интерфейсы",
        text: "Декларативный фреймворк для современных интерфейсов: меньше кода, тёмная тема и виджеты из коробки.",
        dark: false,
        span: "lg:col-span-5",
        Visual: SwiftUIVisual,
    },
    {
        name: "UIKit",
        tag: "Интерфейсы",
        text: "Проверенный фреймворк для сложных экранов, кастомных анимаций и поддержки предыдущих версий iOS.",
        dark: false,
        span: "lg:col-span-5",
        Visual: UIKitVisual,
    },
    {
        name: "APIs",
        tag: "Интеграции",
        text: "Системные возможности Apple — карты, покупки, iCloud, здоровье, виджеты — и интеграции с вашими сервисами через REST API.",
        dark: true,
        span: "lg:col-span-7",
        Visual: ApisVisual,
    },
];

function TechCard({ item }: { item: (typeof TECH)[number] }) {
    const tr = useTr();
    const [visualRef, inView] = useInView<HTMLDivElement>(0.35);
    const { name, tag, text, dark, Visual } = item;

    return (
        <article className={`flex h-full flex-col rounded-[28px] p-2 ${dark ? "bg-neutral-950 text-white" : "border border-neutral-200/80 bg-neutral-50/70"}`}>
            <div
                ref={visualRef}
                className={`relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-[22px] px-5 py-8 ${
                    dark ? "border border-white/10 bg-white/[0.03]" : "border border-neutral-200/70 bg-white"
                }`}
            >
                {dark ? (
                    <>
                        <div aria-hidden className="absolute inset-0" style={gridLines("center")} />
                        <div aria-hidden className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0A84FF]/20 blur-[100px]" />
                    </>
                ) : (
                    <div aria-hidden className="absolute inset-0" style={DOT_PATTERN} />
                )}
                <div className="relative flex w-full justify-center">
                    <Visual active={inView} />
                </div>
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-7">
                <span className={`font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] ${dark ? "text-neutral-500" : "text-neutral-400"}`}>{tr(tag)}</span>
                <h3 className={`mt-2 text-[30px] font-semibold leading-none tracking-[-0.04em] sm:text-[36px] ${dark ? "text-white" : "text-neutral-950"}`}>{name}</h3>
                <p className={`mt-3 max-w-[52ch] text-[15px] leading-relaxed sm:text-[16px] ${dark ? "text-neutral-400" : "text-neutral-500"}`}>{tr(text)}</p>
            </div>
        </article>
    );
}

// ============================================================
// 05 — DEVELOPMENT PROCESS
// ============================================================
const STEPS: Step[] = [
    { title: "Обсуждение и аналитика", text: "Разбираем идею, аудиторию, функции и цели приложения." },
    { title: "Прототип и дизайн", text: "Проектируем экраны по рекомендациям Apple Human Interface Guidelines." },
    { title: "Разработка", text: "Пишем приложение на Swift и подключаем нужные интеграции." },
    { title: "Тестирование", text: "Проверяем на разных iPhone и iPad, в том числе через TestFlight." },
    { title: "Публикация в App Store", text: "Готовим приложение к проверке Apple и публикуем его." },
    { title: "Поддержка и развитие", text: "Обновляем приложение под новые версии iOS и добавляем функции." },
];

// ============================================================
// 06 — PRICING
// ============================================================
/* price — цена в сомах; from: true — показываем «от» перед ценой */
type Tier = { name: string; text: string; price: string; from?: boolean; term: string; features: string[]; dark?: boolean };

const TIERS: Tier[] = [
    {
        name: "Basic",
        text: "Для запуска идеи и проверки спроса.",
        price: "139 000",
        term: "4 недели",
        features: ["Ключевые экраны и навигация", "Дизайн по Human Interface Guidelines", "Push-уведомления", "Публикация в App Store"],
    },
    {
        name: "Standard",
        text: "Для полноценного продукта с личным кабинетом и оплатой.",
        price: "269 000",
        term: "6 недель",
        dark: true,
        features: ["Всё из Basic", "Авторизация и личный кабинет", "Онлайн-оплата и Apple Pay", "Интеграция с CRM или вашим API", "Административная панель"],
    },
    {
        name: "Advanced",
        text: "Для сложных сервисов с нестандартной логикой.",
        price: "490 000",
        from: true,
        term: "от 8 недель",
        features: ["Всё из Standard", "Сложная бизнес-логика и офлайн-режим", "Виджеты, iCloud и системные интеграции", "Кастомные анимации", "Адаптация под iPad"],
    },
];

function Pricing() {
    const tr = useTr();
    return (
        <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-3">
            {TIERS.map((t, i) => (
                <Reveal key={t.name} delay={i * 100} className="h-full">
                    <article
                        className={`relative flex h-full flex-col overflow-hidden rounded-[28px] p-7 sm:p-9 ${
                            t.dark ? "bg-neutral-950 text-white" : "border border-neutral-200/80 bg-white text-neutral-950"
                        }`}
                    >
                        {t.dark && (
                            <>
                                <div aria-hidden className="absolute inset-0" style={gridLines("top right")} />
                                <div aria-hidden className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#0A84FF]/30 blur-[100px]" />
                            </>
                        )}
                        <div className="relative flex items-center justify-between">
                            <span className={`font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] ${t.dark ? "text-neutral-400" : "text-neutral-400"}`}>
                                {tr("Пакет")} {String(i + 1).padStart(2, "0")}
                            </span>
                            <AppleGlyph size={16} />
                        </div>
                        <h3 className="relative mt-8 text-[30px] font-semibold leading-none tracking-[-0.04em] sm:text-[36px]">{t.name}</h3>
                        <p className={`relative mt-3 text-[15px] leading-relaxed lg:min-h-[3.25em] ${t.dark ? "text-neutral-400" : "text-neutral-500"}`}>{tr(t.text)}</p>

                        <div className={`relative mt-8 border-t pt-6 ${t.dark ? "border-white/10" : "border-neutral-200"}`}>
                            <div className={`font-mono text-[10px] font-semibold uppercase tracking-widest ${t.dark ? "text-neutral-500" : "text-neutral-400"}`}>{tr("Стоимость")}</div>
                            {/* Акция −50% до 31 декабря: старая цена зачёркнута, ниже новая */}
                            <PromoStack
                                price={`${t.from ? `${tr("от")} ` : ""}${t.price} ${tr("сом")}`}
                                dark={t.dark}
                                className="mt-2"
                                newClassName="text-[36px] leading-none tracking-[-0.045em] sm:text-[42px]"
                            />
                            <div className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-semibold ${t.dark ? "bg-white/10 text-neutral-200" : "bg-neutral-100 text-neutral-700"}`}>
                                <Clock size={13} aria-hidden="true" />
                                {tr("Срок")}: {tr(t.term)}
                            </div>
                        </div>

                        <ul className="relative mt-7 space-y-3">
                            {t.features.map((f, j) => (
                                <li key={f} className={`flex items-start gap-3 text-[15px] leading-snug ${t.dark ? "text-neutral-200" : "text-neutral-700"} ${j === 0 && i > 0 ? "font-semibold" : ""}`}>
                                    <span
                                        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${t.dark ? "bg-white/10 text-sky-300" : "bg-sky-50"}`}
                                        style={t.dark ? undefined : { color: IOS_BLUE }}
                                    >
                                        <Check size={11} strokeWidth={3.5} aria-hidden="true" />
                                    </span>
                                    {tr(f)}
                                </li>
                            ))}
                        </ul>

                        <div className="relative mt-auto pt-9">
                            <a
                                href="#request"
                                className={`group inline-flex w-full items-center justify-between rounded-full py-2 pl-6 pr-2 text-[15px] font-semibold transition-colors duration-300 ${FOCUS} ${
                                    t.dark ? "bg-white text-neutral-950 hover:bg-neutral-100 focus-visible:ring-offset-neutral-950" : "bg-neutral-950 text-white hover:bg-neutral-800"
                                }`}
                            >
                                {tr("Обсудить проект")}
                                <span
                                    className={`flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-500 ${EASE} group-hover:rotate-45 ${
                                        t.dark ? "bg-neutral-950 text-white" : "bg-white text-neutral-950"
                                    }`}
                                >
                                    <ArrowUpRight size={17} aria-hidden="true" />
                                </span>
                            </a>
                        </div>
                    </article>
                </Reveal>
            ))}
        </div>
    );
}

// ============================================================
// 07 — FAQ
// ============================================================
const FAQ: FaqItem[] = [
    {
        q: "Сколько стоит разработка iOS-приложения?",
        a: "Basic — 139 000 сом, Standard — 269 000 сом, Advanced — от 490 000 сом. До 31 декабря скидка 50%: Basic — 69 500 сом, Standard — 134 500 сом, Advanced — от 245 000 сом. Итоговая стоимость зависит от экранов, функций и интеграций — точную сумму назовём после оценки проекта.",
    },
    { q: "Сколько времени занимает разработка?", a: "Basic — 4 недели, Standard — 6 недель, Advanced — от 8 недель. Точный срок назовём после планирования проекта." },
    { q: "Вы публикуете приложение в App Store?", a: "Да. Подготовим приложение к проверке Apple и опубликуем его в App Store." },
    {
        q: "Нужен ли аккаунт разработчика Apple?",
        a: "Да, для публикации нужен аккаунт в Apple Developer Program. Лучше оформить его на вашу компанию — тогда приложение будет принадлежать вам.",
    },
    { q: "Будет ли приложение работать на iPad?", a: "Да, при необходимости адаптируем интерфейс под iPad — с учётом большого экрана и многозадачности." },
    { q: "Можно ли потом сделать версию для Android?", a: "Да. Разработаем нативное Android-приложение или предложим кроссплатформенный вариант." },
    { q: "Есть ли гарантия на работу?", a: "Да. Гарантия качества или 100% возврат средств." },
];

// ============================================================
// СТРАНИЦА
// ============================================================
export default function IosAppDevelopmentPage() {
    const tr = useTr();

    return (
        <main className="mx-auto max-w-[1544px] space-y-28 overflow-x-clip bg-white px-5 pb-32 pt-28 font-sans text-neutral-900 sm:space-y-40 sm:px-10">
            {/* 01 / HERO */}
            <Hero />

            {/* 02 / WHY iOS */}
            <section className="space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="02" label="Почему iOS">
                        {tr("Экосистема Apple")} <span className="block text-neutral-300">{tr("работает на ваш бизнес")}</span>
                    </SectionHeader>
                </Reveal>
                <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12">
                    {WHY_BENTO.map((item, i) => (
                        <Reveal key={item.title} delay={i === 2 ? 100 : 0} className={item.span}>
                            <BentoCard item={item} />
                        </Reveal>
                    ))}
                </div>
                <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3">
                    {WHY_SMALL.map(({ icon: Icon, title, text }, i) => (
                        <Reveal key={title} delay={i * 100} className="h-full">
                            <article className="h-full rounded-[28px] border border-neutral-200/80 bg-white p-7 sm:p-8">
                                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50" style={{ color: IOS_BLUE }}>
                                    <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
                                </span>
                                <h3 className="mt-8 text-[20px] font-semibold leading-tight tracking-[-0.025em] text-neutral-950 sm:text-[22px]">{tr(title)}</h3>
                                <p className="mt-2 text-[15px] leading-relaxed text-neutral-500">{tr(text)}</p>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* 03 / APP FEATURES */}
            <section className="space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="03" label="Возможности приложений">
                        {tr("Всё лучшее из iOS")} <span className="block text-neutral-300">{tr("в вашем приложении")}</span>
                    </SectionHeader>
                </Reveal>
                <Reveal>
                    <FeatureGridDark items={FEATURES} cols="lg:grid-cols-4" accent="text-sky-300 group-hover:bg-sky-300" />
                </Reveal>
            </section>

            {/* 04 / TECHNOLOGIES */}
            <section className="space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="04" label="Технологии">
                        Swift, SwiftUI, <span className="block text-neutral-300">{tr("UIKit и API Apple")}</span>
                    </SectionHeader>
                </Reveal>
                <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12">
                    {TECH.map((t, i) => (
                        <Reveal key={t.name} delay={i % 2 ? 100 : 0} className={t.span}>
                            <TechCard item={t} />
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* 05 / DEVELOPMENT PROCESS */}
            <section className="space-y-14 sm:space-y-16">
                <Reveal>
                    <SectionHeader num="05" label="Этапы разработки">
                        {tr("От идеи")} <span className="block text-neutral-300">{tr("до App Store")}</span>
                    </SectionHeader>
                </Reveal>
                <Reveal>
                    <ProcessGrid steps={STEPS} />
                </Reveal>
            </section>

            {/* 06 / PRICING */}
            <section id="pricing" className="scroll-mt-28 space-y-14 sm:space-y-16">
                <Reveal>
                    <SectionHeader num="06" label="Стоимость">
                        {tr("Три пакета")} <span className="block text-neutral-300">{tr("под разные задачи")}</span>
                    </SectionHeader>
                </Reveal>
                <Pricing />
            </section>

            {/* 07 / FAQ */}
            <section className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
                <Reveal className="lg:col-span-4">
                    <div className="lg:sticky lg:top-28">
                        <SectionHeader num="07" label="FAQ">
                            {tr("Частые")} <span className="block text-neutral-300">{tr("вопросы")}</span>
                        </SectionHeader>
                    </div>
                </Reveal>
                <Reveal className="lg:col-span-8">
                    <FaqList items={FAQ} idPrefix="ios-faq" />
                </Reveal>
            </section>

            {/* 08 / LET'S TALK — форма заявки */}
            <Reveal>
                <LeadForm
                    id="request"
                    service="mobile-ios"
                    serviceTitle="iOS App Development"
                    title="Обсудим ваше iOS-приложение"
                    text="Расскажите о проекте — поможем определить функции, сроки и бюджет."
                    points={["Гарантия качества или 100% возврат средств", "Публикация в App Store"]}
                />
            </Reveal>
        </main>
    );
}
