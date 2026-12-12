"use client";

/* ============================================================
   МОКАПЫ ДЛЯ РАЗДЕЛА 3D INTERACTIVE
   Первый экран страницы «Разработка 3D-сайтов» и блок «Почему 3D».
   Мокапы «оживают», когда active = true (элемент в зоне видимости).
   ============================================================ */

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Check, Download, FileImage, Film, Hand, Box, RotateCw } from "lucide-react";
import { useTr } from "@/i18n/tr";
import { EASE, prefersReducedMotion } from "../seo-opt/shared";
import { useDeferredMount } from "./three-scenes-lazy";

// Ленивая загрузка Three.js для RobotLampCanvas (не раздувает First Load JS на всех 3D-страницах)
const RobotLampCanvas = dynamic(() => import("./robot-lamp").then((m) => m.RobotLampCanvas), { ssr: false });

export type VisualProps = { active: boolean };

/** Появление элемента мокапа с задержкой */
const appear = (active: boolean, delay: number, from = "translate-y-2") => ({
    className: `transition-all duration-500 ${EASE} motion-reduce:transition-none ${active ? "translate-x-0 translate-y-0 opacity-100" : `${from} opacity-0`}`,
    style: { transitionDelay: active ? `${delay}ms` : "0ms" } as React.CSSProperties,
});

// ============================================================
// 3D-КУБ НА CSS (грани с разной заливкой — объём без WebGL)
// ============================================================
const FACES = [
    { t: (s: number) => `rotateY(0deg) translateZ(${s / 2}px)`, c: "bg-violet-400" },
    { t: (s: number) => `rotateY(180deg) translateZ(${s / 2}px)`, c: "bg-violet-500" },
    { t: (s: number) => `rotateY(90deg) translateZ(${s / 2}px)`, c: "bg-violet-600" },
    { t: (s: number) => `rotateY(-90deg) translateZ(${s / 2}px)`, c: "bg-fuchsia-500" },
    { t: (s: number) => `rotateX(90deg) translateZ(${s / 2}px)`, c: "bg-violet-300" },
    { t: (s: number) => `rotateX(-90deg) translateZ(${s / 2}px)`, c: "bg-violet-700" },
];

function Cube({ size, rotate }: { size: number; rotate?: { x: number; y: number } }) {
    return (
        <div style={{ width: size, height: size, perspective: size * 4 }}>
            <div
                className="relative h-full w-full [transform-style:preserve-3d]"
                style={{ transform: rotate ? `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)` : "rotateX(-22deg) rotateY(35deg)" }}
            >
                {FACES.map((f, i) => (
                    <span
                        key={i}
                        className={`absolute inset-0 rounded-[14%] ring-1 ring-white/25 ${f.c}`}
                        style={{
                            transform: f.t(size),
                            backgroundImage: "linear-gradient(135deg, rgba(255,255,255,0.35), rgba(255,255,255,0) 55%)",
                        }}
                    />
                ))}
            </div>
        </div>
    );
}

// ============================================================
// ПЕРВЫЙ ЭКРАН СТРАНИЦ УСЛУГ
// ============================================================

/** Разработка 3D-сайтов: живая 3D-сцена на Three.js — её можно вращать */
export function SiteHeroVisual() {
    const tr = useTr();
    // Первый экран: Three.js стартует после загрузки страницы, когда браузер свободен — текст и LCP не ждут WebGL
    const ready = useDeferredMount(true);
    return (
        <div className="relative">
            <div className="h-[340px] w-full sm:h-[400px]">
                {ready && <RobotLampCanvas />}
            </div>
            <span className="pointer-events-none absolute bottom-0 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-white/10 px-3 py-1.5 text-[12px] font-semibold text-neutral-200 ring-1 ring-white/15 backdrop-blur">
                <Hand size={13} aria-hidden="true" />
                {tr("Это живая 3D-сцена — подвигайте мышью")}
            </span>
        </div>
    );
}

// ============================================================
// «ПОЧЕМУ 3D»: блоки на странице раздела
// ============================================================

