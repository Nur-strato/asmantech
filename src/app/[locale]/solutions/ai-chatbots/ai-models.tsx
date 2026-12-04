"use client";

/* ============================================================
   СТОИМОСТЬ на страницах WhatsApp, Instagram и сайта — два понятных шага:
   1) Разработка и запуск — один раз (крупная сумма сверху)
   +
   2) AI-платформа — каждый месяц: ChatGPT, Gemini, Claude, Grok (уровни PRO и FLAGSHIP)
      и снизу — наш Asman AI с плашкой «Субсидируется».
   + 
   3) Дополнительные опции по желанию (ADDONS): Voice AI, Long Memory, Image Recognition, Document Processing.

   ЦЕНЫ (сом в месяц): pro / flagship. У Asman AI ещё was — цена без субсидии (показывается зачёркнутой).
   ============================================================ */

import React from "react";
import Image from "next/image";
import { BsOpenai } from "react-icons/bs";
import { RiGrokAiFill } from "react-icons/ri";
import { SiClaude, SiGooglegemini } from "react-icons/si";
import type { IconType } from "react-icons";
import { AudioLines, FileText, History, Plus, ScanEye, type LucideIcon } from "lucide-react";
import { useTr } from "@/i18n/tr";
import { PromoStack } from "@/components/ui/promo-price";

type Prices = { pro: string; flagship: string };
/** цены без субсидии — зачёркнутые рядом с текущими */
type WasPrices = { was?: Prices };

type AiModel = Prices & {
    id: string;
    name: string;
    Icon: IconType;
    /** фон плитки с логотипом */
    tile: string;
    /** цвет знака; для Gemini — градиент */
    iconStyle: React.CSSProperties;
    /** цвет названия на плитке */
    wordmark: string;
};

const AI_MODELS: AiModel[] = [
    { id: "chatgpt", name: "ChatGPT", Icon: BsOpenai, tile: "bg-white", iconStyle: { color: "#0a0a0a" }, wordmark: "text-neutral-950", pro: "4 800", flagship: "9 600" },
    { id: "gemini", name: "Gemini", Icon: SiGooglegemini, tile: "bg-white", iconStyle: { fill: "url(#gemini-gradient)" }, wordmark: "text-neutral-950", pro: "4 500", flagship: "10 800" },
    { id: "claude", name: "Claude", Icon: SiClaude, tile: "bg-[#F0EEE6]", iconStyle: { color: "#D97757" }, wordmark: "text-[#191919]", pro: "7 200", flagship: "14 400" },
    { id: "grok", name: "Grok", Icon: RiGrokAiFill, tile: "bg-neutral-950", iconStyle: { color: "#ffffff" }, wordmark: "text-white", pro: "4 300", flagship: "7 600" },
];

/** Наш собственный ИИ — отдельная карточка под платформами */
const ASMAN_AI: Prices & WasPrices = { pro: "3 900", flagship: "6 900", was: { pro: "9 900", flagship: "14 900" } };

const TIERS = [
    { key: "pro", label: "PRO", badge: "bg-neutral-100 text-neutral-600", badgeDark: "bg-white/10 text-neutral-300" },
    { key: "flagship", label: "FLAGSHIP", badge: "bg-[#F3E8FF] text-[#7E22CE]", badgeDark: "bg-[#A855F7]/20 text-[#D8B4FE]" },
] as const;

/** Дополнительные опции — подключаются по желанию к любой платформе */
/** price — сом в месяц */
const ADDONS: { name: string; text: string; icon: LucideIcon; price: string }[] = [
    { name: "Voice AI", text: "Голосовое общение с ботом", icon: AudioLines, price: "4 900" },
    { name: "Long Memory", text: "Хранение истории диалогов до 14 дней вместо 3", icon: History, price: "990" },
    { name: "Image Recognition", text: "Анализ фотографий и изображений", icon: ScanEye, price: "1 990" },
    { name: "Document Processing", text: "Приём и анализ PDF, DOCX, Excel", icon: FileText, price: "2 490" },
];

const STEP_LABEL = "text-[13px] font-semibold uppercase tracking-[0.12em]";

