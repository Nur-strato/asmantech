"use client";

/* ============================================================
   ОБЩИЕ КОМПОНЕНТЫ РАЗДЕЛА «МОБИЛЬНЫЕ ПРИЛОЖЕНИЯ»
   Используются на /solutions/mobile-apps и на страницах услуг:
   /ios, /android, /cross.
   ============================================================ */

import React, { useEffect, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowUpRight, BellRing, Check, Clock, Menu, Plus, Star, Truck, type LucideIcon } from "lucide-react";
import { useTr } from "@/i18n/tr";
import { PromoStack } from "@/components/ui/promo-price";
import { FaqJsonLd } from "@/components/seo/json-ld";

// ============================================================
// ДЕКОРАТИВНЫЕ ФОНЫ (как на странице SEO)
// ============================================================
export const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";
export const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/70 focus-visible:ring-offset-2";

export const gridLines = (maskAt: string): React.CSSProperties => ({
    backgroundImage:
        "linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)",
    backgroundSize: "48px 48px",
    maskImage: `radial-gradient(ellipse at ${maskAt}, black 10%, transparent 70%)`,
    WebkitMaskImage: `radial-gradient(ellipse at ${maskAt}, black 10%, transparent 70%)`,
});

export const DOT_PATTERN: React.CSSProperties = {
    backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.07) 1px, transparent 1px)",
    backgroundSize: "16px 16px",
};

/** Белая карточка внутри мини-визуалов */
export const MOCK_CARD = "rounded-[18px] bg-white p-4 text-neutral-900 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)] ring-1 ring-neutral-200";

// ============================================================
// ТИПЫ
// ============================================================
export type Platform = "ios" | "android" | "cross";
export type VisualProps = { active: boolean };
export type Feature = { icon: LucideIcon; title: string; text: string };
export type Step = { title: string; text: string };
export type FaqItem = { q: string; a: string };
export type Bento = { icon: LucideIcon; title: string; text: string; Visual: React.ComponentType<VisualProps>; span: string; dark: boolean };
export type Tech = { name: string; tag: string; text: string; dark: boolean; span: string; Visual: React.ComponentType<VisualProps> };
/* price — цена в сомах; from: true — показываем «от» перед ценой */
export type Tier = { name: string; text: string; price: string; from?: boolean; term: string; features: string[]; dark?: boolean };

// ============================================================
// ЦВЕТА ПЛАТФОРМ
// ============================================================
export type Accent = {
    /** цвет текста и иконок на светлом фоне */
    hex: string;
    /** светлая подложка под иконку */
    soft: string;
    /** цвет иконок на тёмном фоне */
    onDark: string;
    /** мягкое свечение в тёмных карточках */
    glow: string;
    /** яркое свечение (карточки услуг, тёмный тариф) */
    glowStrong: string;
};

export const IOS_ACCENT: Accent = {
    hex: "#0A84FF",
    soft: "bg-sky-50",
    onDark: "text-sky-300",
    glow: "bg-[#0A84FF]/20",
    glowStrong: "bg-sky-500/30",
};

export const ANDROID_ACCENT: Accent = {
    hex: "#0F9D58",
    soft: "bg-emerald-50",
    onDark: "text-[#3DDC84]",
    glow: "bg-[#3DDC84]/20",
    glowStrong: "bg-[#3DDC84]/25",
};

export const CROSS_ACCENT: Accent = {
    hex: "#7C3AED",
    soft: "bg-violet-50",
    onDark: "text-violet-300",
    glow: "bg-violet-500/20",
    glowStrong: "bg-purple-500/35",
};

// ============================================================
// ХУКИ И АНИМАЦИЯ ПОЯВЛЕНИЯ
// ============================================================

