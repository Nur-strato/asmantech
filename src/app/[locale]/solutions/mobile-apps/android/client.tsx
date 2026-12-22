"use client";

import { useEffect, useState } from "react";
import {
    ArrowRight,
    ArrowUpRight,
    BellRing,
    Bluetooth,
    Camera,
    Check,
    CreditCard,
    Fingerprint,
    FolderOpen,
    Home,
    LayoutGrid,
    MapPin,
    Play,
    Plug,
    RefreshCw,
    Search,
    Settings2,
    ShoppingBag,
    Smartphone,
    Tablet,
    Users,
    WifiOff,
    type LucideIcon,
} from "lucide-react";
import { useTr } from "@/i18n/tr";
import { LeadForm } from "../../seo-opt/shared";
import {
    EASE,
    FOCUS,
    gridLines,
    useInView,
    Reveal,
    appear,
    SectionHeader,
    PlatformLogo,
    Phone,
    AndroidScreen,
    BackLink,
    FeatureGridDark,
    ProcessGrid,
    FaqList,
    TabletFrame,
    CodeBlock,
    BentoCard,
    SmallFeatureCard,
    TechCard,
    PricingCards,
    ANDROID_ACCENT,
    ANDROID_STUDIO_THEME,
    MOCK_CARD as CARD,
    type VisualProps,
    type Bento,
    type Tech,
    type Tier,
    type Tok,
    type Feature,
    type Step,
    type FaqItem,
} from "../mobile-shared";

/* ============================================================
   ANDROID APP DEVELOPMENT — /solutions/mobile-apps/android
   ============================================================ */

const GREEN = "#3DDC84"; // фирменный зелёный Android — на тёмном фоне
const GREEN_INK = ANDROID_ACCENT.hex; // более тёмный зелёный — текст и иконки на светлом фоне

// ============================================================
// 01 — HERO: планшет + смартфон
// ============================================================
const BARS = [42, 58, 50, 66, 61, 78, 92];

