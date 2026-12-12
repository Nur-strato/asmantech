"use client";

/* ============================================================
   ОБЩИЕ БЛОКИ ДЛЯ СТРАНИЦ SEO-УСЛУГ
   seo-audit · seo-optimization · seo-promotion · seo-promotion-max
   Стиль — как на странице web-dev.
   ============================================================ */

import React, { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, ArrowRight, Check, Plus, X, Loader2, Clock } from "lucide-react";
import { useTr } from "@/i18n/tr";
import { PromoStack } from "@/components/ui/promo-price";
import { FaqJsonLd } from "@/components/seo/json-ld";

// ============================================================
// ДИЗАЙН-КОНСТАНТЫ
// ============================================================
export const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";
export const FOCUS =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/70 focus-visible:ring-offset-2";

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

export const prefersReducedMotion = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ============================================================
// ХУКИ
// ============================================================

/** Срабатывает один раз, когда элемент появился в зоне видимости */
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

/** Плавный счётчик от 0 до target */
export function useCountUp(target: number, run: boolean, duration = 1500) {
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
// ПОЯВЛЕНИЕ ПРИ СКРОЛЛЕ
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

// ============================================================
// ЗАГОЛОВОК РАЗДЕЛА: номер + подпись + крупный заголовок
// ============================================================
export function SectionHeader({
                                  num,
                                  label,
                                  title,
                                  muted,
                                  id,
                                  as = "h2",
                              }: {
    num: string;
    label: string;
    title?: string;
    muted?: string;
    id?: string;
    as?: "h1" | "h2";
}) {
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
            {title && (
                <Heading id={id} className="text-[38px] font-semibold leading-[1.02] tracking-[-0.045em] text-neutral-950 sm:text-6xl lg:text-[72px]">
                    {tr(title)}
                    {muted && (
                        <>
                            {" "}
                            <span className="block text-neutral-300">{tr(muted)}</span>
                        </>
                    )}
                </Heading>
            )}
        </div>
    );
}

// ============================================================
// ОКНО БРАУЗЕРА ДЛЯ МОКАПОВ
// ============================================================
export function BrowserFrame({ children, dark = false, className = "" }: { children: React.ReactNode; dark?: boolean; className?: string }) {
    return (
        <div className={`w-full overflow-hidden rounded-[16px] border-2 border-[#2A2A2A] bg-[#1A1A1A] shadow-2xl ${className}`}>
            <div className="flex items-center gap-1.5 px-3.5 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="ml-2 flex-1 truncate rounded-md bg-white/[0.06] px-2.5 py-1 font-mono text-[10px] text-neutral-400">
                    yoursite.com
                </span>
            </div>
            <div className={dark ? "bg-[#0A0D14] text-white" : "bg-white text-neutral-900"}>{children}</div>
        </div>
    );
}

// ============================================================
// HERO УСЛУГИ: название, описание, цена, CTA + визуал справа
// ============================================================
export type HeroFact = { label: string; value: string; note?: string };

