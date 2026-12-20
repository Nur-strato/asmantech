"use client";

/* ============================================================
   СТРАНИЦА КЕЙСА — спокойно и по делу, как в портфолио студии:
   крошки → название, одна фраза, факты (год, стек, услуга, сайт) →
   живое демо в простой рамке → Задача / Что сделали / Итог → следующий проект
   Данные — src/data/projects.ts
   ============================================================ */

import React, { useState } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";
import { ArrowRight, ArrowUpRight, Maximize2 } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useTr } from "@/i18n/tr";
import { SEO_ROUTES, normalizeLocale } from "@/lib/seo";
import { PROJECTS_BASE, findProject, nextProject, projectDomain } from "@/data/projects";
import { FullscreenDemo } from "@/components/ui/fullscreen-demo";
import { DemoViewer } from "./demo-viewer";

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/40 focus-visible:ring-offset-2";
const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";
const ABOUT_LABELS = ["Задача", "Что сделали", "Итог"];

export function ProjectView({ slug }: { slug: string }) {
    const tr = useTr();
    const locale = normalizeLocale(useLocale());
    const [demoOpen, setDemoOpen] = useState(false);
    const p = findProject(slug);
    if (!p) return null;
    const next = nextProject(slug);
    const shots = p.shots ?? [];

    const facts: { label: string; value: React.ReactNode }[] = [
        { label: "Год", value: p.year },
        { label: "Стек", value: p.services.map((s) => tr(s)).join(", ") },
        {
            label: "Услуга",
            value: (
                <Link href={p.relatedServiceHref} className={`underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-900 ${FOCUS}`}>
                    {tr(p.relatedServiceLabel)}
                </Link>
            ),
        },
    ];
    if (p.link) {
        facts.push({
            label: "Сайт",
            value: (
                <a href={p.link} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-900 ${FOCUS}`}>
                    {projectDomain(p)}
                    <ArrowUpRight size={14} aria-hidden="true" />
                </a>
            ),
        });
    }

    return (
        <main className="min-h-screen w-full bg-white pb-24 pt-28 text-neutral-950 sm:pb-32 sm:pt-36">
            {demoOpen && p.demo && <FullscreenDemo src={p.demo} title={p.title} onClose={() => setDemoOpen(false)} />}

            <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
                {/* Крошки (1-в-1 совпадают с BreadcrumbList JSON-LD) */}
                <nav aria-label="Breadcrumb">
                    <ol className="flex flex-wrap items-center gap-2 text-[14px] text-neutral-500">
                        <li className="inline-flex items-center gap-2">
                            <Link href="/" className={`transition-colors hover:text-neutral-950 ${FOCUS}`}>
                                {SEO_ROUTES.home.locales[locale].crumb}
                            </Link>
                        </li>
                        <li className="inline-flex items-center gap-2">
                            <span aria-hidden="true">/</span>
                            <Link href={PROJECTS_BASE} className={`transition-colors hover:text-neutral-950 ${FOCUS}`}>
                                {SEO_ROUTES.projects.locales[locale].crumb}
                            </Link>
                        </li>
                        <li className="inline-flex items-center gap-2">
                            <span aria-hidden="true">/</span>
                            <span className="text-neutral-900" aria-current="page">
                                {tr(p.title)}
                            </span>
                        </li>
                    </ol>
                </nav>

                {/* Название и одна фраза */}
                <header className="mt-8 sm:mt-10">
                    <h1 className="text-[40px] font-semibold leading-[1.02] tracking-[-0.04em] [overflow-wrap:anywhere] sm:text-[56px] lg:text-[64px]">{tr(p.title)}</h1>
                    <p className="mt-4 max-w-2xl text-[18px] leading-relaxed text-neutral-600 sm:text-[20px]">{tr(p.summary)}</p>
                </header>

                {/* Факты */}
                <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-neutral-200 pt-6 sm:mt-12 md:grid-cols-4">
                    {facts.map((f) => (
                        <div key={f.label} className="min-w-0">
                            <dt className="text-[13px] text-neutral-500">{tr(f.label)}</dt>
                            <dd className="mt-1 text-[15px] leading-snug text-neutral-900 [overflow-wrap:anywhere]">{f.value}</dd>
                        </div>
                    ))}
                </dl>

                {/* Демо */}
                <section id="demo" aria-label={tr("Демо проекта")} className="mt-12 scroll-mt-28 sm:mt-16">
                    <div className="mb-4 flex items-end justify-between gap-4">
                        <h2 className="text-[15px] font-medium text-neutral-900">{tr(p.demo ? "Живое демо — можно листать и нажимать" : "Демо скоро появится")}</h2>
                        {p.demo && (
                            <button
                                type="button"
                                onClick={() => setDemoOpen(true)}
                                className={`inline-flex shrink-0 cursor-pointer items-center gap-2 text-[14px] font-medium text-neutral-600 transition-colors hover:text-neutral-950 ${FOCUS}`}
                            >
                                <Maximize2 size={14} aria-hidden="true" />
                                {tr("На весь экран")}
                            </button>
                        )}
                    </div>
                    <DemoViewer src={p.demo} title={p.title} domain={projectDomain(p)} cover={p.cover} />
                </section>

                {/* Задача / Что сделали / Итог */}
                {p.about.length > 0 && (
                    <section aria-label={tr("О проекте")} className="mt-16 grid gap-10 border-t border-neutral-200 pt-10 sm:mt-24 md:grid-cols-3 md:gap-8">
                        {p.about.map((text, i) => (
                            <div key={i}>
                                <h2 className="text-[13px] text-neutral-500">{tr(ABOUT_LABELS[i] ?? "")}</h2>
                                <p className="mt-2 text-[17px] leading-relaxed text-neutral-800">{tr(text)}</p>
                            </div>
                        ))}
                    </section>
                )}

                {/* Скриншоты */}
                {shots.length > 0 && (
                    <section className="mt-16 sm:mt-24">
                        <h2 className="text-[13px] text-neutral-500">{tr("Скриншоты")}</h2>
                        <div className="mt-4 grid gap-4 sm:grid-cols-2 sm:gap-6">
                            {shots.map((src, i) => (
                                <div key={src} className="relative aspect-[16/10] overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100">
                                    <Image src={src} alt={`${tr(p.title)} — ${tr("скриншот")} ${i + 1}`} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover object-top" />
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Призыв — без давления */}
                <div className="mt-16 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-neutral-50 px-6 py-6 sm:mt-24 sm:px-8">
                    <p className="text-[17px] text-neutral-800">{tr("Нужен похожий проект? Расскажите о задаче — ответим в течение дня.")}</p>
                    <Link
                        href="/contacts"
                        className={`group inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-3 text-[15px] font-medium text-white transition-colors hover:bg-neutral-800 ${FOCUS}`}
                    >
                        {tr("Обсудить проект")}
                        <ArrowRight size={16} className={`transition-transform duration-300 ${EASE} group-hover:translate-x-0.5`} aria-hidden="true" />
                    </Link>
                </div>

                {/* Следующий проект */}
                {next && next.slug !== p.slug && (
                    <Link
                        href={`${PROJECTS_BASE}/${next.slug}`}
                        aria-label={`${tr("Следующий проект")}: ${tr(next.title)}`}
                        className={`group mt-16 flex items-center gap-5 border-t border-neutral-200 pt-8 sm:mt-24 sm:gap-8 ${FOCUS}`}
                    >
                        <div className="min-w-0 flex-1">
                            <span className="text-[13px] text-neutral-500">{tr("Следующий проект")}</span>
                            <span className="mt-1 block text-[28px] font-semibold leading-tight tracking-[-0.03em] [overflow-wrap:anywhere] sm:text-[40px]">{tr(next.title)}</span>
                            <span className="mt-1 block text-[15px] text-neutral-500">{tr(next.type)}</span>
                        </div>
                        <div className="relative hidden aspect-[16/10] w-[240px] shrink-0 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 sm:block">
                            <Image src={next.cover} alt="" fill sizes="240px" className={`object-cover transition-transform duration-700 ${EASE} group-hover:scale-[1.04]`} />
                        </div>
                        <ArrowRight size={22} className={`shrink-0 text-neutral-400 transition-[transform,color] duration-300 ${EASE} group-hover:translate-x-1 group-hover:text-neutral-950`} aria-hidden="true" />
                    </Link>
                )}
            </div>
        </main>
    );
}
