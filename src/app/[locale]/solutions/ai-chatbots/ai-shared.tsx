"use client";

/* ============================================================
   ОБЩИЕ БЛОКИ СТРАНИЦ AI-ЧАТБОТОВ
   /solutions/ai-chatbots и /solutions/ai-chatbots/all
   ============================================================ */

import React, { useEffect, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight, BadgeCheck, Building2, Check, Globe, Sparkles, type LucideIcon } from "lucide-react";
import { useTr } from "@/i18n/tr";
import type { ChannelId } from "./chat-ui";

// ============================================================
// ДЕКОРАТИВНЫЕ ФОНЫ (как на странице SEO)
// ============================================================
export const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";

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

// ============================================================
// ХУКИ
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

// ============================================================
// АНИМАЦИЯ ПОЯВЛЕНИЯ ПРИ СКРОЛЛЕ
// ============================================================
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

export type DirectionId = ChannelId | "all-in-one";

// ============================================================
// ЛОГОТИПЫ КАНАЛОВ
// ============================================================
export const INSTAGRAM_BG = "radial-gradient(circle at 30% 107%, #FDF497 0%, #FDF497 5%, #FD5949 45%, #D6249F 60%, #285AEB 90%)";

export function WhatsAppGlyph({ size }: { size: number }) {
    return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden>
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
    );
}

export function InstagramGlyph({ size }: { size: number }) {
    return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
            <circle cx="12" cy="12" r="4.4" />
            <circle cx="17.6" cy="6.4" r="1.2" fill="currentColor" stroke="none" />
        </svg>
    );
}

// Плитка с логотипом канала: WhatsApp и Instagram — фирменные знаки, сайт (голубой) и команда (коричневый) — иконки.
// All-in-One — три логотипа внахлёст; ring — цвет обводки под фон, на котором стоит плитка
export function ChannelLogo({ id, size = 40, ring = "ring-neutral-950" }: { id: DirectionId; size?: number; ring?: string }) {
    if (id === "all-in-one")
        return (
            <span className="flex -space-x-2">
                {(["whatsapp", "instagram", "site"] as const).map((c) => (
                    <span key={c} className={`rounded-[13px] ring-2 ${ring}`}>
                        <ChannelLogo id={c} size={size} />
                    </span>
                ))}
            </span>
        );

    const glyph = Math.round(size * 0.55);
    const base = "flex shrink-0 items-center justify-center rounded-[12px] text-white shadow-[0_8px_20px_-10px_rgba(0,0,0,0.5)]";
    const box = { width: size, height: size };

    if (id === "whatsapp")
        return (
            <span className={`${base} bg-[#25D366]`} style={box}>
                <WhatsAppGlyph size={glyph} />
            </span>
        );
    if (id === "instagram")
        return (
            <span className={base} style={{ ...box, background: INSTAGRAM_BG }}>
                <InstagramGlyph size={glyph} />
            </span>
        );

    const Icon = id === "corporate" ? Building2 : Globe;
    return (
        <span className={`${base} ${id === "corporate" ? "bg-[#8B5A2B]" : "bg-[#0EA5E9]"}`} style={box}>
            <Icon size={glyph} strokeWidth={2} aria-hidden />
        </span>
    );
}