// Срабатывает один раз, когда элемент появился в зоне видимости
export function useInView<T extends Element>(threshold = 0.35) {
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

export function Reveal({
    children,
    delay = 0,
    className = "",
    immediate = false,
}: {
    children: React.ReactNode;
    delay?: number;
    className?: string;
    /** Первый экран: появляется CSS-анимацией сразу при загрузке, не дожидаясь JS (быстрый LCP) */
    immediate?: boolean;
}) {
    const [ref, shown] = useInView<HTMLDivElement>(0.12);
    if (immediate) {
        return (
            <div className={`reveal-in ${className}`} style={{ animationDelay: `${delay}ms` }}>
                {children}
            </div>
        );
    }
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

// Появление элемента мокапа с задержкой (для анимаций внутри экранов)
export const appear = (active: boolean, delay: number, from = "translate-y-2") => ({
    className: `transition-all duration-500 ${EASE} motion-reduce:transition-none ${active ? "translate-y-0 translate-x-0 opacity-100" : `${from} opacity-0`}`,
    style: { transitionDelay: active ? `${delay}ms` : "0ms" },
});

// ============================================================
// ЗАГОЛОВОК РАЗДЕЛА (номер + подпись + крупный h2)
// ============================================================
export function SectionHeader({ num, label, children }: { num: string; label: string; children?: React.ReactNode }) {
    const tr = useTr();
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
                <h2 className="text-[38px] font-semibold leading-[1.02] tracking-[-0.045em] text-neutral-950 sm:text-6xl lg:text-[72px]">{children}</h2>
            )}
        </div>
    );
}

// ============================================================
// ССЫЛКА «НАЗАД» (страницы услуг → раздел)
// ============================================================
export function BackLink({ href, label }: { href: string; label: string }) {
    const tr = useTr();
    return (
        <Link
            href={href}
            className={`group inline-flex items-center gap-2 rounded-full py-1 pr-3 text-[14px] font-semibold text-neutral-500 transition-colors duration-300 hover:text-neutral-950 ${FOCUS}`}
        >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 transition-colors duration-300 group-hover:border-neutral-950">
                <ArrowLeft size={15} className={`transition-transform duration-500 ${EASE} group-hover:-translate-x-0.5`} aria-hidden="true" />
            </span>
            {tr(label)}
        </Link>
    );
}

// ============================================================
// ПЛАТФОРМЫ: плитки-логотипы
// ============================================================

// Логотип Apple
export function AppleGlyph({ size }: { size: number }) {
    return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden>
            <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
        </svg>
    );
}

// Голова Android-робота
export function AndroidGlyph({ size }: { size: number }) {
    return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden>
            <path d="M3.5 18a8.5 8.5 0 0 1 17 0Z" fill="currentColor" />
            <path d="M7 10.6 5.4 7.9M17 10.6l1.6-2.7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="8.9" cy="14.6" r="1.05" fill="#3DDC84" />
            <circle cx="15.1" cy="14.6" r="1.05" fill="#3DDC84" />
        </svg>
    );
}

export function PlatformLogo({ id, size = 40, ring = "ring-neutral-950" }: { id: Platform; size?: number; ring?: string }) {
    const box = { width: size, height: size };
    const base = "flex shrink-0 items-center justify-center rounded-[12px] shadow-[0_8px_20px_-10px_rgba(0,0,0,0.5)]";

    if (id === "cross")
        return (
            <span className="flex -space-x-2">
                {(["ios", "android"] as const).map((p) => (
                    <span key={p} className={`rounded-[13px] ring-2 ${ring}`}>
                        <PlatformLogo id={p} size={size} />
                    </span>
                ))}
            </span>
        );
    if (id === "android")
        return (
            <span className={`${base} bg-[#3DDC84] text-white`} style={box}>
                <AndroidGlyph size={Math.round(size * 0.62)} />
            </span>
        );
    return (
        <span className={`${base} bg-white text-neutral-950 ring-1 ring-black/5`} style={box}>
            <AppleGlyph size={Math.round(size * 0.52)} />
        </span>
    );
}

// ============================================================
// УСТРОЙСТВА (телефон, планшет, статус-бар, таб-бар)
// ============================================================
export function Phone({
    children,
    width,
    height,
    camera = "island",
    className = "",
    style,
}: {
    children: React.ReactNode;
    width: number;
    height: number;
    camera?: "island" | "dot";
    className?: string;
    style?: React.CSSProperties;
}) {
    return (
        <div
            className={`relative shrink-0 rounded-[40px] bg-neutral-900 p-[7px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.85)] ring-1 ring-white/10 ${className}`}
            style={{ width, height, ...style }}
        >
            <div className="relative h-full overflow-hidden rounded-[33px] bg-white">
                {camera === "island" ? (
                    <span className="absolute left-1/2 top-2 z-20 h-[18px] -translate-x-1/2 rounded-full bg-neutral-950" style={{ width: Math.round(width * 0.22) }} />
                ) : (
                    <span className="absolute left-1/2 top-2.5 z-20 h-[11px] w-[11px] -translate-x-1/2 rounded-full bg-neutral-950" />
                )}
                {children}
            </div>
        </div>
    );
}

