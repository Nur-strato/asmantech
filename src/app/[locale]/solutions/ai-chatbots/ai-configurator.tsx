"use client";

/* ============================================================
   КОНФИГУРАТОР ИИ — длинная кнопка под карточками «Наши направления».
   Открывает окно из трёх шагов: каналы (можно несколько) → тариф → итоговая цена.

   Цены берутся из AI_SERVICES (chatbot-service.tsx): разработка — разово, тариф — в месяц, по каждому каналу.
   Если выбраны сайт + WhatsApp + Instagram, считается пакет AI All-in-One (цены ниже — как на его странице).
   ============================================================ */

import React, { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, SlidersHorizontal, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useTr } from "@/i18n/tr";
import type { ChannelId } from "./chat-ui";
import { AI_SERVICES } from "./chatbot-service";
import { ChannelLogo, EASE } from "./ai-shared";
import { PromoTag } from "@/components/ui/promo-price";

type PlanId = "standard" | "pro";

/** Пакет AI All-in-One (сайт + WhatsApp + Instagram) — цены как на /solutions/ai-chatbots/all-in-one */
const BUNDLE = { channels: ["site", "whatsapp", "instagram"] as ChannelId[], development: 59_000, plans: { standard: 9_900, pro: 19_900 } };

/** Порядок и подписи каналов в конфигураторе */
const CHANNELS: { id: ChannelId; label: string }[] = [
    { id: "whatsapp", label: "WhatsApp" },
    { id: "instagram", label: "Instagram" },
    { id: "site", label: "Сайт" },
    { id: "corporate", label: "Корпоративный ИИ" },
];

const PLANS: PlanId[] = ["standard", "pro"];
const PLAN_NAME: Record<PlanId, string> = { standard: "Standard", pro: "Pro" };

const STEPS = ["Каналы", "Тариф", "Цена"] as const;

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/70 focus-visible:ring-offset-2";

const num = (s: string) => Number(s.replace(/\D/g, "")) || 0;
const money = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
/** Акция −50% до 31 декабря — только на разработку; ежемесячный тариф без скидки. Когда акция закончится — верните promo = (n) => n */
const promo = (n: number) => Math.round(n / 2);

function serviceOf(id: ChannelId) {
    const s = AI_SERVICES.find((x) => x.channel === id);
    return { development: num(s?.price ?? "0"), plans: { standard: num(s?.plans.standard ?? "0"), pro: num(s?.plans.pro ?? "0") } };
}

type Line = { key: string; label: string; channels: ChannelId[]; development: number; monthly: number };

/** Расчёт: позиции, итоги и выгода пакета */
function quote(selected: ChannelId[], plan: PlanId) {
    const bundled = BUNDLE.channels.every((c) => selected.includes(c));
    const lines: Line[] = [];
    let saving = 0;

    if (bundled) {
        lines.push({ key: "bundle", label: "AI All-in-One", channels: BUNDLE.channels, development: BUNDLE.development, monthly: BUNDLE.plans[plan] });
        const separate = BUNDLE.channels.reduce((sum, c) => sum + serviceOf(c).development, 0);
        saving = separate - BUNDLE.development;
    }
    for (const c of CHANNELS) {
        if (!selected.includes(c.id) || (bundled && BUNDLE.channels.includes(c.id))) continue;
        const s = serviceOf(c.id);
        lines.push({ key: c.id, label: c.label, channels: [c.id], development: s.development, monthly: s.plans[plan] });
    }

    return {
        lines,
        bundled,
        saving,
        development: lines.reduce((sum, l) => sum + l.development, 0),
        monthly: lines.reduce((sum, l) => sum + l.monthly, 0),
    };
}