// ============================================================
// ЗАГОЛОВОК РАЗДЕЛА (крупная подпись: номер + название)
// ============================================================
export function SectionHeader({ num, label, as = "h2", children }: { num: string; label: string; as?: "h1" | "h2"; children?: React.ReactNode }) {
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

// ------------------------------------------------------------
// AI ALL-IN-ONE: схема «3 канала → 1 AI → 1 окно диалогов»
// Сцена рисуется в фиксированных координатах 600 × 320 и масштабируется под ширину карточки
// ------------------------------------------------------------
export const AIO_W = 600;
export const AIO_H = 320;
export const AIO_PILL_W = 150; // ширина плашек каналов слева
export const AIO_CORE = { x: 206, y: 116, size: 88 }; // AI-ядро
export const AIO_INBOX_X = 340; // окно «Все диалоги»
export const AIO_MID = AIO_CORE.y + AIO_CORE.size / 2;

export const AIO_CHANNELS: { id: ChannelId; label: string; y: number; color: string; text: string }[] = [
    { id: "whatsapp", label: "WhatsApp", y: 60, color: "#25D366", text: "Есть доставка?" },
    { id: "instagram", label: "Instagram", y: 160, color: "#F472B6", text: "Есть в наличии?" },
    { id: "site", label: "Сайт", y: 260, color: "#38BDF8", text: "Запись на завтра?" },
];

export function AllInOneKeyframes() {
    return (
        <style>{`
            @keyframes aio-flow { to { stroke-dashoffset: -24; } }
            @keyframes aio-pulse { 0% { transform: scale(1); opacity: .55; } 100% { transform: scale(1.45); opacity: 0; } }
            .aio-flow { animation: aio-flow 1.1s linear infinite; }
            .aio-pulse { animation: aio-pulse 2.4s cubic-bezier(0.16,1,0.3,1) infinite; }
            @media (prefers-reduced-motion: reduce) { .aio-flow, .aio-pulse { animation: none; } }
        `}</style>
    );
}

export function AllInOneVisual({ active }: { active: boolean }) {
    const tr = useTr();
    const coreLeft = AIO_CORE.x;
    const coreRight = AIO_CORE.x + AIO_CORE.size;
    const inPath = (y: number) => `M${AIO_PILL_W} ${y} C ${AIO_PILL_W + 36} ${y}, ${coreLeft - 32} ${AIO_MID}, ${coreLeft} ${AIO_MID}`;
    const outPath = `M${coreRight} ${AIO_MID} L${AIO_INBOX_X} ${AIO_MID}`;

    // Тонкая «рельса» + бегущий пунктир поверх
    const Wire = ({ d, color, delay }: { d: string; color: string; delay: number }) => (
        <g>
            <path
                d={d}
                fill="none"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="1.5"
                pathLength={100}
                strokeDasharray="100"
                strokeDashoffset={active ? 0 : 100}
                className={`transition-[stroke-dashoffset] duration-1000 ${EASE} motion-reduce:transition-none`}
                style={{ transitionDelay: active ? `${delay}ms` : "0ms" }}
            />
            <path
                d={d}
                fill="none"
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="3 9"
                className={`aio-flow transition-opacity duration-700 ${active ? "opacity-100" : "opacity-0"}`}
                style={{ transitionDelay: active ? `${delay + 700}ms` : "0ms" }}
            />
        </g>
    );

    return (
        <div className="relative shrink-0" style={{ width: AIO_W, height: AIO_H }}>
            <AllInOneKeyframes />
            <svg viewBox={`0 0 ${AIO_W} ${AIO_H}`} width={AIO_W} height={AIO_H} className="absolute inset-0 overflow-visible" aria-hidden>
                {AIO_CHANNELS.map((c, i) => (
                    <Wire key={c.id} d={inPath(c.y)} color={c.color} delay={200 + i * 150} />
                ))}
                <Wire d={outPath} color="#34D399" delay={800} />
            </svg>

            {/* Каналы */}
            {AIO_CHANNELS.map((c, i) => (
                <div
                    key={c.id}
                    className={`absolute left-0 flex h-11 items-center gap-2.5 rounded-2xl bg-white/[0.06] pl-1.5 pr-4 ring-1 ring-white/10 backdrop-blur transition-all duration-700 ${EASE} motion-reduce:transition-none ${
                        active ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0"
                    }`}
                    style={{ top: c.y - 22, width: AIO_PILL_W, transitionDelay: active ? `${i * 120}ms` : "0ms" }}
                >
                    <ChannelLogo id={c.id} size={32} />
                    <span className="text-[13px] font-semibold text-white">{tr(c.label)}</span>
                </div>
            ))}

            {/* AI-ядро */}
            <div className="absolute" style={{ left: AIO_CORE.x, top: AIO_CORE.y, width: AIO_CORE.size, height: AIO_CORE.size }}>
                <span aria-hidden className={`absolute inset-0 rounded-[26px] bg-emerald-400/35 ${active ? "aio-pulse" : "opacity-0"}`} />
                <div
                    className={`relative flex h-full w-full flex-col items-center justify-center gap-1 rounded-[26px] bg-white text-neutral-950 shadow-[0_0_0_6px_rgba(255,255,255,0.06),0_20px_50px_-10px_rgba(52,211,153,0.6)] transition-all duration-700 ${EASE} motion-reduce:transition-none ${
                        active ? "scale-100 opacity-100" : "scale-90 opacity-0"
                    }`}
                    style={{ transitionDelay: active ? "450ms" : "0ms" }}
                >
                    <Sparkles size={26} strokeWidth={1.8} className="text-[#058447]" aria-hidden="true" />
                    <span className="font-mono text-[9px] font-bold uppercase tracking-[0.18em]">AI</span>
                </div>
            </div>

            {/* Единое окно диалогов */}
            <div
                className={`absolute top-1/2 rounded-[16px] bg-white p-3 text-neutral-900 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] transition-all duration-700 ${EASE} motion-reduce:transition-none ${
                    active ? "-translate-y-1/2 opacity-100" : "-translate-y-[45%] opacity-0"
                }`}
                style={{ left: AIO_INBOX_X, width: AIO_W - AIO_INBOX_X, transitionDelay: active ? "900ms" : "0ms" }}
            >
                <div className="px-1">
                    <span className="text-[12px] font-bold tracking-tight">{tr("Все диалоги")}</span>
                </div>
                <ul className="mt-2.5 space-y-1.5">
                    {AIO_CHANNELS.map((c, i) => (
                        <li key={c.id} className="flex items-center gap-2 rounded-lg bg-neutral-50 px-2 py-1.5 ring-1 ring-neutral-100">
                            <ChannelLogo id={c.id} size={22} />
                            <span className="min-w-0 flex-1 truncate text-[11px] text-neutral-700">{tr(c.text)}</span>
                            <span
                                className={`inline-flex shrink-0 items-center gap-0.5 rounded-full bg-[#E7F8EE] px-1.5 py-0.5 text-[9px] font-semibold text-[#058447] transition-all duration-500 ${EASE} motion-reduce:transition-none ${
                                    active ? "scale-100 opacity-100" : "scale-75 opacity-0"
                                }`}
                                style={{ transitionDelay: active ? `${1300 + i * 220}ms` : "0ms" }}
                            >
                                <Check size={9} strokeWidth={3.5} aria-hidden="true" />
                                {tr("Отвечено")}
                            </span>
                        </li>
                    ))}
                </ul>
                <div className="mt-2.5 border-t border-neutral-100 px-1 pt-2.5">
                    <span className="text-[10px] text-neutral-500">{tr("Единая база знаний")}</span>
                </div>
            </div>
        </div>
    );
}

// ============================================================
// ПРЕИМУЩЕСТВА: общие типы и карточка
// ============================================================
export type VisualProps = { active: boolean };

export interface Advantage {
    icon: LucideIcon;
    title: string;
    text: string;
    Visual: React.ComponentType<VisualProps>;
    span: string;
    dark: boolean;
}

export function AdvantageCard({ item }: { item: Advantage }) {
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
                        <div className="relative flex w-full justify-center">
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
                    className={`hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white text-emerald-600 transition-transform duration-500 ${EASE} group-hover:-rotate-12 sm:flex`}
                >
                    <Icon size={19} strokeWidth={2} />
                </span>
            </div>
        </article>
    );
}