// Номер шага в кружке
// Плюс между шагами
function PlusJoin() {
    return (
        <div className="relative z-10 -my-3 flex justify-center" aria-hidden="true">
            <span className="grid size-11 place-items-center rounded-full bg-neutral-950 text-white ring-[6px] ring-white">
                <Plus size={20} strokeWidth={2.5} />
            </span>
        </div>
    );
}

function StepNum({ n }: { n: number }) {
    return (
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-neutral-950 font-mono text-[12px] font-semibold text-white">{n}</span>
    );
}

// Цены уровней PRO / FLAGSHIP
function TierPrices({ prices, dark = false }: { prices: Prices & WasPrices; dark?: boolean }) {
    const tr = useTr();
    return (
        <dl className={`divide-y ${dark ? "divide-white/10" : "divide-neutral-200/80"}`}>
            {TIERS.map((t) => (
                <div key={t.key} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                    <dt>
                        <span className={`inline-flex rounded-full px-2 py-0.5 font-mono text-[10.5px] font-semibold tracking-[0.08em] ${dark ? t.badgeDark : t.badge}`}>
                            {t.label}
                        </span>
                    </dt>
                    <dd className={`whitespace-nowrap text-[16px] font-semibold tabular-nums ${dark ? "text-white" : "text-neutral-950"}`}>
                        {prices.was && (
                            <s className={`mr-2 font-medium decoration-[1.5px] ${dark ? "text-neutral-500" : "text-neutral-400"}`}>
                                <span className="sr-only">{tr("Без субсидии:")} </span>
                                {prices.was[t.key]}
                            </s>
                        )}
                        {prices.was && <span className="sr-only">{tr("с субсидией:")} </span>}
                        {prices[t.key]} <span className={`font-medium ${dark ? "text-neutral-400" : "text-neutral-500"}`}>{tr("сом/мес.")}</span>
                    </dd>
                </div>
            ))}
        </dl>
    );
}

