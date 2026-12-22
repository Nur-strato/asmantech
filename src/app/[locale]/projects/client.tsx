"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight } from "lucide-react";
import { useTr } from "@/i18n/tr";
import { PROJECTS, PROJECTS_BASE, type Project } from "@/data/projects";
import { demoNav } from "@/components/ui/fullscreen-demo";

// Проекты — src/data/projects.ts (там же инструкция, как добавить проект с Interactive Demo)

// Все карточки одного размера — под обложки 2000×1700
const CARD_RATIO = "20 / 17";

export default function ProjectsPage() {
    const tr = useTr();
    const cursorRef = useRef<HTMLDivElement>(null);
    const badgeRef = useRef<HTMLDivElement>(null);

    const activeRef = useRef(false);
    const rafRef = useRef<number | null>(null);
    const posRef = useRef({ mouseX: -100, mouseY: -100, currentX: -100, currentY: -100 });

    // 120 FPS Lerp Loop запускается только на desktop с мышью и только при наведении на карточку (0% нагрузки в простое и на мобильных)
    useEffect(() => {
        if (typeof window === "undefined") return;
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

        const handleMouseMove = (e: MouseEvent) => {
            posRef.current.mouseX = e.clientX;
            posRef.current.mouseY = e.clientY;
        };

        window.addEventListener("mousemove", handleMouseMove, { passive: true });
        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            activeRef.current = false;
            if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
        };
    }, []);

    const startCursorLoop = () => {
        if (typeof window === "undefined" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        if (activeRef.current) return;
        activeRef.current = true;
        const tick = () => {
            if (!activeRef.current || !cursorRef.current) {
                rafRef.current = null;
                return;
            }
            const p = posRef.current;
            p.currentX += (p.mouseX - p.currentX) * 0.22;
            p.currentY += (p.mouseY - p.currentY) * 0.22;
            cursorRef.current.style.transform = `translate3d(${p.currentX}px, ${p.currentY}px, 0)`;
            rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);
    };

    const onCardEnter = () => {
        startCursorLoop();
        if (badgeRef.current) {
            badgeRef.current.style.opacity = "1";
            badgeRef.current.style.transform = "scale(1)";
        }
    };

    const onCardLeave = () => {
        activeRef.current = false;
        if (rafRef.current !== null) {
            cancelAnimationFrame(rafRef.current);
            rafRef.current = null;
        }
        if (badgeRef.current) {
            badgeRef.current.style.opacity = "0";
            badgeRef.current.style.transform = "scale(0.3)";
        }
    };

    // Чётные — в левую колонку, нечётные — в правую. На телефоне колонок нет (contents),
    // и карточки встают по order — в том же порядке, что в PROJECTS
    const cards = PROJECTS.map((project, order) => ({ project, order }));
    const leftColumn = cards.filter(({ order }) => order % 2 === 0);
    const rightColumn = cards.filter(({ order }) => order % 2 === 1);

    return (
        <main className="w-full min-h-screen bg-white text-black pt-28 sm:pt-36 lg:pt-44 pb-36">
            {/* Глобальный аппаратный курсор */}
            <div
                ref={cursorRef}
                className="pointer-events-none fixed top-0 left-0 z-50 hidden md:block will-change-transform"
                style={{ transform: "translate3d(-100px, -100px, 0)" }}
            >
                {/*
                    Эффект оптической линзы-тепловизора (Thermal Optical Scope):
                    - Круг абсолютно прозрачный, без размытия (пиксели не мылятся)
                    - contrast(240%) + saturate(300%): глубокий гиперконтраст исходных текстур под кругом
                    - hue-rotate(180deg): переворачивает цветовой спектр (тёплые тона переходят в ультрафиолет/кобальт, холодные — в оранжевый/терракотовый)
                    - Двойной контур (белый 1.8px + черный ринг 1px): курсор отчётливо очерчен на любом фоне
                */}
                <div
                    ref={badgeRef}
                    className="flex items-center justify-center w-16 h-16 -translate-x-1/2 -translate-y-1/2 rounded-full
                               bg-transparent border-[1.8px] border-white/95 ring-1 ring-black/40
                               shadow-[0_8px_32px_rgba(0,0,0,0.35)]
                               transition-all duration-200 ease-out opacity-0 scale-50"
                    style={{
                        backdropFilter: "contrast(240%) saturate(300%) hue-rotate(180deg)",
                        WebkitBackdropFilter: "contrast(240%) saturate(300%) hue-rotate(180deg)",
                    }}
                >
                    <ArrowUpRight
                        size={24}
                        strokeWidth={2.5}
                        className="text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
                    />
                </div>
            </div>

            <div className="w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
                {/* Заголовок и подзаголовок */}
                <div className="text-center max-w-4xl mx-auto space-y-4 sm:space-y-5">
                    <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[96px] font-bold tracking-[-0.045em] leading-[0.98] text-black">
                        {tr("Portfolio & case studies")}
                    </h1>
                    <p className="text-black text-[22px] sm:text-[25px] lg:text-[26.5px] tracking-[-0.015em] font-normal max-w-3xl mx-auto leading-relaxed">
                        {tr("We help bring ideas to life and create digital products that work.")}
                    </p>
                </div>

                {/* Таб All Projects */}
                <div className="flex justify-center items-center pt-12 sm:pt-16 pb-16 sm:pb-24">
                    <span className="relative pb-3 text-[22px] sm:text-[23.5px] font-normal tracking-[-0.015em] text-black">
                        {tr("All Projects")}
                        <span className="absolute left-0 bottom-0 w-full h-[2px] bg-black" />
                    </span>
                </div>

                {/* Асимметричная сетка */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16 md:gap-12 lg:gap-14 items-start">
                    <div className="contents md:block md:space-y-16">
                        {leftColumn.map(({ project, order }) => (
                            <ProjectCard
                                key={project.slug}
                                project={project}
                                order={order}
                                onEnter={onCardEnter}
                                onLeave={onCardLeave}
                            />
                        ))}
                    </div>

                    <div className="contents md:block md:space-y-16 md:pt-24 lg:pt-36">
                        {rightColumn.map(({ project, order }) => (
                            <ProjectCard
                                key={project.slug}
                                project={project}
                                order={order}
                                onEnter={onCardEnter}
                                onLeave={onCardLeave}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}

function ProjectCard({
                         project,
                         order,
                         onEnter,
                         onLeave,
                     }: {
    project: Project;
    order: number;
    onEnter: () => void;
    onLeave: () => void;
}) {
    const tr = useTr();
    return (
        <article className="group block" style={{ order }}>
            <Link
                href={`${PROJECTS_BASE}/${project.slug}`}
                className="block"
                onClick={() => {
                    demoNav.fromList = true;
                }}
                onMouseEnter={onEnter}
                onMouseLeave={onLeave}
            >
                <div className="relative overflow-hidden rounded-[26px] sm:rounded-[34px] bg-neutral-100 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:cursor-none group-hover:scale-[0.985]">
                    <div className="w-full relative overflow-hidden bg-neutral-100" style={{ aspectRatio: CARD_RATIO }}>
                        <Image
                            src={project.cover}
                            alt={`${tr(project.title)} — ${tr(project.type)}`}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="scale-[1.05] object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.1]"
                        />

                        {/* Мобильная кнопка для тачскринов */}
                        <div
                            className="md:hidden absolute top-4 right-4 w-10 h-10 rounded-full border border-white/90 ring-1 ring-black/30 text-white flex items-center justify-center shadow-md"
                            style={{
                                backdropFilter: "contrast(240%) saturate(300%) hue-rotate(180deg)",
                                WebkitBackdropFilter: "contrast(240%) saturate(300%) hue-rotate(180deg)",
                            }}
                        >
                            <ArrowUpRight size={18} strokeWidth={2.4} className="drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]" aria-hidden="true" />
                        </div>
                    </div>
                </div>

                {/* Описание под карточкой внутри ссылки — полноценный анкор для SEO и UX */}
                <div className="pt-4 sm:pt-5 px-0.5">
                    <h2 className="text-[17px] sm:text-[18.5px] md:text-[20px] leading-[1.38] tracking-[-0.018em] text-neutral-900">
                        <span className="font-bold text-black">{tr(project.title)}</span>
                        <span className="font-normal text-neutral-900"> – {tr(project.summary)}</span>
                    </h2>
                </div>
            </Link>
        </article>
    );
}