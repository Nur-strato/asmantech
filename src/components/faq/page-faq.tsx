"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { useTr } from "@/i18n/tr";
import { FaqJsonLd } from "@/components/seo/json-ld";
import type { FaqItem } from "@/data/faq";

const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";

/**
 * tone="neutral" — страницы услуг (белый лист, neutral-цвета, тёмная тема через глобальные переопределения).
 * tone="home"    — страницы в теме главной (.home: токены home-*).
 */
const TONES = {
    neutral: {
        wrap: "mx-auto w-full max-w-[1544px] px-5 pb-24 sm:px-10 sm:pb-32",
        sheet: "rounded-[28px] bg-white p-5 ring-1 ring-black/[0.05] shadow-[0_40px_100px_-50px_rgba(0,0,0,0.18)] xs:p-7 sm:rounded-[44px] sm:p-12 md:p-16",
        badge: "bg-neutral-950 text-white",
        label: "text-neutral-900",
        title: "text-neutral-950",
        line: "border-neutral-200",
        q: "text-neutral-800 group-hover:text-neutral-950",
        qOpen: "text-neutral-950",
        icon: "border border-neutral-200 text-neutral-600 group-hover:border-neutral-950 group-hover:text-neutral-950",
        iconOpen: "rotate-45 bg-neutral-950 text-white",
        a: "text-neutral-500",
        focus: "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2",
    },
    home: {
        wrap: "mx-auto w-full max-w-[1412px] px-4 pt-6 sm:px-5 md:px-8",
        sheet: "rounded-[28px] bg-home-sheet p-5 ring-1 ring-home-line/[0.06] shadow-[0_40px_100px_-50px_rgba(0,0,0,0.18)] sm:rounded-[44px] sm:p-12 md:p-16",
        badge: "bg-home-fg text-home-sheet",
        label: "text-home-fg",
        title: "text-home-fg",
        line: "border-home-line/10",
        q: "text-home-fg/85 group-hover:text-home-fg",
        qOpen: "text-home-fg",
        icon: "border border-home-line/15 text-home-muted group-hover:border-home-line/60 group-hover:text-home-fg",
        iconOpen: "rotate-45 bg-home-fg text-home-sheet",
        a: "text-home-muted",
        focus: "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-brand/70 focus-visible:ring-offset-2 focus-visible:ring-offset-home-sheet",
    },
} as const;

/** Короткий FAQ в конце страницы раздела + разметка FAQPage для Google. */
export function PageFaq({ items, tone = "neutral" }: { items: FaqItem[]; tone?: keyof typeof TONES }) {
    const tr = useTr();
    const [open, setOpen] = useState<number | null>(0);
    const baseId = useId();
    const c = TONES[tone];

    if (items.length === 0) return null;
    const translated = items.map((it) => ({ q: tr(it.q), a: tr(it.a) }));

    return (
        <section aria-labelledby={`${baseId}-title`} className={c.wrap}>
            <FaqJsonLd items={translated} />
            <div className={`${c.sheet} grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16`}>
                <div className="space-y-5 lg:col-span-4">
                    <span className={`inline-flex h-9 items-center rounded-full px-3.5 font-mono text-[13px] font-semibold ${c.badge}`}>FAQ</span>
                    <h2 id={`${baseId}-title`} className={`text-[34px] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:text-[56px] ${c.title}`}>
                        {tr("Частые вопросы")}
                    </h2>
                </div>

                <ul className={`border-b lg:col-span-8 ${c.line}`}>
                    {translated.map((it, i) => {
                        const isOpen = open === i;
                        const btnId = `${baseId}-q-${i}`;
                        const panelId = `${baseId}-a-${i}`;
                        return (
                            <li key={items[i].q} className={`border-t ${c.line}`}>
                                <h3>
                                    <button
                                        id={btnId}
                                        type="button"
                                        aria-expanded={isOpen}
                                        aria-controls={panelId}
                                        onClick={() => setOpen(isOpen ? null : i)}
                                        className={`group flex w-full cursor-pointer items-center justify-between gap-6 rounded-[18px] py-6 text-left sm:py-7 ${c.focus}`}
                                    >
                                        <span className={`text-[18px] font-semibold leading-snug tracking-[-0.02em] transition-colors duration-300 sm:text-[22px] ${isOpen ? c.qOpen : c.q}`}>
                                            {it.q}
                                        </span>
                                        <span
                                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${EASE} ${isOpen ? c.iconOpen : c.icon}`}
                                        >
                                            <Plus size={18} aria-hidden="true" />
                                        </span>
                                    </button>
                                </h3>
                                <div
                                    id={panelId}
                                    role="region"
                                    aria-labelledby={btnId}
                                    className={`grid transition-[grid-template-rows] duration-500 ${EASE} motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                                >
                                    <div className="overflow-hidden">
                                        <p className={`max-w-2xl pb-7 pr-14 text-[16px] leading-relaxed sm:text-[17px] ${c.a}`}>{it.a}</p>
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
