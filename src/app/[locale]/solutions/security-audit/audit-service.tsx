"use client";

/* ============================================================
   СТРАНИЦА УСЛУГИ АУДИТА — дизайн как у страниц SEO-услуг
   HERO · 01 Что входит · 02 Какую проблему решает · 03 Этапы
   04 Что вы получаете · 05 Сроки · 06 FAQ · 07 Заявка
   Контент каждой услуги — в audit-data.ts
   ============================================================ */

import React from "react";
import { Check, FileText } from "lucide-react";
import { useTr } from "@/i18n/tr";
import {
    EASE,
    DOT_PATTERN,
    gridLines,
    useInView,
    Reveal,
    SectionHeader,
    ServiceHero,
    ProblemsList,
    ProcessSteps,
    DurationBlock,
    daysWord,
    Faq,
    LeadForm,
} from "../seo-opt/shared";
import { findAudit, totalDays, workDaysLabel, type AuditService, type AuditSlug } from "./audit-data";

/* ============================================================
   ВИЗУАЛ HERO: мокап услуги (оживает при появлении)
   ============================================================ */
function HeroVisual({ a }: { a: AuditService }) {
    const [ref, active] = useInView<HTMLDivElement>(0.3);
    const Visual = a.HeroVisual;
    return (
        <div ref={ref} aria-hidden="true" className="flex justify-center py-2">
            <div className="origin-center sm:max-lg:scale-[1.15] xl:scale-[1.15]">
                <Visual active={active} />
            </div>
        </div>
    );
}

/* ============================================================
   01 — ЧТО ВХОДИТ: бенто из 5 карточек (3+3 / 2+2+2 из 6 колонок)
   ============================================================ */