export function ServiceHero({
                                eyebrow,
                                num,
                                title,
                                badge,
                                description,
                                price,
                                priceNote,
                                facts,
                                primaryCta,
                                secondaryCta,
                                visual,
                                glow = "bg-emerald-500/35",
                            }: {
    eyebrow: string;
    num: string;
    title: string;
    badge?: string;
    description: string;
    price: string;
    priceNote?: string;
    facts: HeroFact[];
    primaryCta: { label: string; href: string };
    secondaryCta?: { label: string; href: string };
    visual: React.ReactNode;
    glow?: string;
}) {
    const tr = useTr();

    return (
        <section className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Текст */}
            <Reveal immediate className="flex flex-col lg:col-span-7">
                <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-neutral-100 px-3.5 py-1.5 text-[13px] font-semibold text-neutral-700 sm:text-[14px]">
                        {tr(eyebrow)}
                    </span>
                    <span className="font-mono text-[12px] font-semibold tabular-nums text-neutral-400">{num}</span>
                </div>

                <h1 className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 text-[44px] font-semibold leading-[0.95] tracking-[-0.055em] text-neutral-950 min-[375px]:text-[48px] xs:text-[60px] sm:text-[84px] lg:text-[88px] xl:text-[104px]">
                    {tr(title)}
                    {badge && (
                        <span className="rounded-full bg-neutral-950 px-3.5 py-1.5 font-mono text-[18px] font-bold tracking-wider text-white sm:text-[22px]">
                            {badge}
                        </span>
                    )}
                </h1>

                <p className="mt-6 max-w-[34ch] text-[19px] leading-[1.5] text-neutral-500 sm:text-[22px]">{tr(description)}</p>

                {/* Цена и факты */}
                <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[22px] bg-neutral-200/80 ring-1 ring-neutral-200/80 sm:grid-cols-[1.3fr_1fr_1fr]">
                    <div className="col-span-2 bg-white p-5 sm:col-span-1 sm:p-6">
                        <span className="block font-mono text-[10px] font-semibold uppercase tracking-widest text-neutral-400">{tr("Стоимость")}</span>
                        {/* Акция −50% до 31 декабря: старая цена зачёркнута, ниже новая */}
                        <PromoStack price={tr(price)} className="mt-1.5" newClassName="text-[28px] leading-none tracking-[-0.04em] sm:text-[32px]" />
                        {priceNote && <p className="mt-2 text-[13px] leading-snug text-neutral-500">{tr(priceNote)}</p>}
                    </div>
                    {facts.map((f) => (
                        <div key={f.label} className="bg-white p-5 sm:p-6">
                            <span className="block font-mono text-[10px] font-semibold uppercase tracking-widest text-neutral-400">{tr(f.label)}</span>
                            <div className="mt-1.5 text-[18px] font-semibold leading-tight tracking-[-0.02em] text-neutral-950 sm:text-[20px]">{tr(f.value)}</div>
                            {f.note && <p className="mt-1 text-[13px] text-neutral-500">{tr(f.note)}</p>}
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                        href={primaryCta.href}
                        className={`group inline-flex items-center justify-between gap-5 rounded-full bg-neutral-950 py-2 pl-7 pr-2 text-[15px] font-semibold tracking-tight text-white transition-all duration-300 hover:bg-neutral-800 active:scale-[0.98] sm:justify-center ${FOCUS}`}
                    >
                        <span>{tr(primaryCta.label)}</span>
                        <span className={`flex h-11 w-11 items-center justify-center rounded-full bg-white text-neutral-950 transition-transform duration-500 ${EASE} group-hover:rotate-45`}>
                            <ArrowUpRight size={18} aria-hidden="true" />
                        </span>
                    </a>
                    {secondaryCta && (
                        <a
                            href={secondaryCta.href}
                            className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-[15px] font-semibold text-neutral-700 ring-1 ring-neutral-200 transition-colors duration-300 hover:bg-neutral-50 hover:text-neutral-950 ${FOCUS}`}
                        >
                            {tr(secondaryCta.label)}
                            <ArrowRight size={16} className={`transition-transform duration-500 ${EASE} group-hover:translate-x-1`} aria-hidden="true" />
                        </a>
                    )}
                </div>
            </Reveal>

            {/* Визуал */}
            <Reveal immediate delay={120} className="lg:col-span-5">
                <div className="group relative flex h-full min-h-[380px] items-center justify-center overflow-hidden rounded-[28px] bg-neutral-950 p-6 sm:min-h-[460px] sm:p-10">
                    <div aria-hidden className="absolute inset-0" style={gridLines("center")} />
                    <div
                        aria-hidden
                        className={`absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-[100px] transition-opacity duration-700 group-hover:opacity-100 ${glow}`}
                    />
                    <div className="relative w-full max-w-[420px]">{visual}</div>
                </div>
            </Reveal>
        </section>
    );
}

// ============================================================
// «КАКУЮ ПРОБЛЕМУ РЕШАЕТ»: проблема → решение
// ============================================================
export type ProblemItem = { problem: string; solution: string };

export function ProblemsList({ items, solutionLabel = "Что вы получаете" }: { items: ProblemItem[]; solutionLabel?: string }) {
    const tr = useTr();
    return (
        <div>
            <div className="hidden grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)] gap-6 pb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400 md:grid">
                <span>{tr("Проблема")}</span>
                <span />
                <span>{tr(solutionLabel)}</span>
            </div>
            <ul className="border-b border-neutral-200">
                {items.map((it, i) => (
                    <li key={it.problem}>
                        <Reveal delay={i * 60}>
                            <div className="group grid gap-4 border-t border-neutral-200 py-8 sm:py-10 md:grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)] md:items-center md:gap-6">
                                <div className="flex items-start gap-3">
                                    <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-red-50 text-red-500 ring-1 ring-red-100">
                                        <X size={13} strokeWidth={3} aria-hidden="true" />
                                    </span>
                                    <p className="text-[22px] font-semibold leading-tight tracking-[-0.03em] text-neutral-500 transition-colors duration-500 group-hover:text-neutral-700 sm:text-[28px]">
                                        {tr(it.problem)}
                                    </p>
                                </div>
                                <span className="hidden h-11 w-11 items-center justify-center rounded-full border border-neutral-200 text-neutral-400 transition-all duration-500 group-hover:border-neutral-950 group-hover:bg-neutral-950 group-hover:text-white md:flex">
                                    <ArrowRight size={18} aria-hidden="true" />
                                </span>
                                <div className="flex items-start gap-3 pl-9 md:pl-0">
                                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#E7F8EE] text-[#058447]">
                                        <Check size={13} strokeWidth={3} aria-hidden="true" />
                                    </span>
                                    <p className="text-[17px] leading-relaxed text-neutral-800 sm:text-[19px]">{tr(it.solution)}</p>
                                </div>
                            </div>
                        </Reveal>
                    </li>
                ))}
            </ul>
        </div>
    );
}

// ============================================================
// ЭТАПЫ: слева липкий счётчик, справа шаги подсвечиваются при скролле
// ============================================================
export type Step = { title: string; text: string };

export function ProcessSteps({ num, label, title, muted, steps }: { num: string; label: string; title: string; muted?: string; steps: Step[] }) {
    const tr = useTr();
    const [active, setActive] = useState(0);
    const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
                });
            },
            { rootMargin: "-45% 0px -45% 0px" }
        );
        itemRefs.current.forEach((el) => el && io.observe(el));
        return () => io.disconnect();
    }, []);

    const pad = (n: number) => String(n).padStart(2, "0");
    const progress = ((active + 1) / steps.length) * 100;

    return (
        <section className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-12 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
                <SectionHeader num={num} label={label} title={title} muted={muted} />
                <div className="hidden space-y-5 lg:block" aria-hidden="true">
                    <div className="text-[128px] font-semibold leading-none tracking-[-0.06em] tabular-nums text-neutral-950">
                        {pad(active + 1)}
                        <span className="text-neutral-200">/{pad(steps.length)}</span>
                    </div>
                    <div className="h-1 w-full max-w-sm overflow-hidden rounded-full bg-neutral-100">
                        <div className={`h-full rounded-full bg-emerald-500 transition-[width] duration-700 ${EASE}`} style={{ width: `${progress}%` }} />
                    </div>
                </div>
            </div>

            <ol className="border-b border-neutral-200 lg:col-span-7">
                {steps.map((step, i) => {
                    const isActive = i === active;
                    const isLast = i === steps.length - 1;
                    return (
                        <li
                            key={step.title}
                            ref={(el) => {
                                itemRefs.current[i] = el;
                            }}
                            data-index={i}
                            className="grid grid-cols-12 gap-4 border-t border-neutral-200 py-10 sm:py-14"
                        >
                            <span
                                className={`col-span-2 pt-3 font-mono text-xs font-semibold tabular-nums transition-colors duration-500 ${
                                    isActive ? (isLast ? "text-emerald-600" : "text-neutral-950") : "text-neutral-300"
                                }`}
                            >
                                {pad(i + 1)}
                            </span>
                            <div className="col-span-10 space-y-3">
                                <h3
                                    className={`text-[32px] font-semibold leading-[1.05] tracking-[-0.04em] transition-colors duration-500 sm:text-5xl ${
                                        isActive ? "text-neutral-950" : "text-neutral-300"
                                    }`}
                                >
                                    {tr(step.title)}
                                </h3>
                                <p className={`text-base leading-relaxed transition-colors duration-500 sm:text-lg ${isActive ? "text-neutral-500" : "text-neutral-300"}`}>
                                    {tr(step.text)}
                                </p>
                            </div>
                        </li>
                    );
                })}
            </ol>
        </section>
    );
}

// ============================================================
// СРОКИ: крупная цифра + шкала из этапов
// ============================================================
export type DurationStage = { title: string; days: number };

export function DurationBlock({
                                  total,
                                  unit,
                                  prefix,
                                  note,
                                  stages,
                                  stageUnit = "days",
                              }: {
    total: number;
    unit: string;
    prefix?: string;
    note?: string;
    stages: DurationStage[];
    /** В чём указаны этапы: дни (по умолчанию) или часы */
    stageUnit?: "days" | "hours";
}) {
    const tr = useTr();
    const [ref, inView] = useInView<HTMLDivElement>(0.35);
    const shown = useCountUp(total, inView, 1200);
    const sum = stages.reduce((s, x) => s + x.days, 0) || 1;
    const SHADES = ["bg-emerald-200", "bg-emerald-300", "bg-emerald-400", "bg-emerald-500", "bg-[#058447]", "bg-emerald-800"];

    return (
        <div ref={ref} className="relative overflow-hidden rounded-[28px] bg-neutral-950 p-2 text-white">
            <div className="grid gap-2 lg:grid-cols-12">
                {/* Цифра */}
                <div className="relative overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.03] p-7 sm:p-10 lg:col-span-5">
                    <div aria-hidden className="absolute inset-0" style={gridLines("20% 20%")} />
                    <div aria-hidden className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-500/25 blur-[100px]" />
                    <div className="relative flex h-full flex-col justify-between gap-10">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-emerald-400">
                            <Clock size={19} strokeWidth={2} aria-hidden="true" />
                        </span>
                        <div>
                            {prefix && <div className="text-[22px] font-medium tracking-[-0.02em] text-neutral-400 sm:text-[26px]">{tr(prefix)}</div>}
                            <div className="flex items-baseline gap-3">
                                <span className="text-[120px] font-semibold leading-[0.85] tracking-[-0.065em] tabular-nums sm:text-[150px]">{shown}</span>
                                <span className="text-[22px] font-medium tracking-[-0.02em] text-neutral-300 sm:text-[26px]">{tr(unit)}</span>
                            </div>
                            {note && <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-neutral-400 sm:text-base">{tr(note)}</p>}
                        </div>
                    </div>
                </div>

                {/* Шкала этапов */}
                <div className="flex flex-col justify-center p-5 sm:p-8 lg:col-span-7 lg:p-10">
                    <div className="flex h-4 gap-1 overflow-hidden rounded-full" aria-hidden="true">
                        {stages.map((s, i) => (
                            <span
                                key={s.title}
                                className={`h-full origin-left rounded-full transition-transform duration-700 ${EASE} motion-reduce:transition-none ${SHADES[i % SHADES.length]}`}
                                style={{
                                    width: `${(s.days / sum) * 100}%`,
                                    transform: inView ? "scaleX(1)" : "scaleX(0)",
                                    transitionDelay: inView ? `${200 + i * 180}ms` : "0ms",
                                }}
                            />
                        ))}
                    </div>

                    <ol className="mt-8 divide-y divide-white/10 border-y border-white/10">
                        {stages.map((s, i) => (
                            <li key={s.title} className="flex items-center gap-4 py-4">
                                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${SHADES[i % SHADES.length]}`} />
                                <span className="font-mono text-[11px] tabular-nums text-neutral-500">{String(i + 1).padStart(2, "0")}</span>
                                <span className="flex-1 text-[16px] font-medium text-neutral-200 sm:text-[17px]">{tr(s.title)}</span>
                                <span className="shrink-0 text-[15px] font-semibold tabular-nums text-white">
                                    {s.days} {tr(stageUnit === "hours" ? hoursWord(s.days) : daysWord(s.days))}
                                </span>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </div>
    );
}

/** Склонение: 1 день, 2 дня, 5 дней */
export function daysWord(n: number) {
    const m10 = n % 10;
    const m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return "день";
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return "дня";
    return "дней";
}

/** Склонение: 1 час, 2 часа, 5 часов */
export function hoursWord(n: number) {
    const m10 = n % 10;
    const m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return "час";
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return "часа";
    return "часов";
}

// ============================================================
// FAQ: аккордеон
// ============================================================
export type FaqItem = { q: string; a: string };

export function Faq({ items }: { items: FaqItem[] }) {
    const tr = useTr();
    const [open, setOpen] = useState<number | null>(0);
    const baseId = useId();

    const translatedFaq = items.map((it) => ({ q: tr(it.q), a: tr(it.a) }));

    return (
        <>
            <FaqJsonLd items={translatedFaq} />
            <ul className="border-b border-neutral-200">
            {items.map((it, i) => {
                const isOpen = open === i;
                const btnId = `${baseId}-q-${i}`;
                const panelId = `${baseId}-a-${i}`;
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

// ============================================================
// ФОРМА ЗАЯВКИ
// ============================================================

/** Обработчик заявок (src/app/api/leads/route.ts) — тот же, что у форм на главной и в «Контактах» */
export const LEAD_ENDPOINT = "/api/leads";

export type LeadPayload = {
    service: string;
    serviceTitle: string;
    name: string;
    contact: string;
    site: string;
    comment: string;
    page: string;
};

/** Телефон или Telegram → countryCode + phoneNumber, как их ждёт API и админка (ссылка wa.me = код + номер) */
function splitContact(contact: string): { countryCode: string; phoneNumber: string } {
    const digits = contact.replace(/\D/g, "");
    // Telegram-ник или любой текст — сохраняем как есть
    if (/[a-zа-яё@]/i.test(contact) || digits.length < 7) return { countryCode: "+996", phoneNumber: contact };
    if (digits.startsWith("996")) return { countryCode: "+996", phoneNumber: digits.slice(3) };
    if (digits.startsWith("0")) return { countryCode: "+996", phoneNumber: digits.slice(1) };
    // Другой международный номер: код страны уже внутри номера
    if (contact.trim().startsWith("+")) return { countryCode: "+", phoneNumber: digits };
    return { countryCode: "+996", phoneNumber: digits };
}

async function submitLead(payload: LeadPayload) {
    const details = [
        payload.site && `Сайт: ${payload.site}`,
        payload.comment,
        `Контакт: ${payload.contact}`,
        payload.page && `Страница: ${payload.page}`,
    ]
        .filter(Boolean)
        .join(" · ");

    const res = await fetch(LEAD_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            serviceId: payload.service,
            serviceName: payload.serviceTitle,
            clientName: payload.name,
            ...splitContact(payload.contact),
            aboutDetails: details,
            contactPreference: "message",
        }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.success) throw new Error(`Lead request failed: ${res.status}`);
}

type Status = "idle" | "sending" | "success" | "error";

const FIELD =
    "w-full rounded-2xl bg-white/[0.06] px-4 py-3.5 text-[16px] text-white placeholder:text-neutral-500 ring-1 ring-white/10 transition-colors duration-300 hover:ring-white/20 focus:bg-white/[0.08] focus:outline-none focus:ring-2 focus:ring-emerald-400/70";

export function LeadForm({
                             id,
                             service,
                             serviceTitle,
                             title,
                             text,
                             points,
                         }: {
    id: string;
    service: string;
    serviceTitle: string;
    title: string;
    text: string;
    points?: string[];
}) {
    const tr = useTr();
    const formId = useId();
    const [status, setStatus] = useState<Status>("idle");
    const [errors, setErrors] = useState<{ name?: string; contact?: string }>({});

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);

        // Ловушка для ботов: настоящий человек это поле не видит и не заполняет
        if (String(data.get("company") || "").trim()) return;

        const name = String(data.get("name") || "").trim();
        const contact = String(data.get("contact") || "").trim();
        const nextErrors: typeof errors = {};
        if (name.length < 2) nextErrors.name = "Укажите имя";
        if (contact.length < 5) nextErrors.contact = "Укажите телефон или Telegram";
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length) {
            form.querySelector<HTMLElement>(nextErrors.name ? "[name=name]" : "[name=contact]")?.focus();
            return;
        }

        setStatus("sending");
        try {
            await submitLead({
                service,
                serviceTitle,
                name,
                contact,
                site: String(data.get("site") || "").trim(),
                comment: String(data.get("comment") || "").trim(),
                page: typeof window !== "undefined" ? window.location.pathname : "",
            });
            setStatus("success");
            form.reset();
        } catch {
            setStatus("error");
        }
    };

    return (
        <section id={id} aria-labelledby={`${formId}-title`} className="scroll-mt-28 relative overflow-hidden rounded-[32px] bg-neutral-950 text-white">
            <div aria-hidden className="absolute inset-0" style={gridLines("top left")} />
            <div aria-hidden className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-emerald-500/20 blur-[120px]" />

            <div className="relative grid gap-10 p-6 sm:p-12 lg:grid-cols-12 lg:gap-16 lg:p-16">
                {/* Слева: заголовок */}
                <div className="flex flex-col justify-between gap-10 lg:col-span-5">
                    <div className="space-y-5">
                        <span className="inline-flex rounded-full bg-white/[0.06] px-3.5 py-1.5 text-[13px] font-semibold text-neutral-300 ring-1 ring-white/10">
                            {tr(serviceTitle)}
                        </span>
                        <h2 id={`${formId}-title`} className="text-[36px] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:text-[56px]">
                            {tr(title)}
                        </h2>
                        <p className="max-w-md text-[16px] leading-relaxed text-neutral-400 sm:text-[18px]">{tr(text)}</p>
                    </div>
                    {points && (
                        <ul className="space-y-3">
                            {points.map((p) => (
                                <li key={p} className="flex items-center gap-3 text-[15px] text-neutral-300 sm:text-[16px]">
                                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-400/15 text-emerald-300">
                                        <Check size={13} strokeWidth={3} aria-hidden="true" />
                                    </span>
                                    {tr(p)}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* Справа: форма */}
                <div className="lg:col-span-7">
                    {status === "success" ? (
                        <div role="status" className="flex h-full min-h-[360px] flex-col items-start justify-center gap-5 rounded-[24px] bg-white/[0.04] p-8 ring-1 ring-white/10 sm:p-10">
                            <span className="grid h-14 w-14 place-items-center rounded-full bg-emerald-400 text-neutral-950">
                                <Check size={26} strokeWidth={3} aria-hidden="true" />
                            </span>
                            <h3 className="text-[28px] font-semibold tracking-[-0.035em] sm:text-[34px]">{tr("Заявка отправлена")}</h3>
                            <p className="max-w-md text-[16px] leading-relaxed text-neutral-400 sm:text-[17px]">
                                {tr("Спасибо! Мы свяжемся с вами в ближайшее рабочее время.")}
                            </p>
                            <button
                                type="button"
                                onClick={() => setStatus("idle")}
                                className={`mt-2 cursor-pointer rounded-full px-5 py-3 text-[14px] font-semibold text-neutral-300 ring-1 ring-white/15 transition-colors hover:bg-white/[0.06] hover:text-white ${FOCUS} focus-visible:ring-offset-neutral-950`}
                            >
                                {tr("Отправить ещё одну заявку")}
                            </button>
                        </div>
                    ) : (
                        <form noValidate onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2" aria-describedby={`${formId}-hint`}>
                            {/* Ловушка для ботов */}
                            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                                <label>
                                    Company
                                    <input type="text" name="company" tabIndex={-1} autoComplete="off" />
                                </label>
                            </div>

                            <Field label={tr("Имя")} required error={errors.name ? tr(errors.name) : undefined} htmlFor={`${formId}-name`}>
                                <input
                                    id={`${formId}-name`}
                                    name="name"
                                    type="text"
                                    autoComplete="name"
                                    placeholder={tr("Как к вам обращаться")}
                                    aria-invalid={Boolean(errors.name)}
                                    className={FIELD}
                                />
                            </Field>

                            <Field label={tr("Телефон или Telegram")} required error={errors.contact ? tr(errors.contact) : undefined} htmlFor={`${formId}-contact`}>
                                <input
                                    id={`${formId}-contact`}
                                    name="contact"
                                    type="text"
                                    autoComplete="tel"
                                    inputMode="tel"
                                    placeholder="+996 ___ ___ ___"
                                    aria-invalid={Boolean(errors.contact)}
                                    className={FIELD}
                                />
                            </Field>

                            <Field label={tr("Адрес сайта")} htmlFor={`${formId}-site`} className="sm:col-span-2">
                                <input
                                    id={`${formId}-site`}
                                    name="site"
                                    type="text"
                                    inputMode="url"
                                    autoComplete="url"
                                    placeholder="yoursite.com"
                                    className={FIELD}
                                />
                            </Field>

                            <Field label={tr("Комментарий")} htmlFor={`${formId}-comment`} className="sm:col-span-2">
                                <textarea
                                    id={`${formId}-comment`}
                                    name="comment"
                                    rows={4}
                                    placeholder={tr("Что хотите улучшить на сайте?")}
                                    className={`${FIELD} resize-none`}
                                />
                            </Field>

                            <div className="flex flex-col gap-4 pt-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                                <p id={`${formId}-hint`} className="text-[13px] leading-snug text-neutral-500">
                                    {tr("Поля со звёздочкой обязательны.")}
                                </p>
                                <button
                                    type="submit"
                                    disabled={status === "sending"}
                                    className={`group inline-flex w-full shrink-0 cursor-pointer items-center justify-between gap-5 rounded-full bg-white py-2 pl-7 pr-2 text-[15px] font-semibold tracking-tight text-neutral-950 transition-all duration-300 hover:bg-neutral-100 active:scale-[0.98] disabled:cursor-wait disabled:opacity-70 sm:w-auto ${FOCUS} focus-visible:ring-offset-neutral-950`}
                                >
                                    <span>{tr(status === "sending" ? "Отправляем…" : "Отправить заявку")}</span>
                                    <span
                                        className={`flex h-11 w-11 items-center justify-center rounded-full bg-neutral-950 text-white transition-transform duration-500 ${EASE} ${
                                            status === "sending" ? "" : "group-hover:rotate-45"
                                        }`}
                                    >
                                        {status === "sending" ? (
                                            <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                                        ) : (
                                            <ArrowUpRight size={18} aria-hidden="true" />
                                        )}
                                    </span>
                                </button>
                            </div>

                            {status === "error" && (
                                <p role="alert" className="rounded-2xl bg-red-500/10 px-4 py-3 text-[14px] text-red-300 ring-1 ring-red-500/20 sm:col-span-2">
                                    {tr("Не удалось отправить заявку. Попробуйте ещё раз или напишите нам напрямую.")}
                                </p>
                            )}
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
}

function Field({
                   label,
                   htmlFor,
                   required = false,
                   error,
                   className = "",
                   children,
               }: {
    label: string;
    htmlFor: string;
    required?: boolean;
    error?: string;
    className?: string;
    children: React.ReactNode;
}) {
    return (
        <div className={`space-y-2 ${className}`}>
            <label htmlFor={htmlFor} className="block text-[14px] font-medium text-neutral-300">
                {label}
                {required && <span className="ml-0.5 text-emerald-400">*</span>}
            </label>
            {children}
            {error && (
                <p role="alert" className="text-[13px] text-red-300">
                    {error}
                </p>
            )}
        </div>
    );
}

// ============================================================
// СРОКИ ДЛЯ ЕЖЕМЕСЯЧНЫХ УСЛУГ: рабочий цикл + дорожная карта
// ============================================================
export type RoadmapPhase = { period: string; title: string; items: string[] };

export function RoadmapBlock({
                                 value,
                                 unit,
                                 caption,
                                 note,
                                 phases,
                                 accent = "emerald",
                             }: {
    value: string;
    unit: string;
    caption: string;
    note?: string;
    phases: RoadmapPhase[];
    accent?: "emerald" | "purple";
}) {
    const tr = useTr();
    const [ref, inView] = useInView<HTMLDivElement>(0.3);
    const A =
        accent === "purple"
            ? { text: "text-purple-300", dot: "bg-purple-400", glow: "bg-purple-500/30", line: "bg-purple-400", ring: "ring-purple-400/40" }
            : { text: "text-emerald-400", dot: "bg-emerald-400", glow: "bg-emerald-500/25", line: "bg-emerald-400", ring: "ring-emerald-400/40" };

    return (
        <div ref={ref} className="relative overflow-hidden rounded-[28px] bg-neutral-950 p-2 text-white">
            <div className="grid gap-2 lg:grid-cols-12">
                {/* Цикл работ */}
                <div className="relative overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.03] p-7 sm:p-10 lg:col-span-4">
                    <div aria-hidden className="absolute inset-0" style={gridLines("20% 20%")} />
                    <div aria-hidden className={`absolute -bottom-24 -left-24 h-72 w-72 rounded-full blur-[100px] ${A.glow}`} />
                    <div className="relative flex h-full flex-col justify-between gap-10">
                        <span className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/15 ${A.text}`}>
                            <Clock size={19} strokeWidth={2} aria-hidden="true" />
                        </span>
                        <div>
                            <div className="flex items-baseline gap-3">
                                <span className="text-[110px] font-semibold leading-[0.85] tracking-[-0.065em] tabular-nums sm:text-[130px]">{tr(value)}</span>
                                <span className="text-[24px] font-medium tracking-[-0.02em] text-neutral-300 sm:text-[28px]">{tr(unit)}</span>
                            </div>
                            <p className="mt-3 text-[17px] font-semibold tracking-[-0.02em] text-white sm:text-[19px]">{tr(caption)}</p>
                            {note && <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-neutral-400 sm:text-base">{tr(note)}</p>}
                        </div>
                    </div>
                </div>

                {/* Дорожная карта */}
                <ol className="relative grid gap-2 sm:grid-cols-3 lg:col-span-8">
                    {phases.map((ph, i) => {
                        const last = i === phases.length - 1;
                        return (
                            <li
                                key={ph.period}
                                className={`relative flex flex-col gap-6 rounded-[22px] p-6 transition-colors duration-500 sm:p-7 ${
                                    last ? `bg-white/[0.07] ring-1 ${A.ring}` : "bg-white/[0.03] ring-1 ring-white/10"
                                }`}
                            >
                                {/* Полоска прогресса фазы */}
                                <span className="relative h-1 w-full overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                                    <span
                                        className={`absolute inset-y-0 left-0 w-full origin-left rounded-full ${A.line} transition-transform duration-700 ${EASE} motion-reduce:transition-none`}
                                        style={{
                                            opacity: 0.45 + i * 0.275,
                                            transform: inView ? "scaleX(1)" : "scaleX(0)",
                                            transitionDelay: inView ? `${200 + i * 350}ms` : "0ms",
                                        }}
                                    />
                                </span>

                                <div>
                                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500">{tr(ph.period)}</span>
                                    <h3 className={`mt-2 text-[22px] font-semibold leading-tight tracking-[-0.03em] sm:text-[24px] ${last ? A.text : "text-white"}`}>
                                        {tr(ph.title)}
                                    </h3>
                                </div>

                                <ul className="space-y-2.5">
                                    {ph.items.map((it) => (
                                        <li key={it} className="flex gap-2.5 text-[15px] leading-snug text-neutral-300">
                                            <span className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${A.dot}`} aria-hidden="true" />
                                            <span>{tr(it)}</span>
                                        </li>
                                    ))}
                                </ul>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </div>
    );
}
