"use client";

/* ============================================================
   3D INTERACTIVE — /solutions/3d-design
   Дизайн как у страниц SEO и Audits:
   01 Наши услуги · 02 Что входит в работу · 03 Почему 3D
   04 Наши гарантии · финальный CTA
   ============================================================ */

import React from "react";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight, BadgeCheck, Check, Download, Rotate3d, Sparkles } from "lucide-react";
import { useTr } from "@/i18n/tr";
import { PromoOldPrice, PromoPrice } from "@/components/ui/promo-price";
import { EASE, DOT_PATTERN, gridLines, useInView, Reveal, SectionHeader } from "../seo-opt/shared";
import { ModelGallery } from "./model-gallery";
import { ThreeLoadingNotice } from "./loading-notice";
import { DragCube, FormatsVisual, ModelToRenderVisual, type VisualProps } from "./three-visuals";
import { THREE_SERVICES, THREE_BASE, type ThreeService } from "./three-data";

// ============================================================
// 01 — УСЛУГИ: 3 КАРТОЧКИ
// ============================================================
function ServiceCard({ d }: { d: ThreeService }) {
    const tr = useTr();
    const [visualRef, inView] = useInView<HTMLDivElement>(0.4);
    const Icon = d.icon;
    const Mockup = d.CardMockup;

    return (
        <article className="group flex h-full flex-col rounded-[28px] border border-neutral-200/80 bg-white p-2 transition-all duration-500 hover:border-neutral-300 hover:shadow-[0_30px_60px_-25px_rgba(0,0,0,0.25)]">
            {/* Настоящая 3D-сцена: её можно крутить (не ссылка) */}
            <div ref={visualRef} className="relative h-[340px] overflow-hidden rounded-[22px] bg-neutral-950">
                <div aria-hidden className="absolute inset-0" style={gridLines("center")} />
                <div
                    aria-hidden
                    className={`absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-[90px] transition-opacity duration-700 group-hover:opacity-100 ${d.glow}`}
                />

                <Mockup active={inView} />

                <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between p-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white backdrop-blur">
                        <Icon size={16} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] font-semibold tabular-nums tracking-widest text-neutral-500">{d.num}</span>
                </div>
            </div>

            {/* Текст — ссылка на страницу услуги */}
            <Link
                href={`${THREE_BASE}/${d.slug}`}
                className="flex flex-1 flex-col rounded-[22px] p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/70 focus-visible:ring-offset-2 sm:p-7"
            >
                <h2 className="text-[26px] font-semibold leading-[1.1] tracking-[-0.035em] text-neutral-950 sm:text-[30px]">{tr(d.title)}</h2>

                <p className="mt-3 max-w-[52ch] text-[16px] leading-relaxed text-neutral-600 sm:text-[17px]">{tr(d.description)}</p>

                <div className="mt-auto pt-6">
                    <div className="flex items-center justify-between gap-4 border-t border-neutral-200/80 pt-5">
                        <dl className="flex flex-wrap items-start gap-x-8 gap-y-3">
                            <div>
                                <dt className="font-mono text-[10px] font-semibold uppercase tracking-widest text-neutral-400">{tr("Стоимость")}</dt>
                                <dd className="mt-1">
                                    <PromoOldPrice price={tr(d.price)} />
                                </dd>
                            </div>
                            <div>
                                <dt className="font-mono text-[10px] font-semibold uppercase tracking-widest text-neutral-400">{tr("Срок")}</dt>
                                <dd className="mt-1 whitespace-nowrap text-[17px] font-semibold tracking-tight text-neutral-950 sm:text-[19px]">{tr(d.term)}</dd>
                            </div>
                        </dl>
                        <span
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 transition-all duration-500 ${EASE} group-hover:rotate-45 group-hover:border-neutral-950 group-hover:bg-neutral-950 group-hover:text-white`}
                        >
                            <ArrowUpRight size={18} aria-hidden="true" />
                        </span>
                    </div>
                    {/* Акция −50% до 31 декабря: новая цена — отдельно, ниже срока */}
                    <PromoPrice price={tr(d.price)} link={false} className="mt-4" />
                </div>
            </Link>
        </article>
    );
}

function ServiceCards() {
    return (
        <div className="grid grid-cols-1 items-stretch gap-5 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
            {THREE_SERVICES.map((d, i) => (
                <Reveal key={d.slug} delay={i * 100} className={`h-full ${i === 2 ? "md:col-span-2 xl:col-span-1" : ""}`}>
                    <ServiceCard d={d} />
                </Reveal>
            ))}
        </div>
    );
}

// ============================================================
// 02 — ЧТО ВХОДИТ В РАБОТУ
// ============================================================
function IncludesSection() {
    const tr = useTr();

    return (
        <ul className="border-b border-neutral-200">
            {THREE_SERVICES.map((d) => {
                const Icon = d.icon;
                return (
                    <li key={d.slug}>
                        <Reveal>
                            <div className="grid gap-8 border-t border-neutral-200 py-10 sm:py-14 lg:grid-cols-12 lg:gap-12">
                                {/* Слева: услуга */}
                                <div className="lg:col-span-4">
                                    <div className="flex items-center gap-3">
                                        <span className="font-mono text-[12px] font-semibold tabular-nums text-neutral-400">{d.num}</span>
                                        <span className="h-px w-8 bg-neutral-300" />
                                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-neutral-950 text-white">
                                            <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                                        </span>
                                    </div>
                                    <h3 className="mt-6 text-[28px] font-semibold leading-[1.08] tracking-[-0.04em] text-neutral-950 sm:text-[36px]">{tr(d.title)}</h3>
                                    <div className="mt-4 flex flex-wrap gap-2">
                                        <span className="inline-flex rounded-full bg-neutral-100 px-3 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                                            {tr(d.format)}
                                        </span>
                                        <span className="inline-flex rounded-full bg-[#E7F8EE] px-3 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#058447]">
                                            {tr(d.price)}
                                        </span>
                                    </div>
                                    <div className="mt-6">
                                        <Link
                                            href={`${THREE_BASE}/${d.slug}`}
                                            className="group/more inline-flex items-center gap-2 rounded-full text-[15px] font-semibold text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/70 focus-visible:ring-offset-2"
                                        >
                                            <span className="border-b border-neutral-300 pb-0.5 transition-colors duration-300 group-hover/more:border-neutral-950">
                                                {tr("Подробнее об услуге")}
                                            </span>
                                            <ArrowUpRight
                                                size={16}
                                                className={`transition-transform duration-500 ${EASE} group-hover/more:-translate-y-0.5 group-hover/more:translate-x-0.5`}
                                                aria-hidden="true"
                                            />
                                        </Link>
                                    </div>
                                </div>

                                {/* Справа: что входит */}
                                <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:col-span-8 lg:pt-2">
                                    {d.includes.map((item) => (
                                        <li key={item} className="flex items-start gap-3 text-[16px] leading-snug text-neutral-700 sm:text-[18px]">
                                            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#E7F8EE] text-[#058447]">
                                                <Check size={13} strokeWidth={3} aria-hidden="true" />
                                            </span>
                                            {tr(item)}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Reveal>
                    </li>
                );
            })}
        </ul>
    );
}

// ============================================================
// 03 — ПОЧЕМУ 3D: карточки
// ============================================================
interface ExtraBlock {
    icon: React.ElementType;
    title: string;
    text: string;
    Visual: React.ComponentType<VisualProps>;
    span: string;
    dark: boolean;
}

const EXTRA_BLOCKS: ExtraBlock[] = [
    {
        icon: Rotate3d,
        title: "Интерактив прямо в браузере",
        text: "Посетитель сам вращает модель, рассматривает детали и меняет цвета — без приложений и плагинов. Попробуйте покрутить куб.",
        Visual: DragCube,
        span: "lg:col-span-12",
        dark: true,
    },
    {
        icon: Sparkles,
        title: "Фотореализм без съёмки",
        text: "Изображения, которые сложно отличить от фото, — без студии и образца товара.",
        Visual: ModelToRenderVisual,
        span: "lg:col-span-6",
        dark: false,
    },
    {
        icon: Download,
        title: "Готовые форматы",
        text: "Изображения, видео и 3D-модели для сайта, маркетплейсов и рекламы.",
        Visual: FormatsVisual,
        span: "lg:col-span-6",
        dark: false,
    },
];

function ExtraCard({ item }: { item: ExtraBlock }) {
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
                        <div aria-hidden className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/25 blur-[100px]" />
                        <div aria-hidden="true" className="relative flex w-full justify-center">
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
            <div ref={visualRef} className="relative flex h-[270px] items-center justify-center overflow-hidden rounded-[22px] border border-neutral-200/70 bg-white sm:h-[300px]">
                <div aria-hidden className="absolute inset-0" style={DOT_PATTERN} />
                <div aria-hidden="true" className="relative">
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
                    <Icon size={19} strokeWidth={2} aria-hidden="true" />
                </span>
            </div>
        </article>
    );
}

function ExtraBlocks() {
    return (
        <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12">
            {EXTRA_BLOCKS.map((item, i) => (
                <Reveal key={item.title} delay={i === 2 ? 100 : 0} className={item.span}>
                    <ExtraCard item={item} />
                </Reveal>
            ))}
        </div>
    );
}

// ============================================================
// СТРАНИЦА
// ============================================================
export default function ThreeInteractivePage() {
    const tr = useTr();

    return (
        <main className="mx-auto max-w-[1544px] space-y-28 overflow-x-clip bg-white px-5 pb-32 pt-28 font-sans text-neutral-900 sm:space-y-40 sm:px-10">
            <ThreeLoadingNotice />

            {/* 01 / НАШИ УСЛУГИ */}
            <section className="space-y-14 sm:space-y-20">
                <SectionHeader num="01" label="Наши услуги" title="3D-визуализация в Бишкеке" muted="сайты, товары и интерьеры" as="h1" />

                <ServiceCards />
            </section>

            {/* 02 / ЖИВЫЕ 3D-МОДЕЛИ — демонстрация возможностей (список моделей: three-models.ts) */}
            <section className="space-y-14 sm:space-y-16">
                <Reveal>
                    <SectionHeader num="02" label="Живые 3D-модели" title="Покрутите сами —" muted="это работает прямо в браузере" />
                </Reveal>
                <ModelGallery />
            </section>

            {/* 03 / ЧТО ВХОДИТ В РАБОТУ */}
            <section className="space-y-14 sm:space-y-16">
                <Reveal>
                    <SectionHeader num="03" label="Что входит в работу" title="Понятный объём работ" muted="в каждой услуге" />
                </Reveal>
                <IncludesSection />
            </section>

            {/* 04 / ПОЧЕМУ 3D */}
            <section className="space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="04" label="Почему 3D" title="Покажите больше," muted="чем на фото" />
                </Reveal>
                <ExtraBlocks />
            </section>

            {/* 05 / ГАРАНТИИ */}
            <section className="space-y-14 sm:space-y-16">
                <Reveal>
                    <SectionHeader num="05" label="Наши гарантии" />
                </Reveal>

                <div className="border-b border-neutral-200">
                    <Reveal>
                        <div className="group grid grid-cols-12 items-start gap-4 border-t border-neutral-200 py-10 sm:gap-6 sm:py-14">
                            <p className="col-span-12 text-[32px] font-semibold leading-[1.05] tracking-[-0.045em] text-neutral-950 sm:col-span-10 sm:text-5xl lg:text-[64px]">
                                {tr("Гарантия качества")}{" "}
                                <span className="text-neutral-300 transition-colors duration-500 group-hover:text-neutral-500">{tr("или 100% возврат средств")}</span>
                            </p>
                            <div className="col-span-2 hidden justify-end pt-2 sm:flex">
                                <span
                                    className={`flex h-14 w-14 items-center justify-center rounded-full border border-neutral-200 text-neutral-950 transition-all duration-500 ${EASE} group-hover:-rotate-12 group-hover:border-neutral-950 group-hover:bg-neutral-950 group-hover:text-white`}
                                >
                                    <BadgeCheck size={22} strokeWidth={1.8} aria-hidden="true" />
                                </span>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* ФИНАЛЬНЫЙ CTA */}
            <Reveal>
                <section className="relative overflow-hidden rounded-[32px] bg-neutral-950 px-6 py-10 text-white sm:px-12 sm:py-12">
                    <div aria-hidden className="absolute inset-0" style={gridLines("top right")} />

                    <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                        <div className="max-w-3xl space-y-3">
                            <h2 className="text-[32px] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:text-[56px]">{tr("Обсудим ваш 3D-проект")}</h2>
                            <p className="max-w-md text-[15px] leading-relaxed text-neutral-400 sm:text-base">{tr("Расскажите о задаче — предложим решение и рассчитаем стоимость.")}</p>
                        </div>

                        <Link
                            href="/contacts"
                            className="group inline-flex w-full shrink-0 items-center justify-between gap-4 rounded-full bg-white py-2 pl-7 pr-2 font-mono text-sm font-bold uppercase tracking-wider text-neutral-950 transition-all duration-300 hover:bg-neutral-100 active:scale-95 sm:w-auto sm:justify-center"
                        >
                            <span>{tr("Обсудить 3D-проект")}</span>
                            <span className={`flex h-11 w-11 items-center justify-center rounded-full bg-neutral-950 text-white transition-transform duration-500 ${EASE} group-hover:rotate-45`}>
                                <ArrowUpRight size={18} aria-hidden="true" />
                            </span>
                        </Link>
                    </div>
                </section>
            </Reveal>
        </main>
    );
}