// ============================================================
// ГАРАНТИИ
// ============================================================
export function GuaranteeSection({ num }: { num: string }) {
    const tr = useTr();
    return (
    <section className="space-y-14 sm:space-y-16">
        <Reveal>
            <SectionHeader num={num} label="Наши гарантии" />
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
    );
}

// ============================================================
// ФИНАЛЬНЫЙ CTA
// ============================================================
export function FinalCta({ title, text }: { title: string; text: string }) {
    const tr = useTr();
    return (
    <Reveal>
        <section className="relative overflow-hidden rounded-[32px] bg-neutral-950 px-6 py-10 text-white sm:px-12 sm:py-12">
            <div aria-hidden className="absolute inset-0" style={gridLines("top right")} />

            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                <div className="max-w-3xl space-y-3">
                    <h2 className="text-[32px] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:text-[56px]">
                        {tr(title)}
                    </h2>
                    <p className="max-w-md text-[15px] leading-relaxed text-neutral-400 sm:text-base">
                        {tr(text)}
                    </p>
                </div>

                <Link
                    href="/contacts"
                    className="group inline-flex w-full shrink-0 items-center justify-between gap-4 rounded-full bg-white py-2 pl-7 pr-2 font-mono text-sm font-bold uppercase tracking-wider text-neutral-950 transition-all duration-300 hover:bg-neutral-100 active:scale-95 sm:w-auto sm:justify-center"
                >
                    <span>{tr("Обсудить проект")}</span>
                    <span
                        className={`flex h-11 w-11 items-center justify-center rounded-full bg-neutral-950 text-white transition-transform duration-500 ${EASE} group-hover:rotate-45`}
                    >
                        <ArrowUpRight size={18} />
                    </span>
                </Link>
            </div>
        </section>
    </Reveal>
    );
}