// ============================================================
// КНОПКА
// ============================================================
export function AiConfigurator() {
    const tr = useTr();
    const [open, setOpen] = useState(false);
    const buttonRef = useRef<HTMLButtonElement>(null);

    return (
        <>
            <button
                ref={buttonRef}
                type="button"
                onClick={() => setOpen(true)}
                aria-haspopup="dialog"
                className={`group flex w-full cursor-pointer items-center justify-between gap-4 rounded-full bg-neutral-950 py-2.5 pl-6 pr-2.5 text-white transition-[background-color,transform] duration-300 hover:bg-neutral-800 active:scale-[0.99] sm:py-3 sm:pl-9 sm:pr-3 ${FOCUS}`}
            >
                <span className="flex items-center gap-3 sm:gap-4">
                    <SlidersHorizontal size={22} strokeWidth={1.8} aria-hidden="true" className="shrink-0 text-neutral-400" />
                    <span className="text-[20px] font-semibold tracking-[-0.03em] sm:text-[26px]">{tr("Конфигуратор ИИ")}</span>
                </span>
                <span
                    className={`grid size-12 shrink-0 place-items-center rounded-full bg-white text-neutral-950 transition-transform duration-500 ${EASE} group-hover:translate-x-0.5 sm:size-14`}
                >
                    <ArrowRight size={20} aria-hidden="true" />
                </span>
            </button>

            {open && (
                <ConfiguratorDialog
                    onClose={() => {
                        setOpen(false);
                        buttonRef.current?.focus();
                    }}
                />
            )}
        </>
    );
}