// Планшет в стиле Material 3: навигационная панель слева, карточки справа
function AndroidTabletScreen({ active }: VisualProps) {
    const tr = useTr();
    const rail: LucideIcon[] = [Home, ShoppingBag, Users, Settings2];
    const stats = [
        { label: "Заказы", value: "128" },
        { label: "Выручка", value: "312 400" },
    ];
    return (
        <div className="flex h-full bg-[#F4F8F5] text-neutral-900">
            <aside className="flex w-[62px] shrink-0 flex-col items-center gap-2 border-r border-neutral-200/70 bg-white pt-5">
                {rail.map((I, i) => (
                    <span key={i} className={`grid h-8 w-11 place-items-center rounded-full ${i === 0 ? "bg-[#C8F0D6] text-[#0B5A2E]" : "text-neutral-400"}`}>
                        <I size={15} aria-hidden="true" />
                    </span>
                ))}
            </aside>
            <div className="min-w-0 flex-1 p-4">
                <div className="flex items-center justify-between">
                    <span className="text-[17px] font-semibold tracking-tight">{tr("Главная")}</span>
                    <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[9px] text-neutral-400 ring-1 ring-neutral-200">
                        <Search size={11} aria-hidden="true" />
                        {tr("Поиск")}
                    </span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                    {stats.map((s, i) => (
                        <div key={s.label} {...appear(active, 250 + i * 120)}>
                            <div className="rounded-2xl bg-[#DDF5E6] p-2.5">
                                <div className="text-[8.5px] font-medium text-[#0B5A2E]/70">{tr(s.label)}</div>
                                <div className="mt-0.5 text-[15px] font-bold tabular-nums tracking-tight text-[#0B3D21]">{s.value}</div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-2 rounded-2xl bg-white p-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
                    <div className="text-[8.5px] font-semibold text-neutral-500">{tr("Продажи за неделю")}</div>
                    <div className="mt-2 flex h-[84px] items-end gap-2">
                        {BARS.map((h, i) => (
                            <span
                                key={i}
                                className={`flex-1 origin-bottom rounded-t-[6px] transition-transform duration-700 ${EASE} motion-reduce:transition-none`}
                                style={{
                                    height: `${h}%`,
                                    background: i === BARS.length - 1 ? GREEN : "#C8F0D6",
                                    transform: active ? "scaleY(1)" : "scaleY(0)",
                                    transitionDelay: active ? `${300 + i * 80}ms` : "0ms",
                                }}
                            />
                        ))}
                    </div>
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
                    <AndroidTabletScreen active={active} />
                </TabletFrame>
            </div>
            <div {...at(0, 380, 40, "translate-y-6")}>
                <Phone width={210} height={430} camera="dot">
                    <AndroidScreen active={active} />
                </Phone>
            </div>
            <div {...at(1000, 24, 408, "-translate-x-3")}>
                <span className="inline-flex items-center gap-2.5 rounded-2xl bg-white py-2 pl-2 pr-4 text-neutral-900 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.6)]">
                    <span className="grid h-8 w-8 place-items-center rounded-xl text-[#0B3D21]" style={{ background: GREEN }}>
                        <Fingerprint size={16} aria-hidden="true" />
                    </span>
                    <span>
                        <span className="block text-[12px] font-bold">{tr("Вход по отпечатку")}</span>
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
        { icon: Smartphone, label: "Смартфоны" },
        { icon: Tablet, label: "Планшеты" },
        { icon: Play, label: "Google Play" },
    ];

    return (
        <section className="space-y-10 sm:space-y-12">
            <Reveal immediate>
                <BackLink href="/solutions/mobile-apps" label="Мобильные приложения" />
            </Reveal>

            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
                <Reveal immediate className="flex flex-col justify-center lg:col-span-6">
                    <span className="inline-flex w-fit items-center gap-2 rounded-full bg-neutral-100 py-1 pl-1 pr-3.5 text-[13px] font-semibold text-neutral-700 sm:text-[14px]">
                        <PlatformLogo id="android" size={22} />
                        Android App Development
                    </span>

                    <h1 className="mt-6 text-[44px] font-semibold leading-[0.98] tracking-[-0.055em] text-neutral-950 min-[400px]:text-[48px] sm:text-[72px] lg:text-[60px] xl:text-[76px] 2xl:text-[88px]">
                        {tr("Разработка приложений")}{" "}
                        <span className="block">
                            <span className="text-neutral-300">{tr("для")} </span>
                            <span style={{ color: GREEN_INK }}>Android</span>
                        </span>
                    </h1>

                    <p className="mt-6 max-w-[42ch] text-[19px] leading-[1.5] text-neutral-500 sm:text-[22px]">
                        {tr("Создаём в Бишкеке нативные приложения для Android — быстрые, надёжные и удобные на любых устройствах. От идеи до публикации в Google Play.")}
                    </p>

                    <ul className="mt-8 flex flex-wrap gap-2">
                        {chips.map(({ icon: I, label }) => (
                            <li key={label} className="inline-flex items-center gap-2 rounded-full bg-white py-1 pl-1 pr-3.5 text-[14px] font-medium text-neutral-800 ring-1 ring-neutral-200">
                                <span className="grid h-7 w-7 place-items-center rounded-full bg-neutral-100 text-neutral-900">
                                    <I size={14} aria-hidden="true" />
                                </span>
                                {tr(label)}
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
                        <div aria-hidden className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3DDC84]/20 blur-[120px]" />
                        <div aria-hidden className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-teal-500/15 blur-[110px]" />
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
// 02 — WHY ANDROID: визуалы
// ============================================================

// Устройства разных форм: смартфоны, складные, планшеты
type Device = { w: number; h: number; r: number; fold?: boolean };
const DEVICE_GROUPS: { label: string; devices: Device[] }[] = [
    { label: "Смартфоны", devices: [{ w: 58, h: 116, r: 14 }, { w: 70, h: 140, r: 16 }] },
    { label: "Складные", devices: [{ w: 118, h: 140, r: 14, fold: true }] },
    { label: "Планшеты", devices: [{ w: 190, h: 128, r: 16 }] },
];

function DeviceShape({ d, active, delay }: { d: Device; active: boolean; delay: number }) {
    return (
        <div className="relative bg-white/[0.06] p-[5px] ring-1 ring-white/15" style={{ width: d.w, height: d.h, borderRadius: d.r }}>
            <div className="relative h-full overflow-hidden bg-white/[0.06]" style={{ borderRadius: d.r - 5 }}>
                <div className="space-y-1.5 p-2">
                    <span className="block h-1.5 w-2/3 rounded-full bg-white/25" />
                    <span className="block h-1.5 w-1/2 rounded-full bg-white/15" />
                    <span className="mt-2 block h-6 rounded-md" style={{ background: `${GREEN}33` }} />
                </div>
                {d.fold && <span className="absolute inset-y-0 left-1/2 w-px bg-white/25" />}
            </div>
            <span
                className={`absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full text-[#0B3D21] transition-all duration-500 ${EASE} motion-reduce:transition-none ${
                    active ? "scale-100 opacity-100" : "scale-50 opacity-0"
                }`}
                style={{ background: GREEN, transitionDelay: active ? `${delay + 500}ms` : "0ms" }}
            >
                <Check size={11} strokeWidth={3.5} aria-hidden="true" />
            </span>
        </div>
    );
}

function DevicesVisual({ active }: VisualProps) {
    const tr = useTr();
    let n = 0;
    return (
        <div className="flex w-full max-w-[560px] flex-wrap items-end justify-center gap-x-6 gap-y-6">
            {DEVICE_GROUPS.map((g) => {
                const a = appear(active, 200 + n * 150, "translate-y-4");
                return (
                    <figure key={g.label} className={`flex flex-col items-center gap-2.5 ${a.className}`} style={a.style}>
                        <div className="flex items-end gap-3">
                            {g.devices.map((d, i) => {
                                const delay = 200 + n++ * 150;
                                return <DeviceShape key={i} d={d} active={active} delay={delay} />;
                            })}
                        </div>
                        <figcaption className="text-[11.5px] font-semibold text-neutral-400">{tr(g.label)}</figcaption>
                    </figure>
                );
            })}
        </div>
    );
}

// Отпечаток пальца: сканирование → вход выполнен
function FingerprintVisual({ active }: VisualProps) {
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
                {!done && active && <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#3DDC84]/30 motion-reduce:animate-none" />}
                <span
                    className={`relative grid h-16 w-16 place-items-center rounded-full transition-colors duration-500 ${done ? "bg-[#E7F8EE] text-[#058447]" : "bg-emerald-50"}`}
                    style={done ? undefined : { color: GREEN_INK }}
                >
                    {done ? <Check size={28} strokeWidth={3} aria-hidden="true" /> : <Fingerprint size={30} strokeWidth={1.6} aria-hidden="true" />}
                </span>
            </span>
            <div className="mt-4 text-[14px] font-bold">{done ? tr("Вход выполнен") : tr("Отпечаток пальца")}</div>
            <div className="mt-0.5 text-[11px] text-neutral-500">{done ? tr("Добро пожаловать!") : tr("Приложите палец к сканеру")}</div>
        </div>
    );
}

// Google Pay: оплата → оплачено
function GooglePayVisual({ active }: VisualProps) {
    const tr = useTr();
    const [paid, setPaid] = useState(false);
    useEffect(() => {
        if (!active) return;
        const t = setTimeout(() => setPaid(true), 1300);
        return () => clearTimeout(t);
    }, [active]);

    return (
        <div className={`w-[250px] ${CARD}`}>
            <div className="text-[15px] font-semibold tracking-tight">Google Pay</div>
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
                        <Fingerprint size={13} aria-hidden="true" />
                        {tr("Оплатить отпечатком")}
                    </>
                )}
            </div>
        </div>
    );
}

const WHY_BENTO: Bento[] = [
    {
        icon: Users,
        title: "Самая широкая аудитория",
        text: "Android — самая распространённая мобильная платформа в мире: приложение охватит пользователей смартфонов любых брендов и ценовых категорий.",
        Visual: DevicesVisual,
        span: "lg:col-span-12",
        dark: true,
    },
    {
        icon: Fingerprint,
        title: "Безопасный вход",
        text: "Вход и подтверждение действий по отпечатку пальца или лицу — без паролей и SMS.",
        Visual: FingerprintVisual,
        span: "lg:col-span-6",
        dark: false,
    },
    {
        icon: CreditCard,
        title: "Удобная оплата",
        text: "Google Pay и покупки через Google Play — оплата в пару касаний прямо в приложении.",
        Visual: GooglePayVisual,
        span: "lg:col-span-6",
        dark: false,
    },
];

const WHY_SMALL: Feature[] = [
    { icon: Smartphone, title: "Любые устройства", text: "Адаптируем интерфейс под разные экраны — от компактных смартфонов до планшетов." },
    { icon: Settings2, title: "Гибкость платформы", text: "Больше возможностей для системных интеграций: виджеты, фоновые задачи, работа с файлами и устройствами." },
    { icon: Play, title: "Google Play", text: "Публикация с инструментами аналитики и закрытого тестирования для групп пользователей." },
];

// ============================================================
// 03 — APP FEATURES
// ============================================================
const FEATURES: Feature[] = [
    { icon: Fingerprint, title: "Вход по отпечатку и Google-аккаунту", text: "Быстрый и безопасный вход без паролей." },
    { icon: CreditCard, title: "Google Pay и подписки", text: "Оплата в пару касаний и встроенные покупки через Google Play." },
    { icon: BellRing, title: "Push-уведомления", text: "Сообщения о заказах, акциях и важных событиях." },
    { icon: LayoutGrid, title: "Виджеты", text: "Важная информация прямо на главном экране." },
    { icon: MapPin, title: "Геолокация и карты", text: "Google Maps, адреса, маршруты и поиск ближайших точек." },
    { icon: WifiOff, title: "Офлайн-режим", text: "Приложение работает без интернета и синхронизирует данные позже." },
    { icon: RefreshCw, title: "Фоновые задачи", text: "Синхронизация, загрузки и напоминания работают в фоне." },
    { icon: Plug, title: "API и интеграции", text: "CRM, платёжные системы и ваши внутренние сервисы." },
];

// ============================================================
// 04 — TECHNOLOGIES: визуалы
// ============================================================
const KOTLIN_CODE: Tok[][] = [
    [["data class ", "k"], ["Order", "t"], ["(", "p"]],
    [["    val ", "k"], ["id", "p"], [": ", "p"], ["Int", "t"], [",", "p"]],
    [["    val ", "k"], ["total", "p"], [": ", "p"], ["BigDecimal", "t"]],
    [[")", "p"]],
    [],
    [["suspend fun ", "k"], ["loadOrders", "f"], ["(): ", "p"], ["List", "t"], ["<", "p"], ["Order", "t"], ["> =", "p"]],
    [["    api", "p"], [".", "p"], ["get", "f"], ["(", "p"], ['"/orders"', "s"], [")", "p"]],
];

const COMPOSE_CODE: Tok[][] = [
    [["Button", "f"], ["(onClick = { cart.", "p"], ["checkout", "f"], ["() }) {", "p"]],
    [["    Text", "f"], ["(", "p"], ['"Оформить заказ"', "s"], [")", "p"]],
    [["}", "p"]],
];

function KotlinVisual({ active }: VisualProps) {
    return <CodeBlock lines={KOTLIN_CODE} active={active} title="Order.kt" theme={ANDROID_STUDIO_THEME} />;
}

function ComposeVisual({ active }: VisualProps) {
    const tr = useTr();
    return (
        <div className="flex w-full flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <div className="w-full max-w-[300px]">
                <CodeBlock lines={COMPOSE_CODE} active={active} title="CartScreen.kt" theme={ANDROID_STUDIO_THEME} />
            </div>
            <ArrowRight size={18} className="shrink-0 rotate-90 text-neutral-400 sm:rotate-0" aria-hidden="true" />
            <div className="w-[150px] rounded-[18px] bg-[#F4F8F5] p-3 ring-1 ring-neutral-200">
                <div className="h-1.5 w-1/2 rounded-full bg-neutral-300" />
                <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-neutral-200" />
                <span
                    className={`mt-4 block rounded-full py-2 text-center text-[10.5px] font-semibold text-white transition-transform duration-300 motion-reduce:transition-none ${active ? "scale-100" : "scale-95"}`}
                    style={{ background: GREEN_INK, transitionDelay: active ? "600ms" : "0ms" }}
                >
                    {tr("Оформить заказ")}
                </span>
            </div>
        </div>
    );
}

// Android SDK: доступ к возможностям устройства
function SdkVisual({ active }: VisualProps) {
    const tr = useTr();
    const items: { icon: LucideIcon; label: string }[] = [
        { icon: Camera, label: "Камера" },
        { icon: MapPin, label: "GPS" },
        { icon: Bluetooth, label: "Bluetooth" },
        { icon: Fingerprint, label: "Биометрия" },
        { icon: BellRing, label: "Уведомления" },
        { icon: FolderOpen, label: "Файлы" },
    ];
    return (
        <ul className="grid w-full max-w-[330px] grid-cols-3 gap-2">
            {items.map(({ icon: I, label }, i) => {
                const a = appear(active, 150 + i * 90, "translate-y-2");
                return (
                    <li key={label} className={`${a.className} flex flex-col items-center gap-2 rounded-2xl bg-[#F4F8F5] px-2 py-3.5 ring-1 ring-neutral-200/80`} style={a.style}>
                        <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#C8F0D6] text-[#0B5A2E]">
                            <I size={17} aria-hidden="true" />
                        </span>
                        <span className="text-[11px] font-semibold text-neutral-700">{tr(label)}</span>
                    </li>
                );
            })}
        </ul>
    );
}

// APIs: сервисы Google и библиотеки Jetpack
const APIS = ["Google Maps", "Google Pay", "Play Billing", "Firebase", "CameraX", "WorkManager", "Room", "Biometric", "ML Kit", "REST API"];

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
                            accent ? "bg-[#3DDC84]/15 text-[#3DDC84] ring-[#3DDC84]/30" : "bg-white/[0.06] text-neutral-200 ring-white/10"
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

const TECH: Tech[] = [
    {
        name: "Kotlin",
        tag: "Язык программирования",
        text: "Современный язык, который Google рекомендует для Android: лаконичный, безопасный и надёжный в работе.",
        dark: true,
        span: "lg:col-span-7",
        Visual: KotlinVisual,
    },
    {
        name: "Jetpack Compose",
        tag: "Интерфейсы",
        text: "Современный инструмент для создания интерфейсов: меньше кода, плавные анимации и Material Design 3.",
        dark: false,
        span: "lg:col-span-5",
        Visual: ComposeVisual,
    },
    {
        name: "Android SDK",
        tag: "Платформа",
        text: "Полный доступ к возможностям устройства: камера, геолокация, Bluetooth, биометрия, уведомления и файлы.",
        dark: false,
        span: "lg:col-span-5",
        Visual: SdkVisual,
    },
    {
        name: "APIs",
        tag: "Интеграции",
        text: "Сервисы Google и библиотеки Jetpack — карты, платежи, push, камера, фоновые задачи — и интеграции с вашими системами через REST API.",
        dark: true,
        span: "lg:col-span-7",
        Visual: ApisVisual,
    },
];

// ============================================================
// 05 — DEVELOPMENT PROCESS
// ============================================================
const STEPS: Step[] = [
    { title: "Обсуждение и аналитика", text: "Разбираем идею, аудиторию, функции и цели приложения." },
    { title: "Прототип и дизайн", text: "Проектируем экраны по принципам Material Design." },
    { title: "Разработка", text: "Пишем приложение на Kotlin и подключаем нужные интеграции." },
    { title: "Тестирование", text: "Проверяем на разных смартфонах и планшетах, в том числе через закрытое тестирование в Google Play." },
    { title: "Публикация в Google Play", text: "Готовим приложение к проверке Google и публикуем его." },
    { title: "Поддержка и развитие", text: "Обновляем приложение под новые версии Android и добавляем функции." },
];

// ============================================================
// 06 — PRICING
// ============================================================
const TIERS: Tier[] = [
    {
        name: "Basic",
        text: "Для запуска идеи и проверки спроса.",
        price: "139 000",
        term: "4 недели",
        features: ["Ключевые экраны и навигация", "Дизайн по принципам Material Design", "Push-уведомления", "Публикация в Google Play"],
    },
    {
        name: "Standard",
        text: "Для полноценного продукта с личным кабинетом и оплатой.",
        price: "269 000",
        term: "6 недель",
        dark: true,
        features: ["Всё из Basic", "Авторизация и личный кабинет", "Онлайн-оплата и Google Pay", "Интеграция с CRM или вашим API", "Административная панель"],
    },
    {
        name: "Advanced",
        text: "Для сложных сервисов с нестандартной логикой.",
        price: "490 000",
        from: true,
        term: "от 8 недель",
        features: ["Всё из Standard", "Сложная бизнес-логика и офлайн-режим", "Виджеты, фоновые задачи и системные интеграции", "Кастомные анимации", "Адаптация под планшеты и складные устройства"],
    },
];

// ============================================================
// 07 — FAQ
// ============================================================
const FAQ: FaqItem[] = [
    {
        q: "Сколько стоит разработка Android-приложения?",
        a: "Basic — 139 000 сом, Standard — 269 000 сом, Advanced — от 490 000 сом. До 31 декабря скидка 50%: Basic — 69 500 сом, Standard — 134 500 сом, Advanced — от 245 000 сом. Итоговая стоимость зависит от экранов, функций и интеграций — точную сумму назовём после оценки проекта.",
    },
    { q: "Сколько времени занимает разработка?", a: "Basic — 4 недели, Standard — 6 недель, Advanced — от 8 недель. Точный срок назовём после планирования проекта." },
    { q: "Вы публикуете приложение в Google Play?", a: "Да. Подготовим приложение к проверке Google и опубликуем его в Google Play." },
    {
        q: "Нужен ли аккаунт разработчика Google?",
        a: "Да, для публикации нужен аккаунт Google Play Console. Лучше оформить его на вашу компанию — тогда приложение будет принадлежать вам.",
    },
    { q: "Будет ли приложение работать на разных телефонах?", a: "Да. Адаптируем интерфейс под разные размеры экранов и проверяем работу на популярных моделях смартфонов." },
    { q: "Можно ли потом сделать версию для iOS?", a: "Да. Разработаем нативное iOS-приложение или предложим кроссплатформенный вариант." },
    { q: "Есть ли гарантия на работу?", a: "Да. Гарантия качества или 100% возврат средств." },
];

// ============================================================
// СТРАНИЦА
// ============================================================
export default function AndroidAppDevelopmentPage() {
    const tr = useTr();
    const accent = ANDROID_ACCENT;

    return (
        <main className="mx-auto max-w-[1544px] space-y-28 overflow-x-clip bg-white px-5 pb-32 pt-28 font-sans text-neutral-900 sm:space-y-40 sm:px-10">
            {/* 01 / HERO */}
            <Hero />

            {/* 02 / WHY ANDROID */}
            <section className="space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="02" label="Почему Android">
                        {tr("Миллионы устройств,")} <span className="block text-neutral-300">{tr("одно приложение")}</span>
                    </SectionHeader>
                </Reveal>
                <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12">
                    {WHY_BENTO.map((item, i) => (
                        <Reveal key={item.title} delay={i === 2 ? 100 : 0} className={item.span}>
                            <BentoCard item={item} accent={accent} />
                        </Reveal>
                    ))}
                </div>
                <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3">
                    {WHY_SMALL.map((item, i) => (
                        <Reveal key={item.title} delay={i * 100} className="h-full">
                            <SmallFeatureCard item={item} accent={accent} />
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* 03 / APP FEATURES */}
            <section className="space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="03" label="Возможности приложений">
                        {tr("Всё лучшее из Android")} <span className="block text-neutral-300">{tr("в вашем приложении")}</span>
                    </SectionHeader>
                </Reveal>
                <Reveal>
                    <FeatureGridDark items={FEATURES} cols="lg:grid-cols-4" accent="text-[#3DDC84] group-hover:bg-[#3DDC84]" />
                </Reveal>
            </section>

            {/* 04 / TECHNOLOGIES */}
            <section className="space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="04" label="Технологии">
                        Kotlin, Jetpack Compose, <span className="block text-neutral-300">{tr("Android SDK и API Google")}</span>
                    </SectionHeader>
                </Reveal>
                <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12">
                    {TECH.map((t, i) => (
                        <Reveal key={t.name} delay={i % 2 ? 100 : 0} className={t.span}>
                            <TechCard item={t} accent={accent} />
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* 05 / DEVELOPMENT PROCESS */}
            <section className="space-y-14 sm:space-y-16">
                <Reveal>
                    <SectionHeader num="05" label="Этапы разработки">
                        {tr("От идеи")} <span className="block text-neutral-300">{tr("до Google Play")}</span>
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
                <PricingCards tiers={TIERS} accent={accent} logo={<PlatformLogo id="android" size={22} />} />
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
                    <FaqList items={FAQ} idPrefix="android-faq" />
                </Reveal>
            </section>

            {/* 08 / LET'S TALK — форма заявки */}
            <Reveal>
                <LeadForm
                    id="request"
                    service="mobile-android"
                    serviceTitle="Android App Development"
                    title="Обсудим ваше Android-приложение"
                    text="Расскажите о проекте — поможем определить функции, сроки и бюджет."
                    points={["Гарантия качества или 100% возврат средств", "Публикация в Google Play"]}
                />
            </Reveal>
        </main>
    );
}