export function TabletFrame({ children, width, height }: { children: React.ReactNode; width: number; height: number }) {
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

export function StatusBar({ dark = false }: { dark?: boolean }) {
    const c = dark ? "bg-white" : "bg-neutral-900";
    return (
        <div className={`flex items-center justify-between px-5 pt-2.5 text-[9.5px] font-semibold tabular-nums ${dark ? "text-white" : "text-neutral-900"}`}>
            <span>9:41</span>
            <span className="flex items-end gap-[2px]">
                {[4, 6, 8].map((h) => (
                    <span key={h} className={`w-[2.5px] rounded-full ${c}`} style={{ height: h }} />
                ))}
                <span className={`ml-1 h-[8px] w-[15px] rounded-[3px] border ${dark ? "border-white/70" : "border-neutral-900/70"} p-[1px]`}>
                    <span className={`block h-full w-3/4 rounded-[1px] ${c}`} />
                </span>
            </span>
        </div>
    );
}

export function TabBar({ icons, accent = "text-[#058447]", dark = false }: { icons: LucideIcon[]; accent?: string; dark?: boolean }) {
    return (
        <div className={`mt-auto flex items-center justify-around border-t px-3 pb-4 pt-2.5 ${dark ? "border-white/10" : "border-neutral-100"}`}>
            {icons.map((I, i) => (
                <I key={i} size={15} strokeWidth={2.2} className={i === 0 ? accent : dark ? "text-neutral-600" : "text-neutral-300"} aria-hidden="true" />
            ))}
        </div>
    );
}

// ============================================================
// ЭКРАНЫ ПРИЛОЖЕНИЙ
// ============================================================

// iOS: крупный заголовок, сгруппированные карточки
export function IosScreen({ active }: { active: boolean }) {
    const tr = useTr();
    return (
        <div className="flex h-full flex-col bg-[#F2F2F7] text-neutral-900">
            <StatusBar />
            <div className="px-4 pt-7">
                <div className="font-mono text-[7.5px] uppercase tracking-[0.16em] text-neutral-400">{tr("Понедельник, 12 мая")}</div>
                <div className="text-[22px] font-bold leading-tight tracking-[-0.03em]">{tr("Сегодня")}</div>

                <div className="mt-3 rounded-2xl bg-white p-3 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                    <div className="flex items-center gap-2">
                        <span className="grid h-7 w-7 place-items-center rounded-[9px] bg-sky-500 text-white">
                            <Truck size={13} aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1">
                            <div className="text-[10.5px] font-semibold">{tr("Заказ в пути")}</div>
                            <div className="text-[8.5px] text-neutral-400">{tr("Доставка сегодня")}</div>
                        </div>
                    </div>
                    <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-neutral-100">
                        <div
                            className={`h-full origin-left rounded-full bg-sky-500 transition-transform duration-1000 ${EASE} motion-reduce:transition-none`}
                            style={{ width: "72%", transform: active ? "scaleX(1)" : "scaleX(0)", transitionDelay: active ? "300ms" : "0ms" }}
                        />
                    </div>
                </div>

                <div className="mt-2 divide-y divide-neutral-100 rounded-2xl bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                    {[
                        { icon: Star, label: "Бонусы", value: "1 250", tone: "bg-amber-400" },
                        { icon: BellRing, label: "Уведомления", value: "3", tone: "bg-rose-500" },
                    ].map(({ icon: I, label, value, tone }) => (
                        <div key={label} className="flex items-center gap-2 px-3 py-2.5">
                            <span className={`grid h-6 w-6 place-items-center rounded-[7px] text-white ${tone}`}>
                                <I size={11} aria-hidden="true" />
                            </span>
                            <span className="flex-1 text-[10px] font-medium">{tr(label)}</span>
                            <span className="text-[10px] font-semibold tabular-nums text-neutral-400">{value}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

// Android: верхняя панель, чипы, плавающая кнопка
export function AndroidScreen({ active }: { active: boolean }) {
    const tr = useTr();
    return (
        <div className="relative flex h-full flex-col bg-[#F4F8F5] text-neutral-900">
            <StatusBar />
            <div className="flex items-center gap-3 px-4 pt-5">
                <Menu size={15} aria-hidden="true" />
                <span className="flex-1 text-[14px] font-semibold tracking-tight">{tr("Главная")}</span>
                <span className="h-6 w-6 rounded-full bg-gradient-to-br from-emerald-300 to-teal-500" />
            </div>
            <div className="mt-3 flex gap-1.5 px-4">
                {["Все", "Новые", "Популярные"].map((c, i) => (
                    <span
                        key={c}
                        className={`rounded-lg px-2.5 py-1 text-[8.5px] font-semibold ${i === 0 ? "bg-[#C8F0D6] text-[#0B5A2E]" : "bg-white text-neutral-500 ring-1 ring-neutral-200"}`}
                    >
                        {tr(c)}
                    </span>
                ))}
            </div>
            <div className="mt-3 space-y-2 px-4">
                {[
                    { tone: "from-emerald-200 to-teal-300", w: "w-3/4" },
                    { tone: "from-amber-200 to-orange-300", w: "w-2/3" },
                    { tone: "from-sky-200 to-indigo-300", w: "w-1/2" },
                ].map((r, i) => (
                    <div key={i} {...appear(active, 250 + i * 130)}>
                        <div className="flex items-center gap-2.5 rounded-2xl bg-white p-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
                            <span className={`h-9 w-9 shrink-0 rounded-xl bg-gradient-to-br ${r.tone}`} />
                            <span className="flex-1 space-y-1.5">
                                <span className={`block h-1.5 rounded-full bg-neutral-300 ${r.w}`} />
                                <span className="block h-1.5 w-1/3 rounded-full bg-neutral-200" />
                            </span>
                        </div>
                    </div>
                ))}
            </div>
            <span className="absolute bottom-[120px] right-4 grid h-10 w-10 place-items-center rounded-2xl bg-[#3DDC84] text-[#0B3D21] shadow-[0_8px_16px_-6px_rgba(0,0,0,0.35)]">
                <Plus size={18} strokeWidth={2.5} aria-hidden="true" />
            </span>
        </div>
    );
}

// ============================================================
// КОД (окно редактора с подсветкой)
// ============================================================
export type TokKind = "k" | "t" | "s" | "f" | "p";
export type Tok = [string, TokKind];
export type CodeTheme = { bg: string; tok: Record<TokKind, string> };

/** Xcode (по умолчанию) */
export const XCODE_THEME: CodeTheme = {
    bg: "bg-[#1F1F24]",
    tok: {
        k: "text-[#FF7AB2]", // ключевые слова
        t: "text-[#6BDFFF]", // типы
        s: "text-[#FF8170]", // строки
        f: "text-[#67B7A4]", // функции
        p: "text-neutral-200", // остальное
    },
};

/** Android Studio (Darcula) */
export const ANDROID_STUDIO_THEME: CodeTheme = {
    bg: "bg-[#1E1F22]",
    tok: {
        k: "text-[#CF8E6D]",
        t: "text-[#C77DBB]",
        s: "text-[#6AAB73]",
        f: "text-[#56A8F5]",
        p: "text-[#BCBEC4]",
    },
};

/** VS Code (Dark+) */
export const VSCODE_THEME: CodeTheme = {
    bg: "bg-[#1E1E1E]",
    tok: {
        k: "text-[#C586C0]",
        t: "text-[#4EC9B0]",
        s: "text-[#CE9178]",
        f: "text-[#DCDCAA]",
        p: "text-[#D4D4D4]",
    },
};

export function CodeBlock({ lines, active, title, theme = XCODE_THEME }: { lines: Tok[][]; active: boolean; title: string; theme?: CodeTheme }) {
    const tr = useTr();
    return (
        <div className={`w-full max-w-[380px] overflow-hidden rounded-[14px] text-left shadow-[0_30px_60px_-24px_rgba(0,0,0,0.7)] ring-1 ring-white/10 ${theme.bg}`}>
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
                            {ln.length
                                ? ln.map(([t, k], j) => (
                                      <span key={j} className={theme.tok[k]}>
                                          {k === "s" ? tr(t) : t}
                                      </span>
                                  ))
                                : " "}
                        </div>
                    );
                })}
            </pre>
        </div>
    );
}