// ============================================================
// ОКНО: 3 ШАГА
// ============================================================
function ConfiguratorDialog({ onClose }: { onClose: () => void }) {
    const tr = useTr();
    const titleId = useId();
    const panelRef = useRef<HTMLDivElement>(null);
    const closeRef = useRef(onClose);
    const [shown, setShown] = useState(false);
    const [step, setStep] = useState(0);
    const [selected, setSelected] = useState<ChannelId[]>([]);
    const [plan, setPlan] = useState<PlanId>("standard");

    useEffect(() => {
        closeRef.current = onClose;
    }, [onClose]);

    // Плавное появление, страница под окном не прокручивается, Esc закрывает
    useEffect(() => {
        setShown(true);
        panelRef.current?.focus();
        const html = document.documentElement;
        const prev = html.style.overflow;
        html.style.overflow = "hidden";
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") closeRef.current();
        };
        window.addEventListener("keydown", onKey);
        return () => {
            html.style.overflow = prev;
            window.removeEventListener("keydown", onKey);
        };
    }, []);

    // При смене шага фокус — на заголовок окна (для клавиатуры и скринридеров)
    useEffect(() => {
        if (step > 0) panelRef.current?.focus();
    }, [step]);

    const toggle = (id: ChannelId) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
    const q = quote(selected, plan);
    const canNext = step === 0 ? selected.length > 0 : true;

    return createPortal(
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            data-lenis-prevent="true"
            className={`fixed inset-0 z-[100] flex items-end justify-center font-sans text-neutral-950 transition-opacity duration-300 motion-reduce:transition-none sm:items-center sm:p-6 ${
                shown ? "opacity-100" : "opacity-0"
            }`}
        >
            <div aria-hidden="true" onClick={onClose} className="absolute inset-0 bg-neutral-950/50 backdrop-blur-sm" />

            <div
                ref={panelRef}
                tabIndex={-1}
                className={`relative flex max-h-[92dvh] w-full max-w-[680px] flex-col overflow-hidden rounded-t-[28px] bg-white shadow-[0_40px_100px_-30px_rgba(0,0,0,0.5)] outline-none transition-transform duration-500 ${EASE} motion-reduce:transition-none sm:rounded-[28px] ${
                    shown ? "translate-y-0" : "translate-y-6"
                }`}
            >
                {/* Шапка: название, шаги, закрыть */}
                <div className="flex items-start justify-between gap-4 px-5 pt-5 sm:px-8 sm:pt-7">
                    <div className="min-w-0">
                        <h2 id={titleId} className="text-[22px] font-semibold tracking-[-0.03em] sm:text-[26px]">
                            {tr("Конфигуратор ИИ")}
                        </h2>
                        <ol className="mt-3 flex items-center gap-2" aria-label={tr("Шаги")}>
                            {STEPS.map((s, i) => (
                                <li key={s} className="flex items-center gap-2" aria-current={i === step ? "step" : undefined}>
                                    <span
                                        className={`grid size-6 place-items-center rounded-full text-[11px] font-semibold tabular-nums ${
                                            i <= step ? "bg-neutral-950 text-white" : "bg-neutral-100 text-neutral-400"
                                        }`}
                                    >
                                        {i < step ? <Check size={12} strokeWidth={3} aria-hidden="true" /> : i + 1}
                                    </span>
                                    <span className={`text-[13px] font-medium sm:text-[14px] ${i === step ? "text-neutral-950" : "text-neutral-400"}`}>{tr(s)}</span>
                                    {i < STEPS.length - 1 && <span aria-hidden="true" className="h-px w-4 bg-neutral-200 sm:w-8" />}
                                </li>
                            ))}
                        </ol>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label={tr("Закрыть")}
                        className={`grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-neutral-100 text-neutral-600 transition-colors hover:bg-neutral-200 hover:text-neutral-950 ${FOCUS}`}
                    >
                        <X size={18} aria-hidden="true" />
                    </button>
                </div>

                {/* Шаг */}
                <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-8 sm:py-7">
                    {step === 0 && <ChannelsStep selected={selected} toggle={toggle} bundled={q.bundled} saving={q.saving} />}
                    {step === 1 && <PlanStep selected={selected} plan={plan} setPlan={setPlan} />}
                    {step === 2 && <ResultStep q={q} plan={plan} />}
                </div>

                {/* Навигация */}
                <div className="flex items-center justify-between gap-3 border-t border-neutral-200/80 px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-8 sm:py-5">
                    {step > 0 ? (
                        <button
                            type="button"
                            onClick={() => setStep((s) => s - 1)}
                            className={`inline-flex h-12 cursor-pointer items-center gap-2 rounded-full px-4 text-[15px] font-semibold text-neutral-600 transition-colors hover:text-neutral-950 ${FOCUS}`}
                        >
                            <ArrowLeft size={17} aria-hidden="true" />
                            {tr("Назад")}
                        </button>
                    ) : (
                        <span className="text-[14px] text-neutral-500">{tr("Можно выбрать несколько")}</span>
                    )}

                    {step < 2 ? (
                        <button
                            type="button"
                            disabled={!canNext}
                            onClick={() => setStep((s) => s + 1)}
                            className={`inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-neutral-950 px-6 text-[15px] font-semibold text-white transition-[background-color,opacity] duration-300 hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-30 ${FOCUS}`}
                        >
                            {tr("Далее")}
                            <ArrowRight size={17} aria-hidden="true" />
                        </button>
                    ) : (
                        <Link
                            href="/contacts"
                            onClick={onClose}
                            className={`group inline-flex h-12 items-center gap-2 rounded-full bg-neutral-950 px-6 text-[15px] font-semibold text-white transition-colors duration-300 hover:bg-neutral-800 ${FOCUS}`}
                        >
                            {tr("Обсудить проект")}
                            <ArrowUpRight size={17} aria-hidden="true" className={`transition-transform duration-500 ${EASE} group-hover:rotate-45`} />
                        </Link>
                    )}
                </div>
            </div>
        </div>,
        document.body
    );
}

function StepTitle({ children }: { children: React.ReactNode }) {
    return <h3 className="text-[19px] font-semibold tracking-[-0.02em] sm:text-[21px]">{children}</h3>;
}