export function AiPricing({ development }: { development: string }) {
    const tr = useTr();
    return (
        <div>
            {/* Градиент знака Gemini */}
            <svg width="0" height="0" className="absolute" aria-hidden="true">
                <defs>
                    <linearGradient id="gemini-gradient" x1="0" y1="1" x2="1" y2="0">
                        <stop offset="0%" stopColor="#1C7DFF" />
                        <stop offset="45%" stopColor="#9168C0" />
                        <stop offset="100%" stopColor="#F2554A" />
                    </linearGradient>
                </defs>
            </svg>

            {/* ===== 1. РАЗОВО ===== */}
            <div className="flex flex-col gap-5 rounded-[28px] border border-neutral-200/80 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-10">
                <div>
                    <div className="flex items-center gap-3">
                        <StepNum n={1} />
                        <span className={`${STEP_LABEL} text-neutral-950`}>{tr("Один раз")}</span>
                    </div>
                    <h3 className="mt-4 text-[22px] font-semibold tracking-[-0.03em] text-neutral-950 sm:text-[26px]">{tr("Разработка и запуск")}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-neutral-500 sm:text-base">{tr("Оплачивается один раз.")}</p>
                </div>
                <PromoStack price={tr(development)} align="end" newClassName="text-[44px] leading-none tracking-[-0.05em] sm:text-[64px]" />
            </div>

            <PlusJoin />

            {/* ===== 2. ЕЖЕМЕСЯЧНО ===== */}
            <div className="rounded-[28px] border border-neutral-200/80 p-5 pt-8 sm:p-10 sm:pt-12">
                <div className="flex items-center gap-3">
                    <StepNum n={2} />
                    <span className={`${STEP_LABEL} text-neutral-950`}>{tr("Ежемесячно")}</span>
                </div>
                <h3 className="mt-4 text-[22px] font-semibold tracking-[-0.03em] text-neutral-950 sm:text-[26px]">{tr("AI-платформа")}</h3>
                <p className="mt-1.5 max-w-[52ch] text-[15px] leading-relaxed text-neutral-500 sm:text-base">
                    {tr("Выберите интеллектуальную платформу для вашего бизнеса. Оплачивается каждый месяц.")}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:mt-8 sm:gap-4 xl:grid-cols-4">
                    {AI_MODELS.map((m) => (
                        <li key={m.id} className="flex flex-col rounded-[22px] bg-neutral-50/70 p-2 ring-1 ring-neutral-200/80">
                            <div className={`flex h-[110px] items-center justify-center gap-3 rounded-[16px] ring-1 ring-neutral-200/70 sm:h-[130px] ${m.tile}`}>
                                <m.Icon aria-hidden="true" className="size-9 shrink-0 sm:size-10" style={m.iconStyle} />
                                <span className={`text-[26px] font-semibold tracking-[-0.03em] sm:text-[28px] ${m.wordmark}`}>{m.name}</span>
                            </div>
                            <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
                                <h4 className="sr-only">{m.name}</h4>
                                <TierPrices prices={m} />
                            </div>
                        </li>
                    ))}
                </ul>

                {/* Наш собственный ИИ */}
                <div className="relative mt-3 overflow-hidden rounded-[22px] bg-neutral-950 p-2 text-white sm:mt-4">
                    <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-500/25 blur-[100px]" />
                    <div className="relative grid gap-2 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] xl:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
                        <div className="flex h-[110px] items-center justify-center gap-3 rounded-[16px] bg-white/[0.04] ring-1 ring-white/10 sm:h-[130px] md:h-auto md:min-h-[150px]">
                            <span className="relative size-11 shrink-0 sm:size-12">
                                <Image src="/images/icon.png" alt="" fill sizes="48px" className="scale-[1.55] object-contain brightness-0 invert" />
                            </span>
                            <span className="text-[26px] font-semibold tracking-[-0.03em] sm:text-[28px]">Asman AI</span>
                        </div>
                        <div className="flex flex-col justify-center gap-4 px-3 pb-3 pt-3 md:px-5 md:py-5">
                            <div className="flex flex-wrap items-center gap-2">
                                <h4 className="text-[17px] font-semibold tracking-[-0.02em]">{tr("Наш собственный ИИ")}</h4>
                                {/* Плашка — строгая: тонкая линия, капс с разрядкой, без цвета */}
                                <span className="inline-flex items-center rounded-full px-3 py-[5px] text-[10.5px] font-medium uppercase leading-none tracking-[0.2em] text-neutral-200 ring-1 ring-inset ring-white/25">
                                    {tr("Субсидируется")}
                                </span>
                            </div>
                            <TierPrices prices={ASMAN_AI} dark />
                        </div>
                    </div>
                </div>
            </div>

            <PlusJoin />

            {/* ===== 3. ПО ЖЕЛАНИЮ ===== */}
            <div className="rounded-[28px] border border-neutral-200/80 p-5 pt-8 sm:p-10 sm:pt-12">
                <div className="flex items-center gap-3">
                    <StepNum n={3} />
                    <span className={`${STEP_LABEL} text-neutral-950`}>{tr("По желанию")}</span>
                </div>
                <h3 className="mt-4 text-[22px] font-semibold tracking-[-0.03em] text-neutral-950 sm:text-[26px]">{tr("Дополнительные опции")}</h3>
                <p className="mt-1.5 max-w-[52ch] text-[15px] leading-relaxed text-neutral-500 sm:text-base">{tr("Подключаются к боту по желанию.")}</p>

                <ul className="mt-6 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:mt-8 sm:gap-4 xl:grid-cols-4">
                    {ADDONS.map((a) => (
                        <li key={a.name} className="flex flex-col gap-6 rounded-[22px] bg-neutral-50/70 p-5 ring-1 ring-neutral-200/80 sm:p-6">
                            <span className="grid size-11 place-items-center rounded-2xl bg-neutral-950 text-white">
                                <a.icon size={20} strokeWidth={1.8} aria-hidden="true" />
                            </span>
                            <div>
                                <h4 className="text-[17px] font-semibold tracking-[-0.02em] text-neutral-950">{a.name}</h4>
                                <p className="mt-1.5 text-[15px] leading-snug text-neutral-500">{tr(a.text)}</p>
                            </div>
                            <p className="mt-auto border-t border-neutral-200/80 pt-4 text-[16px] font-semibold tabular-nums text-neutral-950">
                                + {a.price} <span className="font-medium text-neutral-500">{tr("сом/мес.")}</span>
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
