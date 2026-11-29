"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { FullscreenDemo } from "@/components/ui/fullscreen-demo";

const AUTOPLAY_MS = 8000;

export interface CaseItem {
    id: string;
    name: string;
    tagline: string;
    link: string;
    category: string;
    imageUrl: string;
    accent: string;
    embedUrl?: string;
}

// Слайдер берёт проекты с featured: true из общего списка src/data/projects.ts
const DEFAULT_CASES: CaseItem[] = PROJECTS.filter((p) => p.featured).map((p) => ({
    id: p.slug,
    name: p.title,
    tagline: p.summary,
    link: p.link ?? `https://www.asmantech.com/projects/${p.slug}`,
    category: p.type,
    imageUrl: p.cover,
    accent: p.accent,
    embedUrl: p.demo,
}));

const pad = (n: number) => String(n).padStart(2, "0");

export function Projects() {
    const [cases, setCases] = useState<CaseItem[]>(DEFAULT_CASES);
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const [reduced, setReduced] = useState(false);
    const [modalCase, setModalCase] = useState<CaseItem | null>(null);

    const stageRef = useRef<HTMLDivElement>(null);
    const startX = useRef<number | null>(null);

    // ── Синхронизация с архивом проектов из /admin ────────────────
    useEffect(() => {
        const saved = localStorage.getItem("asman_archive_projects");
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    const normalized: CaseItem[] = parsed.map((p) => ({
                        id: p.id,
                        name: p.title || p.name,
                        tagline: p.tagline || "Custom engineered digital product.",
                        link: p.externalLink || p.link || "#",
                        category: p.category || "Проект",
                        imageUrl: p.imageUrl || "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop",
                        accent: p.accent || "#3B82F6",
                        embedUrl: p.embedUrl || `/embed/${p.id}`,
                    }));
                    setCases(normalized);
                }
            } catch (err) {
                console.error("Ошибка загрузки архива проектов:", err);
            }
        }
    }, []);

    const go = useCallback((i: number) => setIndex((i + cases.length) % cases.length), [cases.length]);

    useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        setReduced(mq.matches);
        const onChange = () => setReduced(mq.matches);
        mq.addEventListener("change", onChange);
        return () => mq.removeEventListener("change", onChange);
    }, []);

    useEffect(() => {
        if (paused || reduced || modalCase) return;
        const id = window.setTimeout(() => go(index + 1), AUTOPLAY_MS);
        return () => window.clearTimeout(id);
    }, [index, paused, reduced, modalCase, go]);

    const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (reduced || e.pointerType === "touch") return;
        const el = stageRef.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.style.setProperty("--px", px.toFixed(3));
        el.style.setProperty("--py", py.toFixed(3));
        el.style.setProperty("--mx", ((px - 0.5) * 2).toFixed(3));
        el.style.setProperty("--my", ((py - 0.5) * 2).toFixed(3));
    };

    const current = cases[index] || cases[0];
    const words = (current?.name || "").split(" ");

    return (
        <section
            id="projects"
            aria-label="SELECTED WORK"
            className="relative w-full overflow-hidden bg-[#070B14] py-20 text-white selection:bg-white selection:text-[#070B14] md:py-32"
        >
            <style>{`
                .pj-stage { --px: .5; --py: .5; --mx: 0; --my: 0; }
                @keyframes pj-rise { from { transform: translateY(110%); } to { transform: none; } }
                @keyframes pj-fade { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
                @keyframes pj-bar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
                .pj-ch { display: inline-block; animation: pj-rise .8s cubic-bezier(.2,.8,.2,1) both; }
                .pj-fade { animation: pj-fade .7s .25s cubic-bezier(.2,.8,.2,1) both; }
                .pj-bar { transform-origin: left; animation: pj-bar ${AUTOPLAY_MS}ms linear forwards; }
                @media (prefers-reduced-motion: reduce) { .pj-ch, .pj-fade { animation: none; } .pj-bar { animation: none; transform: scaleX(1); } }

            `}</style>

            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[18%] h-[520px] w-[900px] -translate-x-1/2 rounded-full opacity-[0.14] blur-[140px] transition-colors duration-1000"
                style={{ background: current.accent }}
            />

            <div className="relative mx-auto w-full max-w-[1412px] space-y-8 px-4 sm:px-6 md:space-y-10 md:px-8">
                {/* Header */}
                <div className="flex items-end justify-between gap-6">
                    <h2 className="text-3xl font-medium tracking-[-0.04em] sm:text-4xl md:text-6xl">
                        SELECTED WORK
                    </h2>
                    <div className="flex items-center gap-3">
                        <span className="mr-1 text-sm tabular-nums text-white/45">
                            {pad(index + 1)} / {pad(cases.length)}
                        </span>
                        <button
                            type="button"
                            onClick={() => go(index - 1)}
                            aria-label="Previous case"
                            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition-colors hover:bg-white hover:text-[#070B14] cursor-pointer"
                        >
                            <ArrowLeft className="h-4 w-4" />
                        </button>
                        <button
                            type="button"
                            onClick={() => go(index + 1)}
                            aria-label="Next case"
                            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition-colors hover:bg-white hover:text-[#070B14] cursor-pointer"
                        >
                            <ArrowRight className="h-4 w-4" />
                        </button>
                    </div>
                </div>

                {/* Stage */}
                <div
                    ref={stageRef}
                    tabIndex={0}
                    role="group"
                    aria-label="SELECTED WORK"
                    onKeyDown={(e) => {
                        if (e.key === "ArrowLeft") go(index - 1);
                        if (e.key === "ArrowRight") go(index + 1);
                    }}
                    onPointerMove={onPointerMove}
                    onPointerDown={(e) => (startX.current = e.clientX)}
                    onPointerUp={(e) => {
                        if (startX.current === null) return;
                        const dx = e.clientX - startX.current;
                        startX.current = null;
                        if (Math.abs(dx) > 60) go(index + (dx < 0 ? 1 : -1));
                    }}
                    onMouseEnter={() => setPaused(true)}
                    onMouseLeave={() => setPaused(false)}
                    className="pj-stage relative aspect-[4/5] min-h-[460px] w-full touch-pan-y overflow-hidden rounded-[28px] border border-white/10 bg-[#0B1120] outline-none sm:aspect-[16/10] md:rounded-[40px] lg:aspect-[21/10]"
                    style={{ ["--accent" as string]: current.accent } as React.CSSProperties}
                >
                    <div
                        className="absolute -inset-6 will-change-transform"
                        style={{
                            transform: reduced
                                ? undefined
                                : "translate3d(calc(var(--mx) * -14px), calc(var(--my) * -14px), 0)",
                            transition: "transform .25s ease-out",
                        }}
                    >
                        {cases.map((c, i) => (
                            <Image
                                key={c.id}
                                src={c.imageUrl}
                                alt={i === index ? c.name : ""}
                                aria-hidden={i !== index}
                                fill
                                sizes="100vw"
                                priority={i === 0}
                                unoptimized
                                draggable={false}
                                className={`object-cover transition-[opacity,transform] duration-[1100ms] ease-out ${
                                    i === index ? "scale-100 opacity-100" : "scale-110 opacity-0"
                                }`}
                            />
                        ))}
                    </div>

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/35 to-[#070B14]/30" />

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-40 mix-blend-screen transition-opacity duration-500"
                        style={{
                            background:
                                "radial-gradient(520px circle at calc(var(--px) * 100%) calc(var(--py) * 100%), color-mix(in srgb, var(--accent) 40%, transparent), transparent 65%)",
                        }}
                    />

                    <div className="absolute inset-x-7 bottom-7 z-10 flex items-end justify-between gap-6 sm:inset-x-10 sm:bottom-10">
                        <div key={current.id} className="min-w-0">
                            <h3
                                aria-label={current.name}
                                className="text-[clamp(2.25rem,7.65vw,6.75rem)] font-medium leading-[0.95] tracking-[-0.05em]"
                            >
                                {words.map((w, wi) => (
                                    <span key={wi} aria-hidden="true" className="mr-[0.22em] inline-block overflow-hidden align-bottom pb-[0.08em]">
                                        {Array.from(w).map((ch, ci) => (
                                            <span
                                                key={ci}
                                                className="pj-ch"
                                                style={{ animationDelay: `${(wi * 5 + ci) * 28}ms` }}
                                            >
                                                {ch}
                                            </span>
                                        ))}
                                    </span>
                                ))}
                            </h3>
                            <p className="pj-fade mt-3 text-sm text-white/70 sm:text-base">{current.category}</p>
                        </div>

                        <button
                            type="button"
                            onClick={() => setModalCase(current)}
                            aria-label={`Open interactive preview of ${current.name}`}
                            className="group flex h-20 w-20 shrink-0 flex-col items-center justify-center gap-0.5 rounded-full text-sm font-medium text-[#070B14] transition-transform duration-300 hover:scale-105 active:scale-95 md:h-28 md:w-28 md:text-base cursor-pointer shadow-2xl"
                            style={{ background: "var(--accent)" }}
                        >
                            Open
                            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 md:h-6 md:w-6" />
                        </button>
                    </div>
                </div>


                <div role="tablist" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {cases.map((c, i) => {
                        const active = i === index;
                        return (
                            <button
                                key={c.id}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                onClick={() => go(i)}
                                className={`relative flex items-center gap-3 overflow-hidden rounded-2xl border p-2.5 text-left transition-colors sm:gap-4 sm:p-3 cursor-pointer ${
                                    active
                                        ? "border-white/25 bg-white/[0.07]"
                                        : "border-white/10 hover:border-white/20 hover:bg-white/[0.03]"
                                }`}
                            >
                                <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl sm:h-14 sm:w-14">
                                    <Image
                                        src={c.imageUrl}
                                        alt=""
                                        fill
                                        sizes="56px"
                                        unoptimized
                                        draggable={false}
                                        className={`object-cover transition-opacity duration-500 ${active ? "opacity-100" : "opacity-50"}`}
                                    />
                                </span>
                                <span className="min-w-0">
                                    <span className={`block truncate text-sm font-medium sm:text-base ${active ? "text-white" : "text-white/60"}`}>
                                        {c.name}
                                    </span>
                                    <span className="hidden truncate text-xs text-white/40 sm:block">{c.category}</span>
                                </span>
                                {active && !paused && !reduced && (
                                    <span
                                        key={`bar-${index}`}
                                        className="pj-bar absolute inset-x-0 bottom-0 h-[2px]"
                                        style={{ background: c.accent }}
                                    />
                                )}
                                {active && (paused || reduced) && (
                                    <span className="absolute inset-x-0 bottom-0 h-[2px]" style={{ background: c.accent }} />
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* ── Проект на всё окно: чистый живой сайт ── */}
            {modalCase && (
                <FullscreenDemo
                    src={modalCase.embedUrl || `/embed/${modalCase.id}`}
                    title={modalCase.name}
                    onClose={() => setModalCase(null)}
                />
            )}
        </section>
    );
}

export { Projects as ProjectsSection };
export default Projects;