// Шаг 1 — каналы
function ChannelsStep({
    selected,
    toggle,
    bundled,
    saving,
}: {
    selected: ChannelId[];
    toggle: (id: ChannelId) => void;
    bundled: boolean;
    saving: number;
}) {
    const tr = useTr();
    return (
        <div>
            <StepTitle>{tr("Где будет работать ИИ?")}</StepTitle>
            <div className="mt-4 grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2 sm:gap-3">
                {CHANNELS.map((c) => {
                    const on = selected.includes(c.id);
                    return (
                        <button
                            key={c.id}
                            type="button"
                            role="checkbox"
                            aria-checked={on}
                            onClick={() => toggle(c.id)}
                            className={`flex cursor-pointer items-center gap-3 rounded-[20px] p-3.5 text-left transition-[background-color,box-shadow] duration-200 sm:p-4 ${
                                on ? "bg-neutral-50 ring-2 ring-neutral-950" : "bg-white ring-1 ring-neutral-200 hover:ring-neutral-400"
                            } ${FOCUS}`}
                        >
                            <ChannelLogo id={c.id} size={40} />
                            <span className="min-w-0 flex-1">
                                <span className="block text-[16px] font-semibold leading-tight">{tr(c.label)}</span>
                                <span className="mt-0.5 block text-[13px] text-neutral-500">
                                    <span className="line-through decoration-[1.5px]">
                                        <span className="sr-only">{tr("Без скидки:")} </span>
                                        {tr("от")} {money(serviceOf(c.id).development)} {tr("сом")}
                                    </span>{" "}
                                    <span className="font-semibold text-neutral-950">
                                        <span className="sr-only">{tr("Со скидкой:")} </span>
                                        {tr("от")} {money(promo(serviceOf(c.id).development))} {tr("сом")}
                                    </span>
                                </span>
                            </span>
                            <span
                                aria-hidden="true"
                                className={`grid size-6 shrink-0 place-items-center rounded-full transition-colors duration-200 ${
                                    on ? "bg-neutral-950 text-white" : "ring-1 ring-inset ring-neutral-300"
                                }`}
                            >
                                {on && <Check size={13} strokeWidth={3} />}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Подсказка о пакете */}
            <p
                className={`mt-4 flex items-start gap-2.5 rounded-2xl px-4 py-3 text-[14px] leading-snug transition-colors duration-300 ${
                    bundled ? "bg-[#E7F8EE] text-[#05683a]" : "bg-neutral-50 text-neutral-500"
                }`}
            >
                <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${bundled ? "bg-[#058447] text-white" : "bg-neutral-200 text-neutral-500"}`}>
                    <Check size={11} strokeWidth={3} aria-hidden="true" />
                </span>
                <span>
                    {bundled ? (
                        <>
                            <b className="font-semibold">AI All-in-One</b> — {tr("экономия")} {money(saving)} {tr("сом на разработке")}
                        </>
                    ) : (
                        tr("WhatsApp + Instagram + Сайт вместе — пакет AI All-in-One со скидкой")
                    )}
                </span>
            </p>
        </div>
    );
}

// Шаг 2 — тариф
function PlanStep({ selected, plan, setPlan }: { selected: ChannelId[]; plan: PlanId; setPlan: (p: PlanId) => void }) {
    const tr = useTr();
    return (
        <div>
            <StepTitle>{tr("Выберите ежемесячный тариф")}</StepTitle>
            <div role="radiogroup" aria-label={tr("Тариф")} className="mt-4 grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2 sm:gap-3">
                {PLANS.map((p) => {
                    const on = plan === p;
                    const monthly = quote(selected, p).monthly;
                    return (
                        <button
                            key={p}
                            type="button"
                            role="radio"
                            aria-checked={on}
                            onClick={() => setPlan(p)}
                            className={`flex cursor-pointer flex-col gap-8 rounded-[22px] p-5 text-left transition-[background-color,box-shadow,color] duration-200 sm:p-6 ${
                                on ? "bg-neutral-950 text-white ring-2 ring-neutral-950" : "bg-white ring-1 ring-neutral-200 hover:ring-neutral-400"
                            } ${FOCUS}`}
                        >
                            <span className="flex items-center justify-between gap-3">
                                <span className="font-mono text-[13px] font-bold uppercase tracking-[0.18em]">{PLAN_NAME[p]}</span>
                                <span
                                    aria-hidden="true"
                                    className={`grid size-6 place-items-center rounded-full ${on ? "bg-white text-neutral-950" : "ring-1 ring-inset ring-neutral-300"}`}
                                >
                                    {on && <Check size={13} strokeWidth={3} />}
                                </span>
                            </span>
                            <span>
                                <span className="block text-[34px] font-semibold leading-none tracking-[-0.05em] tabular-nums sm:text-[40px]">{money(monthly)}</span>
                                <span className={`mt-1.5 block text-[14px] ${on ? "text-neutral-400" : "text-neutral-500"}`}>{tr("сом / мес.")}</span>
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

// Шаг 3 — итог
function ResultStep({ q, plan }: { q: ReturnType<typeof quote>; plan: PlanId }) {
    const tr = useTr();
    return (
        <div>
            <StepTitle>{tr("Ваша стоимость")}</StepTitle>

            {/* Два главных числа */}
            <dl className="mt-4 grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2 sm:gap-3">
                <div className="flex flex-col-reverse rounded-[22px] bg-neutral-50 p-5 ring-1 ring-neutral-200/80 sm:p-6">
                    <dt className="mt-2 text-[14px] text-neutral-500">{tr("Разработка и запуск — разово")}</dt>
                    <dd>
                        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <span className="whitespace-nowrap text-[15px] font-medium tabular-nums text-neutral-400 line-through decoration-[1.5px]">
                                <span className="sr-only">{tr("Без скидки:")} </span>
                                {money(q.development)} {tr("сом")}
                            </span>
                            <PromoTag link={false} />
                        </span>
                        <span className="mt-2 block text-[34px] font-semibold leading-none tracking-[-0.05em] tabular-nums sm:text-[40px]">
                            <span className="sr-only">{tr("Со скидкой:")} </span>
                            {money(promo(q.development))} <span className="text-[17px] font-medium tracking-normal text-neutral-500">{tr("сом")}</span>
                        </span>
                    </dd>
                </div>
                <div className="flex flex-col-reverse rounded-[22px] bg-neutral-950 p-5 text-white sm:p-6">
                    <dt className="mt-2 text-[14px] text-neutral-400">
                        {tr("Тариф")} {PLAN_NAME[plan]} — {tr("ежемесячно")}
                    </dt>
                    <dd className="text-[34px] font-semibold leading-none tracking-[-0.05em] tabular-nums sm:text-[40px]">
                        {money(q.monthly)} <span className="text-[17px] font-medium tracking-normal text-neutral-400">{tr("сом / мес.")}</span>
                    </dd>
                </div>
            </dl>

            {/* Из чего складывается */}
            <ul className="mt-5 divide-y divide-neutral-200/80 border-y border-neutral-200/80">
                {q.lines.map((l) => (
                    <li key={l.key} className="flex items-center gap-3 py-3">
                        <span className="flex shrink-0 -space-x-2">
                            {l.channels.map((c) => (
                                <span key={c} className="rounded-[11px] ring-2 ring-white">
                                    <ChannelLogo id={c} size={28} />
                                </span>
                            ))}
                        </span>
                        <span className="min-w-0 flex-1 text-[15px] font-medium leading-snug">{tr(l.label)}</span>
                        <span className="text-right text-[14px] leading-snug tabular-nums text-neutral-500">
                            <span className="whitespace-nowrap text-neutral-400 line-through decoration-[1.5px]">
                                <span className="sr-only">{tr("Без скидки:")} </span>
                                {money(l.development)}
                            </span>{" "}
                            <span className="whitespace-nowrap font-semibold text-neutral-950">
                                <span className="sr-only">{tr("Со скидкой:")} </span>
                                {money(promo(l.development))} {tr("сом")}
                            </span>
                            <br />
                            <span className="whitespace-nowrap">
                                + {money(l.monthly)} {tr("сом / мес.")}
                            </span>
                        </span>
                    </li>
                ))}
            </ul>

            {q.bundled && (
                <p className="mt-4 text-[14px] font-medium text-[#058447]">
                    {tr("Пакет AI All-in-One: экономия")} {money(promo(q.saving))} {tr("сом на разработке")}
                </p>
            )}
            <p className="mt-4 text-[13px] leading-relaxed text-neutral-500">{tr("Точную стоимость подтвердим после обсуждения задачи.")}</p>
        </div>
    );
}