const SPANS = ["lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];

function IncludesGrid({ items }: { items: AuditService["features"] }) {
    const tr = useTr();
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-6">
            {items.map(({ icon: Icon, title, text }, i) => {
                const span = SPANS[i] ?? "lg:col-span-2";
                const wide = span === "lg:col-span-3";
                const last = i === items.length - 1;
                return (
                    <Reveal key={title} delay={(i % 3) * 90} className={`${span} ${last ? "sm:col-span-2 lg:col-span-2" : ""}`}>
                        <article
                            className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] border p-7 transition-all duration-500 ${EASE} hover:-translate-y-1 motion-reduce:hover:translate-y-0 sm:p-8 ${
                                last
                                    ? "border-neutral-900 bg-neutral-950 text-white"
                                    : "border-neutral-200/80 bg-neutral-50/70 hover:border-neutral-300 hover:bg-white hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.2)]"
                            } ${wide ? "min-h-[260px] sm:min-h-[300px]" : "min-h-[240px] sm:min-h-[280px]"}`}
                        >
                            {last && <div aria-hidden className="absolute inset-0" style={gridLines("top right")} />}
                            {!last && <div aria-hidden className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={DOT_PATTERN} />}

                            <div className="relative flex items-start justify-between gap-4">
                                <span
                                    className={`flex h-14 w-14 items-center justify-center rounded-[18px] transition-colors duration-500 ${
                                        last
                                            ? "bg-emerald-400 text-neutral-950"
                                            : "bg-white text-neutral-700 ring-1 ring-neutral-200/80 group-hover:bg-neutral-950 group-hover:text-white group-hover:ring-neutral-950"
                                    }`}
                                >
                                    <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
                                </span>
                                <span className={`font-mono text-[12px] font-semibold tabular-nums ${last ? "text-neutral-500" : "text-neutral-400"}`}>
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                            </div>

                            <div className="relative mt-10 space-y-2.5">
                                <h3
                                    className={`font-semibold leading-[1.12] tracking-[-0.03em] ${wide ? "text-[26px] sm:text-[32px]" : "text-[22px] sm:text-[26px]"} ${
                                        last ? "text-white" : "text-neutral-950"
                                    }`}
                                >
                                    {tr(title)}
                                </h3>
                                <p className={`max-w-[46ch] text-[15px] leading-relaxed sm:text-[17px] ${last ? "text-neutral-400" : "text-neutral-500"}`}>{tr(text)}</p>
                            </div>
                        </article>
                    </Reveal>
                );
            })}
        </div>
    );
}

/* ============================================================
   04 — ЧТО ПОЛУЧАЕТ КЛИЕНТ: отчёт слева, список справа
   ============================================================ */
function ReportStack({ title, sections }: { title: string; sections: string[] }) {
    const tr = useTr();
    const [ref, active] = useInView<HTMLDivElement>(0.35);

    return (
        <div ref={ref} aria-hidden="true" className="relative mx-auto h-[360px] w-full max-w-[340px]">
            <div className="absolute inset-x-8 top-2 h-[320px] rotate-[-6deg] rounded-[18px] bg-white/90 transition-transform duration-700 group-hover:rotate-[-9deg]" />
            <div className="absolute inset-x-4 top-3 h-[320px] rotate-[3deg] rounded-[18px] bg-white/95 transition-transform duration-700 group-hover:rotate-[6deg]" />

            <div className="absolute inset-x-0 top-5 rounded-[18px] bg-white p-5 text-neutral-900 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
                <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-[14px] font-bold tracking-tight">
                        <FileText size={16} className="text-[#058447]" />
                        {tr(title)}
                    </span>
                    <span className="rounded bg-neutral-950 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">PDF</span>
                </div>

                <ul className="mt-4 space-y-2.5">
                    {sections.map((s, i) => (
                        <li key={s} className="flex items-center gap-2.5">
                            <span
                                className={`grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#058447] text-white transition-all duration-500 ${EASE} motion-reduce:transition-none ${
                                    active ? "scale-100 opacity-100" : "scale-50 opacity-0"
                                }`}
                                style={{ transitionDelay: active ? `${200 + i * 150}ms` : "0ms" }}
                            >
                                <Check size={11} strokeWidth={3.5} />
                            </span>
                            <span className="flex-1 text-[13px] font-medium text-neutral-700">{tr(s)}</span>
                            <span className="h-1.5 w-10 rounded-full bg-neutral-100" />
                        </li>
                    ))}
                </ul>

                <div className="mt-5 space-y-2 border-t border-neutral-100 pt-4">
                    <div className="h-2 w-full rounded-full bg-neutral-100" />
                    <div className="h-2 w-4/5 rounded-full bg-neutral-100" />
                    <div className="h-2 w-3/5 rounded-full bg-neutral-100" />
                </div>
            </div>
        </div>
    );
}

function Deliverables({ a }: { a: AuditService }) {
    const tr = useTr();
    return (
        <div className="group relative overflow-hidden rounded-[28px] bg-neutral-950 p-2 text-white">
            <div className="grid gap-2 lg:grid-cols-12">
                <div className="relative flex items-center justify-center overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.03] px-6 py-12 lg:col-span-5">
                    <div aria-hidden className="absolute inset-0" style={gridLines("center")} />
                    <div aria-hidden className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/25 blur-[100px]" />
                    <div className="relative w-full">
                        <ReportStack title={a.reportTitle} sections={a.reportSections} />
                    </div>
                </div>

                <ul className="grid content-center gap-px overflow-hidden rounded-[22px] sm:grid-cols-2 lg:col-span-7">
                    {a.deliverables.map(({ icon: Icon, title, text }, i) => (
                        <li key={title} className="flex flex-col justify-between gap-8 bg-white/[0.03] p-6 transition-colors duration-500 hover:bg-white/[0.06] sm:p-8">
                            <div className="flex items-center justify-between">
                                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.06] text-emerald-400 ring-1 ring-white/10">
                                    <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
                                </span>
                                <span className="font-mono text-[12px] font-semibold tabular-nums text-neutral-600">{String(i + 1).padStart(2, "0")}</span>
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-[22px] font-semibold leading-tight tracking-[-0.03em] sm:text-[26px]">{tr(title)}</h3>
                                <p className="text-[15px] leading-relaxed text-neutral-400 sm:text-[16px]">{tr(text)}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

/* ============================================================
   СТРАНИЦА
   ============================================================ */
export function AuditServicePage({ slug }: { slug: AuditSlug }) {
    const tr = useTr();
    const a = findAudit(slug);
    const days = totalDays(a);
    const [includesTitle, includesMuted] = a.includesTitle;

    return (
        <main className="mx-auto max-w-[1544px] space-y-28 overflow-x-clip bg-white px-5 pb-32 pt-28 font-sans text-neutral-900 sm:space-y-40 sm:px-10">
            {/* HERO */}
            <ServiceHero
                eyebrow="Audits"
                num={a.num}
                title={a.heading}
                description={a.description}
                price={a.price}
                facts={[
                    { label: "Формат", value: a.format },
                    { label: "Срок", value: tr(workDaysLabel(days)) },
                ]}
                primaryCta={{ label: "Заказать аудит", href: "#request" }}
                secondaryCta={{ label: "Что входит", href: "#includes" }}
                visual={<HeroVisual a={a} />}
                glow={a.glow}
            />

            {/* 01 / ЧТО ВХОДИТ */}
            <section id="includes" className="scroll-mt-28 space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="01" label="Что входит в услугу" title={includesTitle} muted={includesMuted} />
                </Reveal>
                <IncludesGrid items={a.features} />
            </section>

            {/* 02 / КАКУЮ ПРОБЛЕМУ РЕШАЕТ */}
            <section className="space-y-14 sm:space-y-16">
                <Reveal>
                    <SectionHeader num="02" label="Какую проблему решает" title="Когда нужен аудит" muted="и что он даёт" />
                </Reveal>
                <ProblemsList items={a.problems} solutionLabel="Что даёт аудит" />
            </section>

            {/* 03 / ЭТАПЫ */}
            <ProcessSteps num="03" label="Этапы выполнения работы" title="Как проходит аудит" muted="шаг за шагом" steps={a.steps} />

            {/* 04 / ЧТО ПОЛУЧАЕТ КЛИЕНТ */}
            <section className="space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="04" label="Что вы получаете" title="Понятный результат" muted="который можно внедрить" />
                </Reveal>
                <Reveal>
                    <Deliverables a={a} />
                </Reveal>
            </section>

            {/* 05 / СРОКИ */}
            <section className="space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="05" label="Сроки выполнения" title="Быстро и по плану" muted="без затягивания" />
                </Reveal>
                <Reveal>
                    <DurationBlock
                        total={days}
                        unit={tr(`рабочих ${daysWord(days)}`)}
                        note="Срок зависит от размера проекта. Точный срок назовём после брифа."
                        stages={a.stages}
                    />
                </Reveal>
            </section>

            {/* 06 / FAQ */}
            <section className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
                <Reveal className="lg:col-span-4">
                    <div className="lg:sticky lg:top-28">
                        <SectionHeader num="06" label="FAQ" title="Частые вопросы" />
                    </div>
                </Reveal>
                <Reveal className="lg:col-span-8">
                    <Faq items={a.faq} />
                </Reveal>
            </section>

            {/* 07 / ЗАЯВКА */}
            <Reveal>
                <LeadForm
                    id="request"
                    service={a.slug}
                    serviceTitle={a.title}
                    title={`${tr("Закажите")} ${tr(a.title)}`}
                    text="Оставьте заявку — уточним задачу и назовём стоимость и сроки для вашего проекта."
                    points={["Гарантия качества или 100% возврат средств", "Работаем под строгим NDA"]}
                />
            </Reveal>
        </main>
    );
}
