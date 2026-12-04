"use client";

import React from "react";
import { Link } from "@/i18n/navigation";
import {
    ArrowRight,
    ArrowUpRight,
    BarChart3,
    BellRing,
    Building2,
    CalendarCheck,
    Check,
    Clock,
    CreditCard,
    GraduationCap,
    Home,
    KeyRound,
    LayoutDashboard,
    MapPin,
    Plug,
    Search,
    ShoppingBag,
    Sparkles,
    UserRound,
    Wallet,
    type LucideIcon,
} from "lucide-react";
import { useTr } from "@/i18n/tr";
import { useLocale } from "next-intl";
import { PromoOldPrice, PromoPrice, PromoTag, halfPrice } from "@/components/ui/promo-price";
import { LeadForm } from "../seo-opt/shared";
import {
    EASE,
    FOCUS,
    gridLines,
    DOT_PATTERN,
    useInView,
    Reveal,
    appear,
    SectionHeader,
    PlatformLogo,
    Phone,
    StatusBar,
    TabBar,
    IosScreen,
    AndroidScreen,
    FeatureGridDark,
    ProcessGrid,
    FaqList,
    IOS_ACCENT,
    ANDROID_ACCENT,
    CROSS_ACCENT,
    type Platform,
    type FaqItem,
    type Feature,
    type Step,
} from "./mobile-shared";

// ============================================================
// ЭКРАНЫ ПРИЛОЖЕНИЙ
// ============================================================
const PRODUCTS = [
    { tone: "from-amber-200 to-orange-300", price: "2 490" },
    { tone: "from-sky-200 to-indigo-300", price: "3 900" },
    { tone: "from-rose-200 to-pink-300", price: "1 790" },
    { tone: "from-lime-200 to-emerald-300", price: "4 200" },
];