// ============================================================
// КАРТОЧКИ «ПОЧЕМУ ПЛАТФОРМА»
// ============================================================
export function BentoCard({ item, accent = IOS_ACCENT }: { item: Bento; accent?: Accent }) {
    const tr = useTr();
    const [visualRef, inView] = useInView<HTMLDivElement>(0.4);
    const { icon: Icon, title, text, Visual, dark } = item;

    if (dark) {
        return (
            <article className="relative h-full overflow-hidden rounded-[28px] bg-neutral-950 p-2 text-white">
                <div className="grid items-stretch gap-2 lg:grid-cols-12">
                    <div className="flex flex-col justify-between gap-10 p-5 sm:p-8 lg:col-span-5">
                        <span className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/15 ${accent.onDark}`}>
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
                        <div aria-hidden className={`absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px] ${accent.glow}`} />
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
                    style={{ color: accent.hex }}
                >
                    <Icon size={19} strokeWidth={2} aria-hidden="true" />
                </span>
            </div>
        </article>
    );
}

export function SmallFeatureCard({ item, accent = IOS_ACCENT }: { item: Feature; accent?: Accent }) {
    const tr = useTr();
    const { icon: Icon, title, text } = item;
    return (
        <article className="h-full rounded-[28px] border border-neutral-200/80 bg-white p-7 sm:p-8">
            <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${accent.soft}`} style={{ color: accent.hex }}>
                <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <h3 className="mt-8 text-[20px] font-semibold leading-tight tracking-[-0.025em] text-neutral-950 sm:text-[22px]">{tr(title)}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-neutral-500">{tr(text)}</p>
        </article>
    );
}

