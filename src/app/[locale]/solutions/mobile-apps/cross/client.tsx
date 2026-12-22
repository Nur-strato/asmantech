"use client";

import {
    ArrowRight,
    ArrowUpRight,
    BarChart3,
    BellRing,
    Camera,
    Check,
    Code2,
    Cpu,
    CreditCard,
    Fingerprint,
    Home,
    Layers,
    MapPin,
    Palette,
    Plug,
    Rocket,
    Search,
    ShoppingBag,
    Star,
    UserRound,
    Wallet,
    WifiOff,
    Wrench,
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
    StatusBar,
    TabBar,
    BackLink,
    FeatureGridDark,
    ProcessGrid,
    FaqList,
    CodeBlock,
    BentoCard,
    SmallFeatureCard,
    TechCard,
    PricingCards,
    CROSS_ACCENT,
    VSCODE_THEME,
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
   CROSS-PLATFORM DEVELOPMENT — /solutions/mobile-apps/cross-platform
   ============================================================ */

const VIOLET = CROSS_ACCENT.hex;

// ============================================================
// 01 — HERO: один и тот же экран на iPhone и Android
// ============================================================
const PLACES = [
    { name: "Burger House", tone: "from-amber-200 to-orange-300", time: "25–30 мин" },
    { name: "Sushi Bar", tone: "from-rose-200 to-pink-300", time: "35–40 мин" },
];

// Экран приложения доставки — одинаковый на обеих платформах
function DeliveryScreen({ active }: VisualProps) {
    const tr = useTr();
    return (
        <div className="flex h-full flex-col bg-white text-neutral-900">
            <StatusBar />
            <div className="px-4 pt-6">
                <div className="text-[9px] text-neutral-400">{tr("Доставка")}</div>
                <div className="text-[16px] font-bold tracking-tight">{tr("Что закажем?")}</div>
                <div className="mt-2.5 flex items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1.5 text-[9px] text-neutral-400">
                    <Search size={11} aria-hidden="true" />
                    {tr("Найти блюдо")}
                </div>
                <div className="mt-2.5 flex gap-1.5">
                    {["Все", "Бургеры", "Суши"].map((c, i) => (
                        <span
                            key={c}
                            className={`rounded-full px-2.5 py-1 text-[8.5px] font-semibold ${i === 0 ? "text-white" : "bg-neutral-100 text-neutral-500"}`}
                            style={i === 0 ? { background: VIOLET } : undefined}
                        >
                            {tr(c)}
                        </span>
                    ))}
                </div>
                <div className="mt-3 space-y-2">
                    {PLACES.map((p, i) => (
                        <div key={p.name} {...appear(active, 350 + i * 150)}>
                            <div className="overflow-hidden rounded-2xl bg-neutral-50 ring-1 ring-neutral-100">
                                <div className={`h-[56px] bg-gradient-to-br ${p.tone}`} />
                                <div className="flex items-center justify-between px-2.5 py-2">
                                    <div>
                                        <div className="text-[10px] font-bold">{p.name}</div>
                                        <div className="text-[8.5px] text-neutral-400">{tr(p.time)}</div>
                                    </div>
                                    <span className="inline-flex items-center gap-0.5 text-[9px] font-bold">
                                        <Star size={9} className="fill-amber-400 text-amber-400" aria-hidden="true" />
                                        4.8
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <TabBar icons={[Home, Search, ShoppingBag, UserRound]} accent="text-violet-600" />
        </div>
    );
}

const FLUTTER_SNIPPET: Tok[][] = [
    [["FilledButton", "t"], ["(", "p"]],
    [["  onPressed: ", "p"], ["cart", "p"], [".", "p"], ["checkout", "f"], [",", "p"]],
    [["  child: ", "p"], ["Text", "t"], ["(", "p"], ["'Оформить заказ'", "s"], ["),", "p"]],
    [[")", "p"]],
];

function HeroVisual({ active }: VisualProps) {
    const tr = useTr();
    const at = (delay: number, left: number, top: number, from?: string) => {
        const a = appear(active, delay, from);
        return { className: a.className, style: { ...a.style, position: "absolute" as const, left, top } };
    };
    return (
        <div className="relative shrink-0" style={{ width: 600, height: 520 }}>
            {/* линии: код → обе платформы */}
            <svg viewBox="0 0 600 520" width={600} height={520} className="absolute inset-0" aria-hidden>
                {["M300 370 C 300 330, 170 330, 150 300", "M300 370 C 300 330, 430 330, 450 300"].map((d, i) => (
                    <path
                        key={i}
                        d={d}
                        fill="none"
                        stroke="#A78BFA"
                        strokeWidth="2"
                        strokeDasharray="4 7"
                        strokeLinecap="round"
                        className={`transition-opacity duration-700 motion-reduce:transition-none ${active ? "opacity-70" : "opacity-0"}`}
                        style={{ transitionDelay: active ? `${900 + i * 120}ms` : "0ms" }}
                    />
                ))}
            </svg>

            <div {...at(0, 40, 0, "translate-y-6")}>
                <Phone width={210} height={430} className="-rotate-[4deg]">
                    <DeliveryScreen active={active} />
                </Phone>
            </div>
            <div {...at(100, 350, 0, "translate-y-6")}>
                <Phone width={210} height={430} camera="dot" className="rotate-[4deg]">
                    <DeliveryScreen active={active} />
                </Phone>
            </div>

            {/* подписи платформ */}
            <div {...at(500, 62, 440)}>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] py-1 pl-1 pr-3 text-[12px] font-semibold text-white ring-1 ring-white/15">
                    <PlatformLogo id="ios" size={22} />
                    iOS
                </span>
            </div>
            <div {...at(600, 438, 440)}>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] py-1 pl-1 pr-3 text-[12px] font-semibold text-white ring-1 ring-white/15">
                    <PlatformLogo id="android" size={22} />
                    Android
                </span>
            </div>

            {/* общий код */}
            <div {...at(800, 170, 340, "translate-y-4")} >
                <div className="w-[260px]">
                    <CodeBlock lines={FLUTTER_SNIPPET} active={active} title={tr("один код")} theme={VSCODE_THEME} />
                </div>
            </div>
        </div>
    );
}

function Hero() {
    const tr = useTr();
    const [visualRef, inView] = useInView<HTMLDivElement>(0.25);

    return (
        <section className="space-y-10 sm:space-y-12">
            <Reveal immediate>
                <BackLink href="/solutions/mobile-apps" label="Мобильные приложения" />
            </Reveal>

            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
                <Reveal immediate className="flex flex-col justify-center lg:col-span-6">
                    <span className="inline-flex w-fit items-center gap-2 rounded-full bg-neutral-100 py-1 pl-1 pr-3.5 text-[13px] font-semibold text-neutral-700 sm:text-[14px]">
                        <PlatformLogo id="cross" size={22} ring="ring-neutral-100" />
                        Cross-Platform Development
                    </span>

                    <h1 className="mt-6 text-[44px] font-semibold leading-[0.98] tracking-[-0.055em] text-neutral-950 min-[400px]:text-[48px] sm:text-[72px] lg:text-[60px] xl:text-[76px] 2xl:text-[88px]">
                        {tr("Одно приложение")}{" "}
                        <span className="block">
                            <span className="text-neutral-300">{tr("для")} </span>
                            <span style={{ color: VIOLET }}>{tr("iOS и Android")}</span>
                        </span>
                    </h1>

                    <p className="mt-6 max-w-[42ch] text-[19px] leading-[1.5] text-neutral-500 sm:text-[22px]">
                        {tr("Разрабатываем в Бишкеке кроссплатформенные приложения на одной кодовой базе — быстрее запуск, проще поддержка и единый дизайн на всех устройствах.")}
                    </p>

                    <ul className="mt-8 flex flex-wrap gap-2">
                        {[
                            { node: <PlatformLogo id="ios" size={28} />, label: "iOS" },
                            { node: <PlatformLogo id="android" size={28} />, label: "Android" },
                            {
                                node: (
                                    <span className="grid h-7 w-7 place-items-center rounded-full text-white" style={{ background: VIOLET }}>
                                        <Code2 size={14} aria-hidden="true" />
                                    </span>
                                ),
                                label: "Один код",
                            },
                        ].map((c) => (
                            <li key={c.label} className="inline-flex items-center gap-2 rounded-full bg-white py-1 pl-1 pr-3.5 text-[14px] font-medium text-neutral-800 ring-1 ring-neutral-200">
                                {c.node}
                                {tr(c.label)}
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
                        className="relative flex h-[310px] items-center justify-center overflow-hidden rounded-[28px] bg-neutral-950 min-[420px]:h-[350px] sm:h-[500px] md:h-[580px] lg:h-full lg:min-h-[620px]"
                    >
                        <div aria-hidden className="absolute inset-0" style={gridLines("center")} />
                        <div aria-hidden className="absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/25 blur-[120px]" />
                        <div aria-hidden className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-sky-500/15 blur-[110px]" />
                        <div aria-hidden className="absolute -right-20 top-0 h-72 w-72 rounded-full bg-[#3DDC84]/10 blur-[110px]" />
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
// 02 — WHY CROSS-PLATFORM: визуалы
// ============================================================

// Одна кодовая база → две сборки
const DART_CODE: Tok[][] = [
    [["void ", "k"], ["main", "f"], ["() {", "p"]],
    [["  runApp", "f"], ["(", "p"], ["const ", "k"], ["DeliveryApp", "t"], ["());", "p"]],
    [["}", "p"]],
];

function CodebaseVisual({ active }: VisualProps) {
    const tr = useTr();
    const builds: { id: "ios" | "android"; label: string; store: string }[] = [
        { id: "ios", label: "iOS", store: "App Store" },
        { id: "android", label: "Android", store: "Google Play" },
    ];
    return (
        <div className="flex w-full max-w-[580px] flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-5">
            <div className="w-full max-w-[260px]">
                <CodeBlock lines={DART_CODE} active={active} title="main.dart" theme={VSCODE_THEME} />
            </div>
            <ArrowRight size={20} className="shrink-0 rotate-90 text-neutral-500 sm:rotate-0" aria-hidden="true" />
            <ul className="w-full max-w-[230px] space-y-2">
                {builds.map((b, i) => (
                    <li key={b.id} className="flex items-center gap-2.5 rounded-2xl bg-white/[0.06] py-2 pl-2 pr-3 ring-1 ring-white/10">
                        <PlatformLogo id={b.id} size={32} />
                        <span className="min-w-0 flex-1">
                            <span className="block text-[13px] font-semibold text-white">{b.label}</span>
                            <span className="block text-[10.5px] text-neutral-500">{b.store}</span>
                        </span>
                        <span
                            className={`grid h-5 w-5 place-items-center rounded-full bg-violet-400 text-neutral-950 transition-all duration-500 ${EASE} motion-reduce:transition-none ${
                                active ? "scale-100 opacity-100" : "scale-50 opacity-0"
                            }`}
                            style={{ transitionDelay: active ? `${700 + i * 200}ms` : "0ms" }}
                        >
                            <Check size={11} strokeWidth={3.5} aria-hidden="true" />
                        </span>
                    </li>
                ))}
                <li
                    className={`text-center text-[11px] font-semibold text-violet-300 transition-opacity duration-500 motion-reduce:transition-none ${active ? "opacity-100" : "opacity-0"}`}
                    style={{ transitionDelay: active ? "1200ms" : "0ms" }}
                >
                    {tr("Сборки готовы")}
                </li>
            </ul>
        </div>
    );
}

// Один проект вместо двух
function LaunchVisual({ active }: VisualProps) {
    const tr = useTr();
    const bar = (w: string, color: string, delay: number, label: string) => (
        <div className="flex items-center gap-2">
            <span className="w-[78px] shrink-0 whitespace-nowrap text-[10px] font-semibold text-neutral-500">{label}</span>
            <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-neutral-100">
                <span
                    className={`block h-full origin-left rounded-full transition-transform duration-1000 ${EASE} motion-reduce:transition-none`}
                    style={{ width: w, background: color, transform: active ? "scaleX(1)" : "scaleX(0)", transitionDelay: active ? `${delay}ms` : "0ms" }}
                />
            </span>
        </div>
    );
    return (
        <div className={`w-[270px] space-y-4 ${CARD}`}>
            <div>
                <div className="text-[11.5px] font-bold">{tr("Два нативных проекта")}</div>
                <div className="mt-2 space-y-1.5">
                    {bar("100%", "#0A84FF", 200, "iOS")}
                    {bar("100%", "#3DDC84", 350, "Android")}
                </div>
            </div>
            <div className="border-t border-neutral-100 pt-3.5">
                <div className="flex items-center justify-between">
                    <span className="text-[11.5px] font-bold">{tr("Кроссплатформа")}</span>
                    <span className="rounded-full bg-violet-50 px-2 py-0.5 text-[9.5px] font-semibold" style={{ color: VIOLET }}>
                        {tr("один проект")}
                    </span>
                </div>
                <div className="mt-2">{bar("100%", VIOLET, 600, "iOS + Android")}</div>
            </div>
        </div>
    );
}

// Единый дизайн на обеих платформах
function DesignVisual({ active }: VisualProps) {
    const tr = useTr();
    const mini = (id: "ios" | "android", delay: number) => {
        const a = appear(active, delay, "translate-y-3");
        return (
            <div className={`w-[120px] rounded-[16px] bg-white p-2.5 ring-1 ring-neutral-200 shadow-[0_16px_40px_-20px_rgba(0,0,0,0.3)] ${a.className}`} style={a.style}>
                <div className="flex items-center justify-between">
                    <PlatformLogo id={id} size={18} />
                    <span className="h-1.5 w-8 rounded-full bg-neutral-200" />
                </div>
                <div className="mt-2.5 h-10 rounded-lg bg-gradient-to-br from-violet-200 to-fuchsia-300" />
                <div className="mt-2 h-1.5 w-3/4 rounded-full bg-neutral-300" />
                <div className="mt-1 h-1.5 w-1/2 rounded-full bg-neutral-200" />
                <span className="mt-2.5 block rounded-full py-1 text-center text-[8.5px] font-semibold text-white" style={{ background: VIOLET }}>
                    {tr("Купить")}
                </span>
            </div>
        );
    };
    return (
        <div className="flex items-center gap-3">
            {mini("ios", 200)}
            <span
                className={`grid h-8 w-8 place-items-center rounded-full bg-violet-50 text-[15px] font-bold transition-opacity duration-500 motion-reduce:transition-none ${active ? "opacity-100" : "opacity-0"}`}
                style={{ color: VIOLET, transitionDelay: active ? "600ms" : "0ms" }}
            >
                =
            </span>
            {mini("android", 350)}
        </div>
    );
}

const WHY_BENTO: Bento[] = [
    {
        icon: Code2,
        title: "Одна кодовая база",
        text: "Приложение пишется один раз и собирается сразу для iOS и Android — без двух отдельных проектов и команд.",
        Visual: CodebaseVisual,
        span: "lg:col-span-12",
        dark: true,
    },
    {
        icon: Rocket,
        title: "Быстрее запуск",
        text: "Один проект вместо двух — приложение выходит в App Store и Google Play одновременно.",
        Visual: LaunchVisual,
        span: "lg:col-span-6",
        dark: false,
    },
    {
        icon: Palette,
        title: "Единый дизайн",
        text: "Интерфейс, бренд и пользовательский опыт одинаковы на iPhone и Android-смартфонах.",
        Visual: DesignVisual,
        span: "lg:col-span-6",
        dark: false,
    },
];

const WHY_SMALL: Feature[] = [
    { icon: Wrench, title: "Проще поддержка", text: "Обновления и исправления выходят сразу для обеих платформ." },
    { icon: Wallet, title: "Экономия бюджета", text: "Один проект вместо двух отдельных приложений для iOS и Android." },
    { icon: Cpu, title: "Нативные возможности", text: "Доступ к камере, геолокации, платежам и уведомлениям через нативные модули." },
];

// ============================================================
// 03 — APP FEATURES
// ============================================================
const FEATURES: Feature[] = [
    { icon: Fingerprint, title: "Биометрия и вход через Apple и Google", text: "Face ID, отпечаток пальца и вход без паролей." },
    { icon: CreditCard, title: "Онлайн-платежи", text: "Apple Pay, Google Pay и оплата картой в приложении." },
    { icon: BellRing, title: "Push-уведомления", text: "Единая система уведомлений для iOS и Android." },
    { icon: MapPin, title: "Геолокация и карты", text: "Адреса, маршруты и поиск ближайших точек." },
    { icon: WifiOff, title: "Офлайн-режим", text: "Приложение работает без интернета и синхронизирует данные позже." },
    { icon: Camera, title: "Камера и медиа", text: "Фото, видео и сканирование QR-кодов." },
    { icon: BarChart3, title: "Аналитика", text: "Поведение пользователей на обеих платформах в одном отчёте." },
    { icon: Plug, title: "API и интеграции", text: "CRM, платёжные системы и ваши внутренние сервисы." },
];

// ============================================================
// 04 — TECHNOLOGIES: визуалы
// ============================================================
const FLUTTER_CODE: Tok[][] = [
    [["class ", "k"], ["OrderButton ", "t"], ["extends ", "k"], ["StatelessWidget", "t"], [" {", "p"]],
    [["  @override", "k"]],
    [["  ", "p"], ["Widget ", "t"], ["build", "f"], ["(", "p"], ["BuildContext ", "t"], ["context) {", "p"]],
    [["    return ", "k"], ["FilledButton", "t"], ["(", "p"]],
    [["      onPressed: cart.", "p"], ["checkout", "f"], [",", "p"]],
    [["      child: ", "p"], ["Text", "t"], ["(", "p"], ["'Оформить заказ'", "s"], ["),", "p"]],
    [["    );", "p"]],
    [["  }", "p"]],
    [["}", "p"]],
];

const RN_CODE: Tok[][] = [
    [["<", "p"], ["Pressable ", "t"], ["onPress", "f"], ["={checkout}>", "p"]],
    [["  <", "p"], ["Text", "t"], [">", "p"], ["Оформить заказ", "s"], ["</", "p"], ["Text", "t"], [">", "p"]],
    [["</", "p"], ["Pressable", "t"], [">", "p"]],
];

function FlutterVisual({ active }: VisualProps) {
    return <CodeBlock lines={FLUTTER_CODE} active={active} title="order_button.dart" theme={VSCODE_THEME} />;
}

function ReactNativeVisual({ active }: VisualProps) {
    const tr = useTr();
    return (
        <div className="flex w-full flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <div className="w-full max-w-[270px]">
                <CodeBlock lines={RN_CODE} active={active} title="OrderButton.tsx" theme={VSCODE_THEME} />
            </div>
            <ArrowRight size={18} className="shrink-0 rotate-90 text-neutral-400 sm:rotate-0" aria-hidden="true" />
            <div className="space-y-2">
                {(["ios", "android"] as const).map((id, i) => (
                    <div key={id} className="flex w-[160px] items-center gap-2 rounded-[14px] bg-neutral-50 p-2 ring-1 ring-neutral-200">
                        <PlatformLogo id={id} size={20} />
                        <span
                            className={`flex-1 rounded-full py-1.5 text-center text-[9.5px] font-semibold text-white transition-transform duration-300 motion-reduce:transition-none ${active ? "scale-100" : "scale-95"}`}
                            style={{ background: VIOLET, transitionDelay: active ? `${600 + i * 150}ms` : "0ms" }}
                        >
                            {tr("Оформить заказ")}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}

// Нативные модули: общий код + Swift и Kotlin там, где нужно
function NativeModulesVisual({ active }: VisualProps) {
    const tr = useTr();
    const side = (lang: string, platform: "ios" | "android", delay: number) => {
        const a = appear(active, delay, "translate-y-2");
        return (
            <div className={`flex flex-col items-center gap-2 ${a.className}`} style={a.style}>
                <PlatformLogo id={platform} size={34} />
                <span className="rounded-full bg-neutral-100 px-3 py-1 font-mono text-[11px] font-semibold text-neutral-700">{lang}</span>
            </div>
        );
    };
    return (
        <div className="flex flex-col items-center">
            <span
                className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-[12.5px] font-semibold text-white shadow-[0_16px_40px_-16px_rgba(124,58,237,0.7)] transition-all duration-500 ${EASE} motion-reduce:transition-none ${
                    active ? "scale-100 opacity-100" : "scale-95 opacity-0"
                }`}
                style={{ background: VIOLET }}
            >
                <Layers size={15} aria-hidden="true" />
                {tr("Общий код")}
            </span>
            <svg viewBox="0 0 220 50" width={220} height={50} aria-hidden>
                {["M110 0 C 110 30, 30 20, 30 50", "M110 0 C 110 30, 190 20, 190 50"].map((d, i) => (
                    <path
                        key={i}
                        d={d}
                        fill="none"
                        stroke="#C4B5FD"
                        strokeWidth="2"
                        strokeDasharray="4 6"
                        className={`transition-opacity duration-500 motion-reduce:transition-none ${active ? "opacity-100" : "opacity-0"}`}
                        style={{ transitionDelay: active ? `${300 + i * 100}ms` : "0ms" }}
                    />
                ))}
            </svg>
            <div className="flex w-[220px] justify-between">
                {side("Swift", "ios", 500)}
                {side("Kotlin", "android", 650)}
            </div>
        </div>
    );
}

// APIs: сервисы и интеграции
const APIS = ["Firebase", "Google Maps", "Apple Pay", "Google Pay", "Push Notifications", "In-App Purchases", "Camera", "Biometrics", "Deep Links", "REST API"];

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
                            accent ? "bg-violet-400/15 text-violet-300 ring-violet-400/30" : "bg-white/[0.06] text-neutral-200 ring-white/10"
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
        name: "Flutter",
        tag: "Фреймворк",
        text: "Фреймворк Google для красивых и быстрых приложений: один код — одинаковый интерфейс на iOS и Android.",
        dark: true,
        span: "lg:col-span-7",
        Visual: FlutterVisual,
    },
    {
        name: "React Native",
        tag: "Фреймворк",
        text: "Фреймворк Meta на JavaScript и TypeScript: быстрая разработка и большая экосистема готовых решений.",
        dark: false,
        span: "lg:col-span-5",
        Visual: ReactNativeVisual,
    },
    {
        name: "Нативные модули",
        tag: "Платформа",
        text: "Когда нужно — подключаем нативный код на Swift и Kotlin для доступа к любым возможностям устройства.",
        dark: false,
        span: "lg:col-span-5",
        Visual: NativeModulesVisual,
    },
    {
        name: "APIs",
        tag: "Интеграции",
        text: "Платежи, карты, push, камера, биометрия — и интеграции с вашими сервисами через REST API.",
        dark: true,
        span: "lg:col-span-7",
        Visual: ApisVisual,
    },
];

// ============================================================
// 05 — DEVELOPMENT PROCESS
// ============================================================
const STEPS: Step[] = [
    { title: "Обсуждение и аналитика", text: "Разбираем идею, аудиторию, функции и выбираем подходящий фреймворк." },
    { title: "Прототип и дизайн", text: "Создаём единый дизайн, который естественно выглядит на iOS и Android." },
    { title: "Разработка", text: "Пишем одно приложение на Flutter или React Native и подключаем интеграции." },
    { title: "Тестирование", text: "Проверяем на iPhone и Android-смартфонах, через TestFlight и закрытое тестирование Google Play." },
    { title: "Публикация", text: "Публикуем приложение в App Store и Google Play." },
    { title: "Поддержка и развитие", text: "Выпускаем обновления сразу для обеих платформ." },
];

// ============================================================
// 06 — PRICING
// ============================================================
const TIERS: Tier[] = [
    {
        name: "Basic",
        text: "Для запуска идеи и проверки спроса.",
        price: "190 000",
        term: "4 недели",
        features: ["Ключевые экраны и навигация", "Единый дизайн для iOS и Android", "Push-уведомления", "Публикация в App Store и Google Play"],
    },
    {
        name: "Standard",
        text: "Для полноценного продукта с личным кабинетом и оплатой.",
        price: "369 000",
        term: "6 недель",
        dark: true,
        features: ["Всё из Basic", "Авторизация и личный кабинет", "Онлайн-оплата, Apple Pay и Google Pay", "Интеграция с CRM или вашим API", "Административная панель"],
    },
    {
        name: "Advanced",
        text: "Для сложных сервисов с нестандартной логикой.",
        price: "690 000",
        from: true,
        term: "от 8 недель",
        features: ["Всё из Standard", "Сложная бизнес-логика и офлайн-режим", "Нативные модули на Swift и Kotlin", "Кастомные анимации", "Адаптация под планшеты"],
    },
];

// ============================================================
// 07 — FAQ
// ============================================================
const FAQ: FaqItem[] = [
    {
        q: "Сколько стоит кроссплатформенное приложение?",
        a: "Basic — 190 000 сом, Standard — 369 000 сом, Advanced — от 690 000 сом. До 31 декабря скидка 50%: Basic — 95 000 сом, Standard — 184 500 сом, Advanced — от 345 000 сом. Цена включает обе платформы — iOS и Android. Точную сумму назовём после оценки проекта.",
    },
    { q: "Сколько времени занимает разработка?", a: "Basic — 4 недели, Standard — 6 недель, Advanced — от 8 недель. Точный срок назовём после планирования проекта." },
    {
        q: "Чем кроссплатформа отличается от нативной разработки?",
        a: "Нативное приложение пишется отдельно для iOS и Android. Кроссплатформенное — один раз для обеих платформ: это быстрее и выгоднее двух отдельных приложений. Нативная разработка оправдана для сложной графики и глубокой интеграции с системой.",
    },
    {
        q: "Будет ли приложение работать так же быстро, как нативное?",
        a: "Для большинства бизнес-приложений — да: Flutter и React Native обеспечивают плавную работу интерфейса. Если нужно, критичные части пишем нативно.",
    },
    {
        q: "Flutter или React Native — что выбрать?",
        a: "Подберём под ваш проект: учитываем функции, требования к интерфейсу и планы развития. Оба фреймворка подходят для коммерческих приложений.",
    },
    {
        q: "Вы публикуете приложение в App Store и Google Play?",
        a: "Да, опубликуем в обоих магазинах. Для этого нужны аккаунты Apple Developer Program и Google Play Console — лучше оформить их на вашу компанию.",
    },
    { q: "Есть ли гарантия на работу?", a: "Да. Гарантия качества или 100% возврат средств." },
];

// ============================================================
// СТРАНИЦА
// ============================================================
export default function CrossPlatformDevelopmentPage() {
    const tr = useTr();
    const accent = CROSS_ACCENT;

    return (
        <main className="mx-auto max-w-[1544px] space-y-28 overflow-x-clip bg-white px-5 pb-32 pt-28 font-sans text-neutral-900 sm:space-y-40 sm:px-10">
            {/* 01 / HERO */}
            <Hero />

            {/* 02 / WHY CROSS-PLATFORM */}
            <section className="space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="02" label="Почему кроссплатформа">
                        {tr("Один код,")} <span className="block text-neutral-300">{tr("две платформы")}</span>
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
                        {tr("Все функции")} <span className="block text-neutral-300">{tr("на iOS и Android")}</span>
                    </SectionHeader>
                </Reveal>
                <Reveal>
                    <FeatureGridDark items={FEATURES} cols="lg:grid-cols-4" accent="text-violet-300 group-hover:bg-violet-300" />
                </Reveal>
            </section>

            {/* 04 / TECHNOLOGIES */}
            <section className="space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="04" label="Технологии">
                        {tr("Flutter и React Native")}{" "}
                        <span className="block text-neutral-300">{tr("с нативными модулями")}</span>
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
                        {tr("От идеи")} <span className="block text-neutral-300">{tr("до App Store и Google Play")}</span>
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
                        {tr("Три пакета")} <span className="block text-neutral-300">{tr("для двух платформ")}</span>
                    </SectionHeader>
                </Reveal>
                <PricingCards tiers={TIERS} accent={accent} logo={<PlatformLogo id="cross" size={20} ring="ring-transparent" />} />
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
                    <FaqList items={FAQ} idPrefix="cross-faq" />
                </Reveal>
            </section>

            {/* 08 / LET'S TALK — форма заявки */}
            <Reveal>
                <LeadForm
                    id="request"
                    service="mobile-cross-platform"
                    serviceTitle="Cross-Platform Development"
                    title="Обсудим ваше приложение для iOS и Android"
                    text="Расскажите о проекте — подберём фреймворк, определим функции, сроки и бюджет."
                    points={["Гарантия качества или 100% возврат средств", "Публикация в App Store и Google Play"]}
                />
            </Reveal>
        </main>
    );
}