// Магазин (hero, передний телефон)
function ShopScreen({ active }: { active: boolean }) {
    const tr = useTr();
    return (
        <div className="flex h-full flex-col bg-white text-neutral-900">
            <StatusBar />
            <div className="px-4 pt-6">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="text-[9px] text-neutral-400">{tr("Добрый день")}</div>
                        <div className="text-[16px] font-bold tracking-tight">{tr("Магазин")}</div>
                    </div>
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-neutral-100">
                        <Search size={13} aria-hidden="true" />
                    </span>
                </div>

                <div className="mt-3 rounded-2xl bg-gradient-to-br from-[#058447] to-emerald-400 p-3 text-white">
                    <div className="font-mono text-[7.5px] uppercase tracking-[0.18em] opacity-80">{tr("Новинки")}</div>
                    <div className="mt-1 text-[13px] font-bold leading-tight">{tr("Новая коллекция")}</div>
                    <span className="mt-2 inline-block rounded-full bg-white px-2 py-0.5 text-[8px] font-bold text-[#058447]">{tr("Смотреть")}</span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                    {PRODUCTS.map((p, i) => (
                        <div key={p.price} {...appear(active, 300 + i * 120)}>
                            <div className="rounded-xl bg-neutral-50 p-1.5 ring-1 ring-neutral-100">
                                <div className={`h-[52px] rounded-lg bg-gradient-to-br ${p.tone}`} />
                                <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-neutral-200" />
                                <div className="mt-1 text-[9px] font-bold tabular-nums">
                                    {p.price} {tr("сом")}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <TabBar icons={[Home, Search, ShoppingBag, UserRound]} />
        </div>
    );
}

// Аналитика (hero, задний телефон, тёмная тема)
const REVENUE_BARS = [38, 52, 44, 63, 58, 74, 90];

function AnalyticsScreen({ active }: { active: boolean }) {
    const tr = useTr();
    return (
        <div className="flex h-full flex-col bg-[#0B0F17] text-white">
            <StatusBar dark />
            <div className="px-4 pt-6">
                <div className="text-[9px] text-neutral-400">{tr("Выручка за неделю")}</div>
                <div className="mt-1 flex items-end gap-2">
                    <span className="text-[22px] font-bold leading-none tracking-tight tabular-nums">184 300</span>
                    <span className="pb-0.5 text-[9px] text-neutral-400">{tr("сом")}</span>
                </div>
                <span className="mt-2 inline-flex rounded-full bg-emerald-400/15 px-2 py-0.5 text-[8.5px] font-semibold text-emerald-300">+12%</span>

                <div className="mt-4 flex h-[92px] items-end gap-1.5 rounded-xl bg-white/[0.04] p-2 ring-1 ring-white/10">
                    {REVENUE_BARS.map((h, i) => (
                        <span
                            key={i}
                            className={`flex-1 origin-bottom rounded-[3px] transition-transform duration-700 ${EASE} motion-reduce:transition-none ${
                                i === REVENUE_BARS.length - 1 ? "bg-emerald-400" : "bg-white/20"
                            }`}
                            style={{ height: `${h}%`, transform: active ? "scaleY(1)" : "scaleY(0)", transitionDelay: active ? `${200 + i * 80}ms` : "0ms" }}
                        />
                    ))}
                </div>

                <div className="mt-3 space-y-1.5">
                    {["Заказы", "Новые клиенты", "Средний чек"].map((r) => (
                        <div key={r} className="flex items-center gap-2 rounded-lg bg-white/[0.04] px-2.5 py-2 ring-1 ring-white/10">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            <span className="flex-1 text-[9px] text-neutral-300">{tr(r)}</span>
                            <span className="h-1.5 w-8 rounded-full bg-white/15" />
                        </div>
                    ))}
                </div>
            </div>
            <TabBar icons={[BarChart3, Wallet, BellRing, UserRound]} accent="text-emerald-400" dark />
        </div>
    );
}

// Android: верхняя панель, чипы, плавающая кнопка

// Кроссплатформа: один и тот же экран профиля
function ProfileScreen({ accent }: { accent: string }) {
    const tr = useTr();
    return (
        <div className="flex h-full flex-col bg-white text-neutral-900">
            <StatusBar />
            <div className="flex flex-col items-center px-3 pt-6">
                <span className={`h-11 w-11 rounded-full bg-gradient-to-br ${accent}`} />
                <span className="mt-2 h-1.5 w-16 rounded-full bg-neutral-300" />
                <span className="mt-1.5 h-1.5 w-10 rounded-full bg-neutral-200" />
                <div className="mt-3 grid w-full grid-cols-3 gap-1">
                    {["12", "48", "3"].map((v) => (
                        <div key={v} className="rounded-lg bg-neutral-50 py-1.5 text-center ring-1 ring-neutral-100">
                            <div className="text-[10px] font-bold tabular-nums">{v}</div>
                            <div className="mx-auto mt-1 h-1 w-6 rounded-full bg-neutral-200" />
                        </div>
                    ))}
                </div>
                <span className="mt-3 w-full rounded-full bg-neutral-950 py-1.5 text-center text-[8.5px] font-semibold text-white">{tr("Редактировать")}</span>
            </div>
        </div>
    );
}

// ============================================================
// HERO
// ============================================================
function HeroVisual({ active }: { active: boolean }) {
    const tr = useTr();
    return (
        <div className="relative shrink-0" style={{ width: 560, height: 520 }}>
            {/* задний телефон — аналитика */}
            <div {...appear(active, 150, "translate-y-6")} style={{ ...appear(active, 150).style, position: "absolute", left: 30, top: 50 }}>
                <Phone width={220} height={440} className="-rotate-6">
                    <AnalyticsScreen active={active} />
                </Phone>
            </div>

            {/* передний телефон — магазин */}
            <div {...appear(active, 0, "translate-y-6")} style={{ ...appear(active, 0).style, position: "absolute", left: 220, top: 20 }}>
                <Phone width={240} height={480}>
                    <ShopScreen active={active} />
                </Phone>
            </div>

            {/* push-уведомление */}
            <div {...appear(active, 900, "-translate-y-3")} style={{ ...appear(active, 900).style, position: "absolute", left: 330, top: 318, width: 230 }}>
                <div className="rounded-2xl bg-white/95 p-3 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.6)] ring-1 ring-black/5 backdrop-blur">
                    <div className="flex items-center gap-2">
                        <span className="grid h-6 w-6 place-items-center rounded-[7px] bg-[#058447] text-white">
                            <ShoppingBag size={12} aria-hidden="true" />
                        </span>
                        <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-neutral-500">Your App</span>
                        <span className="ml-auto text-[9px] text-neutral-400">{tr("сейчас")}</span>
                    </div>
                    <div className="mt-1.5 text-[12px] font-bold text-neutral-900">{tr("Новый заказ #1024")}</div>
                    <div className="text-[10.5px] text-neutral-500">{tr("Оплата 2 490 сом прошла успешно")}</div>
                </div>
            </div>

            {/* чип оплаты */}
            <div {...appear(active, 1200, "translate-x-[-12px]")} style={{ ...appear(active, 1200).style, position: "absolute", left: 0, top: 452 }}>
                <span className="inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-3.5 text-[11.5px] font-semibold text-neutral-900 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.6)]">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-[#E7F8EE] text-[#058447]">
                        <CreditCard size={12} aria-hidden="true" />
                    </span>
                    {tr("Онлайн-оплата")}
                    <Check size={13} strokeWidth={3} className="text-[#058447]" aria-hidden="true" />
                </span>
            </div>
        </div>
    );
}

function Hero() {
    const tr = useTr();
    const [visualRef, inView] = useInView<HTMLDivElement>(0.25);

    return (
        <section className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="flex flex-col justify-center lg:col-span-6">
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-neutral-100 px-3.5 py-1.5 text-[13px] font-semibold text-neutral-700 sm:text-[14px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {tr("Мобильные приложения")}
                </span>

                <h1 className="mt-6 text-[50px] font-semibold leading-[0.95] tracking-[-0.055em] text-neutral-950 min-[400px]:text-[56px] sm:text-[84px] lg:text-[70px] xl:text-[88px] 2xl:text-[100px]">
                    Mobile Apps.{" "}
                    <span className="block">
                        <span className="text-neutral-300">Built for </span>
                        <span className="text-[#058447]">Growth.</span>
                    </span>
                </h1>

                <p className="mt-6 max-w-[42ch] text-[19px] leading-[1.5] text-neutral-500 sm:text-[22px]">
                    {tr("Создаём современные мобильные приложения для iOS и Android, которые помогают бизнесу развиваться и масштабироваться.")}
                </p>

                <ul className="mt-8 flex flex-wrap gap-2">
                    {[
                        { id: "ios" as Platform, label: "iOS" },
                        { id: "android" as Platform, label: "Android" },
                    ].map((p) => (
                        <li key={p.id} className="inline-flex items-center gap-2 rounded-full bg-white py-1 pl-1 pr-3.5 text-[14px] font-medium text-neutral-800 ring-1 ring-neutral-200">
                            <PlatformLogo id={p.id} size={28} />
                            {p.label}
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
                        href="#services"
                        className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-[15px] font-semibold text-neutral-700 ring-1 ring-neutral-200 transition-colors duration-300 hover:bg-neutral-50 hover:text-neutral-950 ${FOCUS}`}
                    >
                        {tr("Наши услуги")}
                        <ArrowRight size={16} className={`transition-transform duration-500 ${EASE} group-hover:translate-x-1`} aria-hidden="true" />
                    </a>
                </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-6">
                <div
                    ref={visualRef}
                    className="relative flex h-[340px] items-center justify-center overflow-hidden rounded-[28px] bg-neutral-950 min-[420px]:h-[380px] sm:h-[520px] md:h-[580px] lg:h-full lg:min-h-[620px]"
                >
                    <div aria-hidden className="absolute inset-0" style={gridLines("center")} />
                    <div aria-hidden className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/25 blur-[120px]" />
                    <div aria-hidden className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-sky-500/15 blur-[110px]" />
                    <div className="relative scale-[0.58] min-[420px]:scale-[0.66] sm:scale-[0.9] md:scale-100 lg:scale-[0.78] xl:scale-[0.95] 2xl:scale-100">
                        <HeroVisual active={inView} />
                    </div>
                </div>
            </Reveal>
        </section>
    );
}

// ============================================================
// 02 — НАШИ УСЛУГИ
// ============================================================
/* Адреса страниц услуг: /solutions/mobile-apps/<slug> */
const MOBILE_BASE = "/solutions/mobile-apps";

interface MobileService {
    slug: string;
    platform: Platform;
    title: string;
    description: string;
    prices: [string, string, string]; // Basic / Standard / Advanced (Advanced — «от»), сом
    term: string; // стартовый срок (для карточки: «от 4 недель»)
    glow: string; // свечение в цвет платформы
    Mockup: React.ComponentType<{ active: boolean }>;
}

function IosMockup({ active }: { active: boolean }) {
    return (
        <Phone width={210} height={390}>
            <IosScreen active={active} />
        </Phone>
    );
}

function AndroidMockup({ active }: { active: boolean }) {
    return (
        <Phone width={210} height={390} camera="dot">
            <AndroidScreen active={active} />
        </Phone>
    );
}

function CrossMockup({ active }: { active: boolean }) {
    const tr = useTr();
    return (
        <div className="relative flex items-start gap-3">
            <Phone width={150} height={300}>
                <ProfileScreen accent="from-violet-300 to-fuchsia-400" />
            </Phone>
            <Phone width={150} height={300} camera="dot">
                <ProfileScreen accent="from-violet-300 to-fuchsia-400" />
            </Phone>
            <span
                className={`absolute left-1/2 top-[86px] z-30 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-950 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.6)] transition-all duration-700 ${EASE} motion-reduce:transition-none ${
                    active ? "scale-100 opacity-100" : "scale-90 opacity-0"
                }`}
                style={{ transitionDelay: active ? "400ms" : "0ms" }}
            >
                {tr("Один код")}
            </span>
        </div>
    );
}

const SERVICES: MobileService[] = [
    {
        slug: "ios",
        platform: "ios",
        title: "iOS App Development",
        description: "Нативные приложения для iPhone и iPad с плавной анимацией и привычным интерфейсом iOS.",
        prices: ["139 000", "269 000", "490 000"],
        term: "4 недель",
        glow: IOS_ACCENT.glowStrong,
        Mockup: IosMockup,
    },
    {
        slug: "android",
        platform: "android",
        title: "Android App Development",
        description: "Нативные приложения для Android-смартфонов и планшетов в стиле Material Design.",
        prices: ["139 000", "269 000", "490 000"],
        term: "4 недель",
        glow: ANDROID_ACCENT.glowStrong,
        Mockup: AndroidMockup,
    },
    {
        slug: "cross",
        platform: "cross",
        title: "Cross-Platform Development",
        description: "Одно приложение сразу для iOS и Android — быстрее запуск и проще поддержка.",
        prices: ["190 000", "369 000", "690 000"],
        term: "4 недель",
        glow: CROSS_ACCENT.glowStrong,
        Mockup: CrossMockup,
    },
];

function ServiceCard({ s }: { s: MobileService }) {
    const tr = useTr();
    const [visualRef, inView] = useInView<HTMLDivElement>(0.4);
    const Mockup = s.Mockup;

    return (
        <Link
            href={`${MOBILE_BASE}/${s.slug}`}
            className={`group flex h-full flex-col rounded-[28px] border border-neutral-200/80 bg-white p-2 transition-all duration-500 ${EASE} hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_30px_60px_-25px_rgba(0,0,0,0.25)] motion-reduce:hover:translate-y-0 ${FOCUS}`}
        >
            {/* Визуал */}
            <div ref={visualRef} className="relative h-[320px] overflow-hidden rounded-[22px] bg-neutral-950">
                <div aria-hidden className="absolute inset-0" style={gridLines("center")} />
                <div
                    aria-hidden
                    className={`absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-[90px] transition-opacity duration-700 group-hover:opacity-100 ${s.glow}`}
                />
                <div className="absolute inset-x-0 top-0 z-30 flex items-center p-4">
                    <PlatformLogo id={s.platform} size={40} />
                </div>
                <div className="absolute inset-x-0 top-[78px] flex justify-center">
                    <div className={`transition-transform duration-700 ${EASE} motion-reduce:transition-none lg:group-hover:-translate-y-2`}>
                        <Mockup active={inView} />
                    </div>
                </div>
            </div>

            {/* Текст */}
            <div className="flex flex-1 flex-col p-5 sm:p-7">
                <h3 className="text-[26px] font-semibold leading-[1.1] tracking-[-0.035em] text-neutral-950 sm:text-[30px]">{s.title}</h3>
                <p className="mt-3 max-w-[48ch] text-[16px] leading-relaxed text-neutral-600 sm:text-[17px]">{tr(s.description)}</p>

                <div className="mt-auto pt-6">
                    <div className="flex items-center justify-between gap-4 border-t border-neutral-200/80 pt-5">
                        <dl className="flex flex-wrap items-start gap-x-8 gap-y-3">
                            <div>
                                <dt className="font-mono text-[10px] font-semibold uppercase tracking-widest text-neutral-400">{tr("Стоимость")}</dt>
                                <dd className="mt-1">
                                    <PromoOldPrice price={`${tr("от")} ${s.prices[0]} ${tr("сом")}`} />
                                </dd>
                            </div>
                            <div>
                                <dt className="font-mono text-[10px] font-semibold uppercase tracking-widest text-neutral-400">{tr("Срок")}</dt>
                                <dd className="mt-1 whitespace-nowrap text-[17px] font-semibold tracking-tight text-neutral-950 sm:text-[19px]">{`${tr("от")} ${tr(s.term)}`}</dd>
                            </div>
                        </dl>
                        <span className="flex items-center gap-3">
                            <span className="hidden text-[14px] font-semibold text-neutral-500 transition-colors duration-300 group-hover:text-neutral-950 sm:inline lg:hidden">
                                {tr("Подробнее")}
                            </span>
                            <span
                                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 transition-all duration-500 ${EASE} group-hover:rotate-45 group-hover:border-neutral-950 group-hover:bg-neutral-950 group-hover:text-white`}
                            >
                                <ArrowUpRight size={18} aria-hidden="true" />
                            </span>
                        </span>
                    </div>
                    {/* Акция −50% до 31 декабря: новая цена — отдельно, ниже срока */}
                    <PromoPrice price={`${tr("от")} ${s.prices[0]} ${tr("сом")}`} link={false} className="mt-4" />
                </div>
            </div>
        </Link>
    );
}

// ============================================================
// 03 — ЧТО МЫ РАЗРАБАТЫВАЕМ: мини-визуалы
// ============================================================
type VisualProps = { active: boolean };
const CARD = "rounded-[16px] bg-white p-3 text-neutral-900 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)] ring-1 ring-neutral-200";

function ShopVisual({ active }: VisualProps) {
    const tr = useTr();
    return (
        <div className={`relative w-[190px] ${CARD}`}>
            <div className="h-[78px] rounded-xl bg-gradient-to-br from-amber-200 to-orange-300" />
            <div className="mt-2.5 text-[12px] font-bold">{tr("Кроссовки")}</div>
            <div className="mt-0.5 flex items-center justify-between">
                <span className="text-[11px] font-semibold tabular-nums text-neutral-500">4 200 {tr("сом")}</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-neutral-950 px-2 py-1 text-[9px] font-semibold text-white">
                    <ShoppingBag size={10} aria-hidden="true" />
                    {tr("В корзину")}
                </span>
            </div>
            <span
                className={`absolute -right-2.5 -top-2.5 grid h-7 w-7 place-items-center rounded-full bg-[#058447] text-[11px] font-bold text-white shadow-lg transition-all duration-500 ${EASE} motion-reduce:transition-none ${
                    active ? "scale-100 opacity-100" : "scale-50 opacity-0"
                }`}
                style={{ transitionDelay: active ? "500ms" : "0ms" }}
            >
                +1
            </span>
        </div>
    );
}

function FinanceVisual({ active }: VisualProps) {
    const tr = useTr();
    return (
        <div className="w-[220px] space-y-2">
            <div className="rounded-[16px] bg-gradient-to-br from-neutral-900 to-neutral-700 p-3.5 text-white shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)]">
                <div className="flex items-center justify-between">
                    <span className="text-[9.5px] text-neutral-400">{tr("Баланс")}</span>
                    <span className="h-4 w-6 rounded-[4px] bg-gradient-to-br from-amber-200 to-amber-400" />
                </div>
                <div className="mt-1 text-[19px] font-bold tracking-tight tabular-nums">
                    124 500 <span className="text-[11px] font-medium text-neutral-400">{tr("сом")}</span>
                </div>
                <div className="mt-3 font-mono text-[9px] tracking-[0.2em] text-neutral-400">•••• 4821</div>
            </div>
            {[
                { label: "Перевод", value: "−2 000", ok: false },
                { label: "Пополнение", value: "+15 000", ok: true },
            ].map((t, i) => (
                <div key={t.label} {...appear(active, 300 + i * 150)}>
                    <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2 ring-1 ring-neutral-200">
                        <span className="text-[10.5px] font-medium text-neutral-600">{tr(t.label)}</span>
                        <span className={`text-[10.5px] font-bold tabular-nums ${t.ok ? "text-[#058447]" : "text-neutral-900"}`}>{t.value}</span>
                    </div>
                </div>
            ))}
        </div>
    );
}

function BookingVisual({ active }: VisualProps) {
    const tr = useTr();
    const slots = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30"];
    return (
        <div className={`w-[220px] ${CARD}`}>
            <div className="text-[11.5px] font-bold">{tr("Выберите время")}</div>
            <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                {slots.map((t, i) => {
                    const on = active && i === 3;
                    return (
                        <span
                            key={t}
                            className={`rounded-lg py-1.5 text-center text-[10px] font-semibold tabular-nums transition-colors duration-500 motion-reduce:transition-none ${
                                on ? "bg-[#058447] text-white" : i === 1 ? "bg-neutral-50 text-neutral-300 line-through" : "bg-neutral-50 text-neutral-700 ring-1 ring-neutral-100"
                            }`}
                            style={{ transitionDelay: on ? "450ms" : "0ms" }}
                        >
                            {t}
                        </span>
                    );
                })}
            </div>
            <span className="mt-2.5 block rounded-full bg-neutral-950 py-1.5 text-center text-[10px] font-semibold text-white">{tr("Забронировать")}</span>
        </div>
    );
}

function EducationVisual({ active }: VisualProps) {
    const tr = useTr();
    return (
        <div className={`w-[220px] ${CARD}`}>
            <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-100 text-violet-600">
                    <GraduationCap size={17} aria-hidden="true" />
                </span>
                <div>
                    <div className="text-[11.5px] font-bold">{tr("Основы дизайна")}</div>
                    <div className="text-[9.5px] text-neutral-400">{tr("Урок 8 из 12")}</div>
                </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-neutral-100">
                    <div
                        className={`h-full origin-left rounded-full bg-violet-500 transition-transform duration-1000 ${EASE} motion-reduce:transition-none`}
                        style={{ width: "67%", transform: active ? "scaleX(1)" : "scaleX(0)", transitionDelay: active ? "300ms" : "0ms" }}
                    />
                </div>
                <span className="text-[9.5px] font-bold tabular-nums text-neutral-500">67%</span>
            </div>
            <div className="mt-3 space-y-1.5">
                {["Урок 8. Цвет", "Тест по теме"].map((l, i) => (
                    <div key={l} className="flex items-center gap-2 rounded-lg bg-neutral-50 px-2.5 py-1.5 ring-1 ring-neutral-100">
                        <span className={`h-1.5 w-1.5 rounded-full ${i === 0 ? "bg-violet-500" : "bg-neutral-300"}`} />
                        <span className="text-[10px] font-medium text-neutral-700">{tr(l)}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

function CorporateVisual({ active }: VisualProps) {
    const tr = useTr();
    const tasks = ["Согласовать договор", "Заявка на отпуск", "Отчёт за неделю"];
    return (
        <div className={`w-[220px] ${CARD}`}>
            <div className="flex items-center justify-between">
                <span className="text-[11.5px] font-bold">{tr("Задачи")}</span>
                <span className="font-mono text-[9px] text-neutral-400">{tr("Сегодня")}</span>
            </div>
            <ul className="mt-2.5 space-y-1.5">
                {tasks.map((t, i) => (
                    <li key={t} className="flex items-center gap-2 rounded-lg bg-neutral-50 px-2.5 py-2 ring-1 ring-neutral-100">
                        <span
                            className={`grid h-4 w-4 shrink-0 place-items-center rounded-[5px] transition-colors duration-500 motion-reduce:transition-none ${
                                active && i < 2 ? "bg-[#058447] text-white" : "bg-white ring-1 ring-neutral-300"
                            }`}
                            style={{ transitionDelay: active ? `${300 + i * 250}ms` : "0ms" }}
                        >
                            {i < 2 && <Check size={10} strokeWidth={3.5} aria-hidden="true" />}
                        </span>
                        <span className={`text-[10.5px] font-medium ${active && i < 2 ? "text-neutral-400 line-through" : "text-neutral-700"}`}>{tr(t)}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

function CustomVisual({ active }: VisualProps) {
    const tr = useTr();
    return (
        <div className="relative grid h-[150px] w-[220px] place-items-center rounded-[18px] border-2 border-dashed border-neutral-300 bg-white/60">
            <div className="flex flex-col items-center gap-2">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-neutral-950 text-emerald-400">
                    <Sparkles size={20} aria-hidden="true" />
                </span>
                <span className="text-[12px] font-bold text-neutral-900">{tr("Ваша идея")}</span>
            </div>
            {[
                { label: "iOS", pos: "-left-3 top-4" },
                { label: "Android", pos: "-right-4 top-9" },
                { label: "Админ-панель", pos: "-bottom-3 left-1/2 -translate-x-1/2" },
            ].map((c, i) => (
                <span
                    key={c.label}
                    className={`absolute ${c.pos} whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[9.5px] font-semibold text-neutral-700 shadow-[0_8px_20px_-10px_rgba(0,0,0,0.35)] ring-1 ring-neutral-200 transition-opacity duration-500 motion-reduce:transition-none ${
                        active ? "opacity-100" : "opacity-0"
                    }`}
                    style={{ transitionDelay: active ? `${300 + i * 150}ms` : "0ms" }}
                >
                    {tr(c.label)}
                </span>
            ))}
        </div>
    );
}

const BUILD_TYPES: { icon: LucideIcon; title: string; text: string; Visual: React.ComponentType<VisualProps> }[] = [
    { icon: ShoppingBag, title: "E-commerce приложения", text: "Каталог, корзина, онлайн-оплата и отслеживание заказов.", Visual: ShopVisual },
    { icon: Wallet, title: "Финансовые приложения", text: "Личные кабинеты, платежи, переводы и история операций.", Visual: FinanceVisual },
    { icon: CalendarCheck, title: "Сервисы бронирования", text: "Выбор услуги и времени, запись и онлайн-оплата брони.", Visual: BookingVisual },
    { icon: GraduationCap, title: "Образовательные приложения", text: "Курсы, уроки, тесты и отслеживание прогресса.", Visual: EducationVisual },
    { icon: Building2, title: "Корпоративные приложения", text: "Внутренние сервисы для сотрудников: задачи, заявки и документы.", Visual: CorporateVisual },
    { icon: Sparkles, title: "Приложения по индивидуальному заказу", text: "Разработаем приложение под вашу идею и задачи бизнеса.", Visual: CustomVisual },
];

function BuildCard({ item }: { item: (typeof BUILD_TYPES)[number] }) {
    const tr = useTr();
    const [visualRef, inView] = useInView<HTMLDivElement>(0.4);
    const { icon: Icon, title, text, Visual } = item;

    return (
        <article className="group flex h-full flex-col rounded-[28px] border border-neutral-200/80 bg-neutral-50/70 p-2 transition-colors duration-300 hover:border-neutral-300">
            <div ref={visualRef} className="relative flex h-[240px] items-center justify-center overflow-hidden rounded-[22px] border border-neutral-200/70 bg-white">
                <div aria-hidden className="absolute inset-0" style={DOT_PATTERN} />
                <div className={`relative transition-transform duration-700 ${EASE} motion-reduce:transition-none group-hover:-translate-y-1`}>
                    <Visual active={inView} />
                </div>
            </div>
            <div className="flex flex-1 items-end justify-between gap-6 p-5 sm:p-7">
                <div className="space-y-1.5">
                    <h3 className="text-[22px] font-semibold leading-tight tracking-[-0.03em] text-neutral-950 sm:text-[24px]">{tr(title)}</h3>
                    <p className="text-[15px] leading-relaxed text-neutral-500">{tr(text)}</p>
                </div>
                <span
                    className={`hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white text-emerald-600 transition-transform duration-500 ${EASE} group-hover:-rotate-12 sm:flex`}
                >
                    <Icon size={19} strokeWidth={2} aria-hidden="true" />
                </span>
            </div>
        </article>
    );
}

// ============================================================
// 04 — ВОЗМОЖНОСТИ ПРИЛОЖЕНИЙ
// ============================================================
const CAPABILITIES: Feature[] = [
    { icon: KeyRound, title: "Авторизация и личные кабинеты", text: "Регистрация, вход и личный кабинет с историей и настройками пользователя." },
    { icon: CreditCard, title: "Онлайн-платежи", text: "Приём оплаты картой прямо в приложении." },
    { icon: BellRing, title: "Push-уведомления", text: "Сообщения о заказах, акциях и важных событиях." },
    { icon: MapPin, title: "Геолокация и карты", text: "Карты, адреса, маршруты и поиск ближайших точек." },
    { icon: Plug, title: "API и интеграции", text: "Подключение CRM, платёжных систем и внешних сервисов." },
    { icon: LayoutDashboard, title: "Административные панели", text: "Управление контентом, заказами и пользователями." },
];

// ============================================================
// 05 — КАК МЫ РАБОТАЕМ
// ============================================================
const STEPS: Step[] = [
    { title: "Обсуждение идеи", text: "Разбираем задачу, аудиторию и цели приложения." },
    { title: "Планирование и оценка", text: "Определяем функции, платформу, сроки и бюджет." },
    { title: "UI/UX-дизайн", text: "Проектируем экраны и создаём удобный интерфейс." },
    { title: "Разработка", text: "Пишем приложение и подключаем нужные интеграции." },
    { title: "Тестирование", text: "Проверяем работу на разных устройствах и исправляем ошибки." },
    { title: "Публикация и запуск", text: "Публикуем приложение в App Store и Google Play." },
];

// ============================================================
// 06 — СТОИМОСТЬ: сравнение пакетов по всем платформам
// ============================================================
const TIER_NAMES = ["Basic", "Standard", "Advanced"] as const;
const TERMS = ["4 недели", "6 недель", "от 8 недель"] as const;

function PriceTable() {
    const tr = useTr();
    const locale = useLocale();
    // Сверху старая цена зачёркнута, ниже — цена по акции −50% (до 31 декабря)
    const price = (p: string, i: number, dark = false, align: "start" | "end" = "start") => (
        <span className={`inline-flex flex-col ${align === "end" ? "items-end" : "items-start"}`}>
            <span className={`whitespace-nowrap text-[13px] font-medium tabular-nums line-through decoration-[1.5px] ${dark ? "text-neutral-500" : "text-neutral-400"}`}>
                <span className="sr-only">{tr("Без скидки:")} </span>
                {i === 2 && `${tr("от")} `}
                {p} {tr("сом")}
            </span>
            <span className="mt-0.5 whitespace-nowrap">
                <span className="sr-only">{tr("Со скидкой:")} </span>
                {i === 2 && <span className="mr-1 text-[14px] font-medium text-neutral-400">{tr("от")}</span>}
                <span className="text-[22px] font-semibold tabular-nums tracking-[-0.03em] lg:text-[26px]">{halfPrice(p, locale)}</span>
                <span className="ml-1 text-[14px] font-medium text-neutral-400">{tr("сом")}</span>
            </span>
        </span>
    );

    return (
        <>
            {/* Акция: цены в таблице уже со скидкой −50% */}
            <PromoTag className="mb-4" />

            {/* Десктоп: таблица */}
            <div className="hidden overflow-hidden rounded-[28px] border border-neutral-200/80 bg-white lg:block">
                <table className="w-full border-collapse text-left">
                    <thead>
                    <tr>
                        <th scope="col" className="w-[34%] p-6 align-bottom font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-neutral-400 lg:p-8">
                            {tr("Услуга")}
                        </th>
                        {TIER_NAMES.map((n, i) => (
                            <th key={n} scope="col" className={`p-6 align-bottom lg:p-8 ${i === 1 ? "bg-neutral-950 text-white" : "text-neutral-950"}`}>
                                    <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                                        {tr("Пакет")} {String(i + 1).padStart(2, "0")}
                                    </span>
                                <span className="mt-1.5 block text-[22px] font-semibold tracking-[-0.03em] lg:text-[26px]">{n}</span>
                            </th>
                        ))}
                    </tr>
                    </thead>
                    <tbody>
                    {SERVICES.map((s) => (
                        <tr key={s.slug} className="border-t border-neutral-200/80">
                            <th scope="row" className="p-6 font-normal lg:p-8">
                                <Link
                                    href={`${MOBILE_BASE}/${s.slug}`}
                                    className={`group inline-flex items-center gap-3 rounded-xl text-neutral-950 ${FOCUS}`}
                                >
                                    <PlatformLogo id={s.platform} size={36} ring="ring-white" />
                                    <span className="text-[16px] font-semibold leading-tight tracking-[-0.02em] lg:text-[18px]">{s.title}</span>
                                    <ArrowUpRight
                                        size={16}
                                        className={`shrink-0 text-neutral-400 transition-transform duration-500 ${EASE} group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-neutral-950`}
                                        aria-hidden="true"
                                    />
                                </Link>
                            </th>
                            {s.prices.map((p, i) => (
                                <td key={i} className={`p-6 lg:p-8 ${i === 1 ? "border-t border-white/10 bg-neutral-950 text-white" : "text-neutral-950"}`}>
                                    {price(p, i, i === 1)}
                                </td>
                            ))}
                        </tr>
                    ))}
                    <tr className="border-t border-neutral-200/80">
                        <th scope="row" className="p-6 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-neutral-400 lg:p-8">
                            {tr("Срок")}
                        </th>
                        {TERMS.map((t, i) => (
                            <td key={t} className={`p-6 lg:p-8 ${i === 1 ? "border-t border-white/10 bg-neutral-950 text-neutral-200" : "text-neutral-700"}`}>
                                    <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold">
                                        <Clock size={14} aria-hidden="true" />
                                        {tr(t)}
                                    </span>
                            </td>
                        ))}
                    </tr>
                    </tbody>
                </table>
            </div>

            {/* Телефон и планшет: карточка на каждую услугу */}
            <div className="grid gap-4 lg:hidden">
                {SERVICES.map((s) => (
                    <Link
                        key={s.slug}
                        href={`${MOBILE_BASE}/${s.slug}`}
                        className={`group rounded-[24px] border border-neutral-200/80 bg-white p-5 ${FOCUS}`}
                    >
                        <div className="flex items-center gap-3">
                            <PlatformLogo id={s.platform} size={34} ring="ring-white" />
                            <span className="flex-1 text-[17px] font-semibold leading-tight tracking-[-0.02em] text-neutral-950">{s.title}</span>
                            <ArrowUpRight size={17} className="shrink-0 text-neutral-400" aria-hidden="true" />
                        </div>
                        <dl className="mt-4 divide-y divide-neutral-100 border-t border-neutral-100">
                            {TIER_NAMES.map((n, i) => (
                                <div key={n} className="flex items-center justify-between gap-3 py-3">
                                    <dt className="text-[14px] font-semibold text-neutral-950">
                                        {n} <span className="block text-[12px] font-medium text-neutral-400">{tr(TERMS[i])}</span>
                                    </dt>
                                    <dd className="text-neutral-950">{price(s.prices[i], i, false, "end")}</dd>
                                </div>
                            ))}
                        </dl>
                    </Link>
                ))}
            </div>
        </>
    );
}

// ============================================================
// 07 — FAQ
// ============================================================
const FAQ: FaqItem[] = [
    {
        q: "Что выбрать: iOS, Android или кроссплатформу?",
        a: "Нативная разработка подходит, когда важны максимальная производительность и глубокая интеграция с системой. Кроссплатформа — когда нужно быстрее выйти сразу на обе платформы в одном бюджете. Поможем выбрать на этапе обсуждения.",
    },
    {
        q: "Сколько стоит разработка приложения?",
        a: "Приложение для iOS или Android — от 139 000 сом, кроссплатформенное приложение сразу для обеих платформ — от 190 000 сом. До 31 декабря скидка 50%: от 69 500 и от 95 000 сом. Точную стоимость назовём после оценки проекта.",
    },
    { q: "Сколько времени занимает разработка?", a: "От 4 недель для пакета Basic до 8 недель и более для сложных проектов. Точный срок назовём после планирования." },
    {
        q: "Вы публикуете приложения в App Store и Google Play?",
        a: "Да. Подготовим приложение к проверке и опубликуем его. Аккаунты разработчика Apple и Google лучше оформить на вашу компанию — тогда приложение будет принадлежать вам.",
    },
    { q: "Есть ли гарантия на работу?", a: "Да. Гарантия качества или 100% возврат средств." },
];

// ============================================================
// СТРАНИЦА
// ============================================================
export default function MobileAppsPage() {
    const tr = useTr();

    return (
        <main className="mx-auto max-w-[1544px] space-y-28 overflow-x-clip bg-white px-5 pb-32 pt-28 font-sans text-neutral-900 sm:space-y-40 sm:px-10">
            {/* 01 / HERO */}
            <Hero />

            {/* 02 / НАШИ УСЛУГИ */}
            <section id="services" className="scroll-mt-28 space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="02" label="Наши услуги">
                        {tr("Приложения")} <span className="block text-neutral-300">{tr("для iOS и Android")}</span>
                    </SectionHeader>
                </Reveal>
                <div className="grid grid-cols-1 items-stretch gap-5 sm:gap-6 lg:grid-cols-3">
                    {SERVICES.map((s, i) => (
                        <Reveal key={s.slug} delay={i * 100} className="h-full">
                            <ServiceCard s={s} />
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* 03 / ЧТО МЫ РАЗРАБАТЫВАЕМ */}
            <section className="space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="03" label="Что мы разрабатываем">
                        {tr("Решения")} <span className="block text-neutral-300">{tr("для любой сферы")}</span>
                    </SectionHeader>
                </Reveal>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                    {BUILD_TYPES.map((item, i) => (
                        <Reveal key={item.title} delay={(i % 3) * 100} className="h-full">
                            <BuildCard item={item} />
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* 04 / ВОЗМОЖНОСТИ */}
            <section className="space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="04" label="Возможности приложений">
                        {tr("Всё, что нужно")} <span className="block text-neutral-300">{tr("вашему приложению")}</span>
                    </SectionHeader>
                </Reveal>
                <Reveal>
                    <FeatureGridDark items={CAPABILITIES} />
                </Reveal>
            </section>

            {/* 05 / КАК МЫ РАБОТАЕМ */}
            <section className="space-y-14 sm:space-y-16">
                <Reveal>
                    <SectionHeader num="05" label="Как мы работаем">
                        {tr("От идеи")} <span className="block text-neutral-300">{tr("до App Store и Google Play")}</span>
                    </SectionHeader>
                </Reveal>
                <Reveal>
                    <ProcessGrid steps={STEPS} />
                </Reveal>
            </section>

            {/* 06 / СТОИМОСТЬ */}
            <section id="pricing" className="scroll-mt-28 space-y-14 sm:space-y-16">
                <Reveal>
                    <SectionHeader num="06" label="Стоимость">
                        {tr("Прозрачные цены")} <span className="block text-neutral-300">{tr("на каждую платформу")}</span>
                    </SectionHeader>
                </Reveal>
                <Reveal>
                    <PriceTable />
                </Reveal>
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
                    <FaqList items={FAQ} idPrefix="mobile-faq" />
                </Reveal>
            </section>

            {/* 08 / LET'S TALK — форма заявки */}
            <Reveal>
                <LeadForm
                    id="request"
                    service="mobile-apps"
                    serviceTitle="Мобильные приложения"
                    title="Есть идея мобильного приложения?"
                    text="Расскажите нам о своём проекте — мы поможем определить оптимальный способ разработки, сроки и бюджет."
                    points={["Гарантия качества или 100% возврат средств", "Публикация в App Store и Google Play"]}
                />
            </Reveal>
        </main>
    );
}