// ============================================================
// ВОЗМОЖНОСТИ: тёмная сетка карточек
// ============================================================
export function FeatureGridDark({
    items,
    cols = "lg:grid-cols-3",
    accent = "text-emerald-400 group-hover:bg-emerald-400",
}: {
    items: Feature[];
    /** колонки на десктопе */
    cols?: string;
    /** цвет иконки и её фона при наведении */
    accent?: string;
}) {
    const tr = useTr();
    return (
        <div className="relative overflow-hidden rounded-[28px] bg-neutral-950 p-2">
            <div aria-hidden className="absolute inset-0" style={gridLines("70% 20%")} />
            <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-emerald-500/20 blur-[110px]" />
            <ul className={`relative grid grid-cols-1 gap-px overflow-hidden rounded-[22px] bg-white/10 sm:grid-cols-2 ${cols}`}>
                {items.map(({ icon: Icon, title, text }, i) => (
                    <li key={title} className="group bg-neutral-950/90 p-6 transition-colors duration-500 hover:bg-neutral-900 sm:p-8">
                        <div className="flex items-center justify-between">
                            <span
                                className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.06] ring-1 ring-white/10 transition-colors duration-500 group-hover:text-neutral-950 ${accent}`}
                            >
                                <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
                            </span>
                            <span className="font-mono text-[12px] font-semibold tabular-nums text-neutral-600">{String(i + 1).padStart(2, "0")}</span>
                        </div>
                        <h3 className="mt-10 text-[20px] font-semibold leading-tight tracking-[-0.025em] text-white sm:text-[22px]">{tr(title)}</h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-neutral-400">{tr(text)}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}

// ============================================================
// ТЕХНОЛОГИИ
// ============================================================
export function TechCard({ item, accent = IOS_ACCENT }: { item: Tech; accent?: Accent }) {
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
                        <div aria-hidden className={`absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px] ${accent.glow}`} />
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
// ЭТАПЫ РАБОТЫ
// ============================================================
export function ProcessGrid({ steps }: { steps: Step[] }) {
    const tr = useTr();
    return (
        <ol className="grid grid-cols-1 gap-px overflow-hidden rounded-[28px] bg-neutral-200/80 ring-1 ring-neutral-200/80 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((s, i) => (
                <li key={s.title} className="group bg-white p-6 transition-colors duration-500 hover:bg-neutral-50 sm:p-8">
                    <span className="inline-flex h-10 min-w-10 items-center justify-center rounded-full border border-neutral-200 px-3 font-mono text-[13px] font-semibold tabular-nums text-neutral-950 transition-colors duration-500 group-hover:border-neutral-950 group-hover:bg-neutral-950 group-hover:text-white">
                        {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-10 text-[20px] font-semibold leading-tight tracking-[-0.025em] text-neutral-950 sm:text-[22px]">{tr(s.title)}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-neutral-500">{tr(s.text)}</p>
                </li>
            ))}
        </ol>
    );
}

// ============================================================
// СТОИМОСТЬ: три пакета
// ============================================================
export function PricingCards({ tiers, accent = IOS_ACCENT, logo }: { tiers: Tier[]; accent?: Accent; logo?: React.ReactNode }) {
    const tr = useTr();
    return (
        <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-3">
            {tiers.map((t, i) => (
                <Reveal key={t.name} delay={i * 100} className="h-full">
                    <article
                        className={`relative flex h-full flex-col overflow-hidden rounded-[28px] p-7 sm:p-9 ${
                            t.dark ? "bg-neutral-950 text-white" : "border border-neutral-200/80 bg-white text-neutral-950"
                        }`}
                    >
                        {t.dark && (
                            <>
                                <div aria-hidden className="absolute inset-0" style={gridLines("top right")} />
                                <div aria-hidden className={`absolute -right-20 -top-20 h-64 w-64 rounded-full blur-[100px] ${accent.glowStrong}`} />
                            </>
                        )}
                        <div className="relative flex items-center justify-between">
                            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                                {tr("Пакет")} {String(i + 1).padStart(2, "0")}
                            </span>
                            {logo}
                        </div>
                        <h3 className="relative mt-8 text-[30px] font-semibold leading-none tracking-[-0.04em] sm:text-[36px]">{tr(t.name)}</h3>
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
                                        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${t.dark ? `bg-white/10 ${accent.onDark}` : accent.soft}`}
                                        style={t.dark ? undefined : { color: accent.hex }}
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
// FAQ (аккордеон)
// ============================================================
export function FaqList({ items, idPrefix }: { items: FaqItem[]; idPrefix: string }) {
    const tr = useTr();
    const [open, setOpen] = useState<number | null>(0);

    const translatedFaq = items.map((it) => ({ q: tr(it.q), a: tr(it.a) }));

    return (
        <>
            <FaqJsonLd items={translatedFaq} />
            <ul className="border-b border-neutral-200">
            {items.map((it, i) => {
                const isOpen = open === i;
                const btnId = `${idPrefix}-q-${i}`;
                const panelId = `${idPrefix}-a-${i}`;
                return (
                    <li key={it.q} className="border-t border-neutral-200">
                        <h3>
                            <button
                                id={btnId}
                                type="button"
                                aria-expanded={isOpen}
                                aria-controls={panelId}
                                onClick={() => setOpen(isOpen ? null : i)}
                                className={`group flex w-full cursor-pointer items-center justify-between gap-6 rounded-[18px] py-7 text-left sm:py-8 ${FOCUS}`}
                            >
                                <span
                                    className={`text-[20px] font-semibold leading-snug tracking-[-0.025em] transition-colors duration-300 sm:text-[26px] ${
                                        isOpen ? "text-neutral-950" : "text-neutral-800 group-hover:text-neutral-950"
                                    }`}
                                >
                                    {tr(it.q)}
                                </span>
                                <span
                                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${EASE} ${
                                        isOpen
                                            ? "rotate-45 bg-neutral-950 text-white"
                                            : "border border-neutral-200 text-neutral-600 group-hover:border-neutral-950 group-hover:text-neutral-950"
                                    }`}
                                >
                                    <Plus size={18} aria-hidden="true" />
                                </span>
                            </button>
                        </h3>
                        <div
                            id={panelId}
                            role="region"
                            aria-labelledby={btnId}
                            className={`grid transition-[grid-template-rows] duration-500 ${EASE} motion-reduce:transition-none ${
                                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                            }`}
                        >
                            <div className="overflow-hidden">
                                <p className="max-w-3xl pb-8 pr-14 text-[16px] leading-relaxed text-neutral-500 sm:text-[18px]">{tr(it.a)}</p>
                            </div>
                        </div>
                    </li>
                );
            })}
            </ul>
        </>
    );
}