/** Куб, который можно вращать мышью или пальцем */
export function DragCube({ active }: VisualProps) {
    const tr = useTr();
    const [rot, setRot] = useState({ x: -22, y: 35 });
    const drag = useRef<{ x: number; y: number } | null>(null);
    const [touched, setTouched] = useState(false);

    // Медленное вращение, пока куб никто не трогает
    useEffect(() => {
        if (!active || prefersReducedMotion()) return;
        let raf = 0;
        let last = performance.now();
        const tick = (t: number) => {
            if (!drag.current) setRot((r) => ({ ...r, y: r.y + (t - last) * 0.025 }));
            last = t;
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [active]);

    return (
        <div className="flex flex-col items-center gap-8">
            <div
                className="cursor-grab touch-pan-y select-none p-6 active:cursor-grabbing"
                onPointerDown={(e) => {
                    drag.current = { x: e.clientX, y: e.clientY };
                    setTouched(true);
                    e.currentTarget.setPointerCapture(e.pointerId);
                }}
                onPointerMove={(e) => {
                    if (!drag.current) return;
                    const dx = e.clientX - drag.current.x;
                    const dy = e.clientY - drag.current.y;
                    drag.current = { x: e.clientX, y: e.clientY };
                    setRot((r) => ({ x: Math.max(-70, Math.min(70, r.x - dy * 0.5)), y: r.y + dx * 0.5 }));
                }}
                onPointerUp={() => (drag.current = null)}
                onPointerCancel={() => (drag.current = null)}
            >
                <Cube size={130} rotate={rot} />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1.5 text-[12px] font-semibold text-neutral-300 ring-1 ring-white/10">
                <Hand size={13} aria-hidden="true" />
                {touched ? tr("Так клиент рассматривает ваш товар") : tr("Потяните, чтобы повернуть")}
            </span>
        </div>
    );
}

/** Модель → рендер: каркас слева, готовое изображение справа */
export function ModelToRenderVisual({ active }: VisualProps) {
    const tr = useTr();
    const right = appear(active, 500, "translate-x-2");
    return (
        <div className="flex items-center gap-3 sm:gap-4">
            <div className="grid h-[150px] w-[120px] place-items-center rounded-[16px] bg-white ring-1 ring-neutral-200 sm:w-[130px]">
                <svg viewBox="0 0 100 100" className="h-20 w-20 text-neutral-400" aria-hidden="true">
                    <g fill="none" stroke="currentColor" strokeWidth="1">
                        <circle cx="50" cy="50" r="36" />
                        <ellipse cx="50" cy="50" rx="36" ry="12" />
                        <ellipse cx="50" cy="50" rx="36" ry="26" />
                        <ellipse cx="50" cy="50" rx="12" ry="36" />
                        <ellipse cx="50" cy="50" rx="26" ry="36" />
                        <line x1="14" y1="50" x2="86" y2="50" />
                        <line x1="50" y1="14" x2="50" y2="86" />
                    </g>
                </svg>
                <span className="-mt-4 font-mono text-[9px] font-semibold uppercase tracking-widest text-neutral-400">{tr("Модель")}</span>
            </div>
            <span className="text-[18px] text-neutral-300" aria-hidden="true">
                →
            </span>
            <div className={`grid h-[150px] w-[120px] place-items-center rounded-[16px] bg-gradient-to-b from-neutral-50 to-neutral-200 ring-1 ring-neutral-200 sm:w-[130px] ${right.className}`} style={right.style}>
                <span className="relative h-20 w-20 rounded-full bg-[radial-gradient(circle_at_32%_28%,#ffffff_0%,#c4b5fd_22%,#7c3aed_62%,#3b0764_100%)] shadow-[0_18px_28px_-12px_rgba(76,29,149,0.6)]" />
                <span className="-mt-4 font-mono text-[9px] font-semibold uppercase tracking-widest text-violet-600">{tr("Рендер")}</span>
            </div>
        </div>
    );
}

/** Готовые форматы файлов */
const FORMATS = [
    { icon: FileImage, label: "PNG / JPG", note: "до 8K" },
    { icon: Box, label: "GLB", note: "для сайта" },
    { icon: Film, label: "MP4", note: "видеооблёт" },
    { icon: RotateCw, label: "360°", note: "вращение" },
];

export function FormatsVisual({ active }: VisualProps) {
    const tr = useTr();
    return (
        <div className="w-[270px] rounded-[18px] bg-white p-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)] ring-1 ring-neutral-200 sm:w-[300px]">
            <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[12px] font-bold tracking-tight">
                    <Download size={13} className="text-[#058447]" aria-hidden="true" />
                    {tr("Файлы проекта")}
                </span>
                <span className="rounded bg-neutral-950 px-1.5 py-0.5 font-mono text-[8.5px] font-bold text-white">ZIP</span>
            </div>
            <ul className="mt-3 grid grid-cols-2 gap-2">
                {FORMATS.map(({ icon: Icon, label, note }, i) => {
                    const a = appear(active, 200 + i * 150);
                    return (
                        <li key={label} className={a.className} style={a.style}>
                            <div className="flex items-center gap-2 rounded-lg bg-neutral-50 px-2.5 py-2 ring-1 ring-neutral-100">
                                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white text-violet-600 ring-1 ring-neutral-200">
                                    <Icon size={13} aria-hidden="true" />
                                </span>
                                <span className="min-w-0">
                                    <span className="block text-[11px] font-bold leading-tight">{label}</span>
                                    <span className="block truncate text-[9.5px] text-neutral-500">{tr(note)}</span>
                                </span>
                            </div>
                        </li>
                    );
                })}
            </ul>
            {(() => {
                const a = appear(active, 900);
                return (
                    <div className={`mt-3 flex items-center gap-2 rounded-lg bg-emerald-50 px-2.5 py-2 ring-1 ring-emerald-100 ${a.className}`} style={a.style}>
                        <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-500 text-white">
                            <Check size={11} strokeWidth={3.5} aria-hidden="true" />
                        </span>
                        <span className="text-[11px] font-semibold text-emerald-800">{tr("Готово к публикации")}</span>
                    </div>
                );
            })()}
        </div>
    );
}
