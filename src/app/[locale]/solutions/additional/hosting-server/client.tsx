"use client";

import React, { useState } from "react";
import {
    ArrowRight,
    ArrowUpRight,
    Check,
} from "lucide-react";
import { useTr } from "@/i18n/tr";
import { LeadForm } from "../../seo-opt/shared";
import {
    EASE,
    FOCUS,
    gridLines,
    Reveal,
    SectionHeader,
    FaqList,
    type FaqItem,
} from "../../mobile-apps/mobile-shared";

// За полгода платят как за 5 месяцев, перенос при этом бесплатный.
const MIGRATION_PRICE = 500;

type Period = "6m" | "1m";

interface Plan {
    id: string;
    name: string;
    text: string;
    monthly: number;
    sixMonths: number;
    features: string[];
    /** выделенный тариф */
    dark?: boolean;
}

const PLANS: Plan[] = [
    {
        id: "simple",
        name: "Простой сайт",
        text: "Лендинг или визитка",
        monthly: 360,
        sixMonths: 1800,
        features: ["SSL-сертификат", "Бэкапы каждый день", "Мониторинг 24/7"],
    },
    {
        id: "medium",
        name: "Средний сайт",
        text: "Корпоративный сайт или каталог",
        monthly: 560,
        sixMonths: 2800,
        features: ["Всё из «Простого»", "Больше ресурсов", "База данных"],
        dark: true,
    },
    {
        id: "large",
        name: "Большой сайт",
        text: "Интернет-магазин или сервис",
        monthly: 760,
        sixMonths: 3800,
        features: ["Всё из «Среднего»", "Максимум ресурсов", "Приоритетная поддержка"],
    },
];

const fmt = (n: number) => n.toLocaleString("ru-RU").replace(/ /g, " ");

function PriceList() {
    const tr = useTr();
    return (
        <ul className="w-full max-w-[420px] divide-y divide-white/10 rounded-[20px] bg-white/[0.04] ring-1 ring-white/10">
            {PLANS.map((p) => (
                <li key={p.id} className="flex items-baseline justify-between gap-4 px-6 py-5">
                    <span className="text-[17px] font-medium text-neutral-200">{tr(p.name)}</span>
                    <span className="text-right">
                        <span className="block text-[22px] font-semibold tabular-nums tracking-[-0.03em] text-white">
                            {fmt(p.monthly)} <span className="text-[14px] font-normal text-neutral-400">{tr("сом/мес")}</span>
                        </span>
                        <span className="block text-[13px] tabular-nums text-neutral-500">
                            {fmt(p.sixMonths)} {tr("сом за полгода")}
                        </span>
                    </span>
                </li>
            ))}
        </ul>
    );
}

