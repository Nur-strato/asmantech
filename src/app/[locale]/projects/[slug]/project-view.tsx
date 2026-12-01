"use client";

/* ============================================================
   СТРАНИЦА КЕЙСА: хлебные крошки → шапка + кнопка «Открыть демо» →
   Interactive Demo → О проекте → Что сделали → Следующий проект
   Данные — src/data/projects.ts
   ============================================================ */

import React, { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Play } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useTr } from "@/i18n/tr";
import { PROJECTS_BASE, findProject, nextProject, projectDomain } from "@/data/projects";
import { FullscreenDemo } from "@/components/ui/fullscreen-demo";
import { DemoViewer } from "./demo-viewer";

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/40 focus-visible:ring-offset-2";
const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";

export function ProjectView({ slug }: { slug: string }) {
    const tr = useTr();
    const [demoOpen, setDemoOpen] = useState(false);
    const p = findProject(slug);
    if (!p) return null;
    const next = nextProject(slug);
    const shots = p.shots ?? [];
    const hasAbout = Boolean(p.about?.length || p.services?.length);

    return (
        <main className="min-h-screen w-full bg-white pb-24 pt-28 text-black sm:pb-32 sm:pt-36 lg:pt-40">
            {demoOpen && p.demo && <FullscreenDemo src={p.demo} title={p.title} onClose={() => setDemoOpen(false)} />}

            <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
                {/* ── Хлебные крошки ── */}
                <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-[14px] text-neutral-500">
                    <Link href="/" className={`transition-colors hover:text-black ${FOCUS}`}>
                        {tr("Главная")}
                    </Link>
                    <span aria-hidden="true">/</span>
                    <Link href={PROJECTS_BASE} className={`transition-colors hover:text-black ${FOCUS}`}>
                        {tr("Проекты")}
                    </Link>
                    <span aria-hidden="true">/</span>
                    <span className="font-medium text-neutral-900" aria-current="page">
                        {tr(p.title)}
                    </span>
                </nav>

                {/* ── Назад ── */}
                <Link
                    href={PROJECTS_BASE}
                    className={`group inline-flex items-center gap-2 rounded-full text-[15px] font-medium text-neutral-500 transition-colors hover:text-black ${FOCUS}`}
                >
                    <ArrowLeft size={17} className={`transition-transform duration-300 ${EASE} group-hover:-translate-x-1`} aria-hidden="true" />
                    {tr("Все проекты")}
                </Link>

                <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-end">
                    <div className="lg:col-span-8">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-neutral-100 px-3.5 py-1.5 text-[13px] font-semibold text-neutral-700">{tr(p.type)}</span>
                            {p.year && <span className="rounded-full bg-neutral-100 px-3.5 py-1.5 text-[13px] font-semibold text-neutral-700">{p.year}</span>}
                            {p.demo && (
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-950 px-3.5 py-1.5 text-[13px] font-semibold text-white">
                                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: p.accent }} />
                                    Interactive Demo
                                </span>
                            )}
                        </div>
                        <h1 className="mt-5 text-[44px] font-bold leading-[0.98] tracking-[-0.045em] [overflow-wrap:anywhere] sm:text-7xl lg:text-[88px]">
                            {tr(p.title)}
                        </h1>
                        <p className="mt-5 max-w-3xl text-[18px] leading-relaxed tracking-[-0.015em] text-neutral-600 sm:text-[21px]">{tr(p.summary)}</p>
                    </div>

                    <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                        {p.demo && (
                            <button
                                type="button"
                                onClick={() => setDemoOpen(true)}
                                className={`group inline-flex cursor-pointer items-center gap-2 rounded-full bg-neutral-950 px-5 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-neutral-800 ${FOCUS}`}
                            >
                                <Play size={15} fill="currentColor" aria-hidden="true" />
                                {tr("Открыть интерактивное демо")}
                            </button>
                        )}
                        {p.link && (
                            <a
                                href={p.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`group inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-[15px] font-semibold text-neutral-800 ring-1 ring-neutral-200 transition-colors hover:bg-neutral-50 hover:text-black ${FOCUS}`}
                            >
                                {tr("Открыть сайт")}
                                <ArrowUpRight size={17} className={`transition-transform duration-300 ${EASE} group-hover:-translate-y-0.5 group-hover:translate-x-0.5`} aria-hidden="true" />
                            </a>
                        )}
                        <Link
                            href="/contacts"
                            className={`group inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-[15px] font-semibold text-neutral-800 ring-1 ring-neutral-200 transition-colors hover:bg-neutral-50 hover:text-black ${FOCUS}`}
                        >
                            {tr("Хочу такой же")}
                            <ArrowUpRight size={17} className={`transition-transform duration-300 ${EASE} group-hover:-translate-y-0.5 group-hover:translate-x-0.5`} aria-hidden="true" />
                        </Link>
                    </div>
                </div>

                {/* ── Interactive Demo ── */}
                <section id="demo" aria-label="Interactive Demo" className="mt-10 scroll-mt-28 sm:mt-14">
                    <DemoViewer src={p.demo} title={p.title} domain={projectDomain(p)} cover={p.cover} accent={p.accent} />
                </section>

                {/* ── О проекте ── */}
                {hasAbout && (
                    <section className="mt-20 grid gap-8 lg:mt-28 lg:grid-cols-12 lg:gap-12">
                        <h2 className="text-3xl font-bold tracking-[-0.035em] sm:text-4xl lg:col-span-4">{tr("О проекте")}</h2>
                        <div className="space-y-8 lg:col-span-8">
                            {p.about?.map((text, i) => (
                                <p key={i} className="text-[18px] leading-relaxed tracking-[-0.01em] text-neutral-700 sm:text-[20px]">
                                    {tr(text)}
                                </p>
                            ))}
                            {p.services?.length ? (
                                <div className="border-t border-neutral-200 pt-7">
                                    <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-neutral-400">{tr("Что сделали")}</h3>
                                    <ul className="mt-4 flex flex-wrap gap-2">
                                        {p.services.map((s) => (
                                            <li key={s} className="rounded-full bg-neutral-100 px-3.5 py-1.5 text-[14px] font-medium text-neutral-800">
                                                {tr(s)}
                                            </li>
                                        ))}
                                    </ul>
                                    {p.relatedServiceHref && (
                                        <div className="mt-6">
                                            <Link
                                                href={p.relatedServiceHref}
                                                className={`group inline-flex items-center gap-2 text-[15px] font-semibold text-neutral-950 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-950 ${FOCUS}`}
                                            >
                                                <span>
                                                    {tr("Подробнее об услуге")}: {tr(p.relatedServiceLabel)}
                                                </span>
                                                <ArrowUpRight size={16} aria-hidden="true" />
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            ) : null}
                        </div>
                    </section>
                )}

                {/* ── Скриншоты ── */}
                {shots.length > 0 && (
                    <section className="mt-20 lg:mt-28">
                        <h2 className="text-3xl font-bold tracking-[-0.035em] sm:text-4xl">{tr("Скриншоты")}</h2>
                        <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-6">
                            {shots.map((src, i) => (
                                <div
                                    key={src}
                                    className={`relative aspect-[16/10] overflow-hidden rounded-[22px] bg-neutral-100 sm:rounded-[28px] ${
                                        i === 0 && shots.length % 2 === 1 ? "sm:col-span-2 sm:aspect-[21/9]" : ""
                                    }`}
                                >
                                    <Image
                                        src={src}
                                        alt={`${tr(p.title)} — ${tr("скриншот")} ${i + 1}`}
                                        fill
                                        sizes="(max-width: 640px) 100vw, 50vw"
                                        className="object-cover object-top"
                                    />
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* ── Следующий проект ── */}
                {next && next.slug !== p.slug && (
                    <section className="mt-20 lg:mt-28" aria-label={tr("Следующий проект")}>
                        <Link
                            href={`${PROJECTS_BASE}/${next.slug}`}
                            className={`group relative block overflow-hidden rounded-[26px] bg-neutral-950 text-white sm:rounded-[34px] ${FOCUS}`}
                        >
                            <div className="relative aspect-[4/3] sm:aspect-[21/9]">
                                <Image
                                    src={next.cover}
                                    alt=""
                                    fill
                                    sizes="(max-width: 1380px) 100vw, 1300px"
                                    className={`object-cover opacity-60 transition-[transform,opacity] duration-700 ${EASE} group-hover:scale-[1.04] group-hover:opacity-75`}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/30 to-transparent" />
                                <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-5 sm:inset-x-10 sm:bottom-10">
                                    <div className="min-w-0">
                                        <span className="text-[14px] font-medium text-white/60">{tr("Следующий проект")}</span>
                                        <span className="mt-1.5 block text-[34px] font-bold leading-none tracking-[-0.04em] [overflow-wrap:anywhere] sm:text-6xl">
                                            {tr(next.title)}
                                        </span>
                                        <span className="mt-2.5 block text-[15px] text-white/70">{tr(next.type)}</span>
                                    </div>
                                    <span
                                        className={`grid h-14 w-14 shrink-0 place-items-center rounded-full text-neutral-950 transition-transform duration-500 ${EASE} group-hover:scale-110 sm:h-20 sm:w-20`}
                                        style={{ background: next.accent }}
                                    >
                                        <ArrowUpRight size={26} aria-hidden="true" />
                                    </span>
                                </div>
                            </div>
                        </Link>
                    </section>
                )}
            </div>
        </main>
    );
}