function Hero() {
    const tr = useTr();

    return (
        <section className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal immediate className="flex flex-col justify-center lg:col-span-6">

                <h1 className="text-[50px] font-semibold leading-[0.95] tracking-[-0.055em] text-neutral-950 min-[400px]:text-[56px] sm:text-[84px] lg:text-[70px] xl:text-[88px] 2xl:text-[100px]">
                    {tr("Хостинг")}{" "}
                    <span className="block text-neutral-300">{tr("для сайтов")}</span>
                </h1>

                <p className="mt-6 max-w-[34ch] text-[19px] leading-[1.5] text-neutral-500 sm:text-[22px]">
                    {tr("Для сайтов бизнеса в Бишкеке и по всему Кыргызстану. SSL и ежедневные бэкапы включены.")}
                </p>

                <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                        href="#pricing"
                        className={`group inline-flex items-center justify-between gap-5 rounded-full bg-neutral-950 py-2 pl-7 pr-2 text-[15px] font-semibold tracking-tight text-white transition-all duration-300 hover:bg-neutral-800 active:scale-[0.98] sm:justify-center ${FOCUS}`}
                    >
                        <span>{tr("Выбрать тариф")}</span>
                        <span className={`flex h-11 w-11 items-center justify-center rounded-full bg-white text-neutral-950 transition-transform duration-500 ${EASE} group-hover:rotate-45`}>
                            <ArrowUpRight size={18} aria-hidden="true" />
                        </span>
                    </a>
                    <a
                        href="#migration"
                        className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-[15px] font-semibold text-neutral-700 ring-1 ring-neutral-200 transition-colors duration-300 hover:bg-neutral-50 hover:text-neutral-950 ${FOCUS}`}
                    >
                        {tr("Перенос сайта")}
                        <ArrowRight size={16} className={`transition-transform duration-500 ${EASE} group-hover:translate-x-1`} aria-hidden="true" />
                    </a>
                </div>
            </Reveal>

            <Reveal immediate delay={120} className="lg:col-span-6">
                <div className="relative flex h-full items-center justify-center overflow-hidden rounded-[28px] bg-neutral-950 px-5 py-12 sm:py-16 lg:min-h-[480px]">
                    <div aria-hidden className="absolute inset-0" style={gridLines("center")} />
                    <div className="relative w-full flex justify-center">
                        <PriceList />
                    </div>
                </div>
            </Reveal>
        </section>
    );
}

function PeriodSwitch({ period, onChange }: { period: Period; onChange: (p: Period) => void }) {
    const tr = useTr();
    const options: { id: Period; label: string }[] = [
        { id: "6m", label: "6 месяцев" },
        { id: "1m", label: "1 месяц" },
    ];
    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <div role="radiogroup" aria-label={tr("Период оплаты")} className="inline-flex w-fit rounded-xl border border-neutral-200 bg-neutral-50 p-1">
                {options.map((o) => {
                    const on = period === o.id;
                    return (
                        <button
                            key={o.id}
                            type="button"
                            role="radio"
                            aria-checked={on}
                            onClick={() => onChange(o.id)}
                            className={`cursor-pointer rounded-lg px-5 py-2 text-[14px] font-medium transition-colors duration-200 sm:px-6 ${FOCUS} ${
                                on ? "bg-white text-neutral-950 shadow-sm ring-1 ring-neutral-200" : "text-neutral-500 hover:text-neutral-950"
                            }`}
                        >
                            {tr(o.label)}
                        </button>
                    );
                })}
            </div>
            <p className="text-[14px] text-neutral-500">{tr("При оплате за 6 месяцев перенос сайта бесплатный.")}</p>
        </div>
    );
}

function PlanCard({ plan, period }: { plan: Plan; period: Period }) {
    const tr = useTr();
    const half = period === "6m";
    const rows: [string, string][] = half
        ? [
              ["Срок", tr("6 месяцев")],
              ["Экономия", `${fmt(plan.monthly * 6 - plan.sixMonths)} ${tr("сом")}`],
              ["Перенос сайта", tr("Бесплатно")],
          ]
        : [
              ["Срок", tr("1 месяц")],
              ["За 6 месяцев", `${fmt(plan.sixMonths)} ${tr("сом")}`],
              ["Перенос сайта", `${MIGRATION_PRICE} ${tr("сом")}`],
          ];

    return (
        <article
            className={`flex h-full flex-col rounded-[20px] border bg-white p-7 text-neutral-950 sm:p-8 ${
                plan.dark ? "border-neutral-950 ring-1 ring-neutral-950" : "border-neutral-200"
            }`}
        >
            <h3 className="text-[24px] font-semibold tracking-[-0.03em] sm:text-[26px]">{tr(plan.name)}</h3>
            <p className="mt-1.5 text-[15px] text-neutral-500">{tr(plan.text)}</p>

            <div className="mt-8 flex items-baseline gap-2">
                <span className="text-[40px] font-semibold leading-none tracking-[-0.04em] tabular-nums sm:text-[44px]">
                    {fmt(half ? plan.sixMonths : plan.monthly)}
                </span>
                <span className="text-[15px] text-neutral-500">
                    {tr("сом")}
                    {half ? ` / 6 ${tr("мес")}` : ` / ${tr("мес")}`}
                </span>
            </div>

            <dl className="mt-7 border-t border-neutral-200 text-[14px]">
                {rows.map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between border-b border-neutral-200 py-3">
                        <dt className="text-neutral-500">{tr(k)}</dt>
                        <dd className="font-medium tabular-nums text-neutral-950">{v}</dd>
                    </div>
                ))}
            </dl>

            <ul className="mt-6 space-y-2.5">
                {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-[15px] text-neutral-700">
                        <Check size={15} strokeWidth={2.25} className="shrink-0 text-neutral-950" aria-hidden="true" />
                        {tr(f)}
                    </li>
                ))}
            </ul>

            <div className="mt-auto pt-8">
                <a
                    href="#request"
                    className={`group flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-[15px] font-semibold transition-colors duration-200 ${FOCUS} ${
                        plan.dark ? "bg-neutral-950 text-white hover:bg-neutral-800" : "border border-neutral-300 text-neutral-950 hover:border-neutral-950"
                    }`}
                >
                    {tr("Подключить")}
                    <ArrowUpRight size={16} aria-hidden="true" />
                </a>
            </div>
        </article>
    );
}

function Pricing() {
    const [period, setPeriod] = useState<Period>("6m");
    return (
        <div className="space-y-8">
            <PeriodSwitch period={period} onChange={setPeriod} />
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                {PLANS.map((p, i) => (
                    <Reveal key={p.id} delay={i * 100} className="h-full">
                        <PlanCard plan={p} period={period} />
                    </Reveal>
                ))}
            </div>
        </div>
    );
}

function MigrationCard() {
    const tr = useTr();
    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
            <div className="relative overflow-hidden rounded-[28px] bg-neutral-950 p-7 text-white sm:p-9">
                <div aria-hidden className="absolute inset-0" style={gridLines("top left")} />
                <div className="relative">
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-neutral-500">{tr("При оплате за полгода")}</span>
                    <div className="mt-6 text-[48px] font-semibold leading-none tracking-[-0.05em] text-white sm:text-[60px]">{tr("0 сом")}</div>
                    <p className="mt-4 max-w-[36ch] text-[16px] leading-relaxed text-neutral-400">
                        {tr("Перенесём файлы, базу данных и настроим домен.")}
                    </p>
                </div>
            </div>
            <div className="rounded-[28px] border border-neutral-200/80 bg-white p-7 sm:p-9">
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-neutral-400">{tr("При помесячной оплате")}</span>
                <div className="mt-6 text-[48px] font-semibold leading-none tracking-[-0.05em] text-neutral-950 sm:text-[60px]">
                    {MIGRATION_PRICE} {tr("сом")}
                </div>
                <p className="mt-4 max-w-[36ch] text-[16px] leading-relaxed text-neutral-500">
                    {tr("Разовая оплата.")}
                </p>
            </div>
        </div>
    );
}

const FAQ: FaqItem[] = [
    { q: "Какой тариф выбрать?", a: "Напишите нам, и мы подскажем." },
    { q: "Домен входит в цену?", a: "Нет, домен оплачивается отдельно по цене регистратора." },
];

export default function HostingServerPage() {
    const tr = useTr();

    return (
        <main className="mx-auto max-w-[1544px] space-y-28 overflow-x-clip bg-white px-5 pb-32 pt-28 font-sans text-neutral-900 sm:space-y-40 sm:px-10">
            <Hero />

            <section id="pricing" className="scroll-mt-28 space-y-14 sm:space-y-16">
                <Reveal>
                    <SectionHeader num="02" label="Тарифы">
                        {tr("Цены на хостинг")}
                    </SectionHeader>
                </Reveal>
                <Pricing />
            </section>

            <section id="migration" className="scroll-mt-28 space-y-14 sm:space-y-16">
                <Reveal>
                    <SectionHeader num="03" label="Перенос сайта">
                        {tr("Перенос")} <span className="block text-neutral-300">{tr("с другого хостинга")}</span>
                    </SectionHeader>
                </Reveal>
                <Reveal>
                    <MigrationCard />
                </Reveal>
            </section>

            <section className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
                <Reveal className="lg:col-span-4">
                    <div className="lg:sticky lg:top-28">
                        <SectionHeader num="04" label="FAQ">
                            {tr("Вопросы")}
                        </SectionHeader>
                    </div>
                </Reveal>
                <Reveal className="lg:col-span-8">
                    <FaqList items={FAQ} idPrefix="hosting-faq" />
                </Reveal>
            </section>

            <Reveal>
                <LeadForm
                    id="request"
                    service="hosting"
                    serviceTitle="Хостинг"
                    title="Подключить хостинг"
                    text="Подберём тариф и перенесём сайт."
                    points={["Перенос бесплатно при оплате за полгода", "SSL и ежедневные бэкапы включены"]}
                />
            </Reveal>
        </main>
    );
}
