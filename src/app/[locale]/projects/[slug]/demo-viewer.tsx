"use client";

/* ============================================================
   ДЕМО ПРОЕКТА — живой сайт во фрейме, в простой светлой рамке
   · Компьютер / планшет / телефон (на больших экранах)
   · Обновить и открыть в новой вкладке
   · Пока демо грузится — обложка проекта
   Что открывать — поле demo в src/data/projects.ts
   ============================================================ */

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";
import { ExternalLink, Play, RotateCw } from "lucide-react";
import { useTr } from "@/i18n/tr";
import { normalizeLocale } from "@/lib/seo";

const LAUNCH_LABEL = {
    ru: "Запустить живое демо",
    en: "Launch live demo",
    kg: "Жандуу демону иштетүү",
} as const;

type Device = "desktop" | "tablet" | "mobile";

const DEVICES: { id: Device; label: string; width?: number }[] = [
    { id: "desktop", label: "Компьютер" },
    { id: "tablet", label: "Планшет", width: 834 },
    { id: "mobile", label: "Телефон", width: 390 },
];

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/40";
const TOOL = `grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-md text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 ${FOCUS}`;

type Props = {
    /** Адрес демо; без него — только обложка */
    src?: string;
    title: string;
    domain: string;
    cover: string;
};

export function DemoViewer({ src, title, domain, cover }: Props) {
    const tr = useTr();
    const locale = normalizeLocale(useLocale());
    const [device, setDevice] = useState<Device>("desktop");
    const [started, setStarted] = useState(false);
    const [loaded, setLoaded] = useState(false);
    const [run, setRun] = useState(0);

    // Если сайт так и не сообщил о загрузке — всё равно убираем заставку
    useEffect(() => {
        if (!started || loaded) return;
        const id = window.setTimeout(() => setLoaded(true), 8000);
        return () => window.clearTimeout(id);
    }, [started, loaded, run]);

    const startDemo = () => {
        if (!src) return;
        setStarted(true);
    };

    const reload = () => {
        setStarted(true);
        setLoaded(false);
        setRun((n) => n + 1);
    };

    const width = DEVICES.find((d) => d.id === device)?.width;

    return (
        <div data-lenis-prevent="true" className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100">
            {/* Строка адреса и инструменты */}
            <div className="flex h-12 items-center gap-3 border-b border-neutral-200 bg-white px-3 sm:px-4">
                <span className="min-w-0 flex-1 truncate font-mono text-[12.5px] text-neutral-500">{domain}</span>

                {src && (
                    <>
                        <div role="group" aria-label={tr("Размер экрана")} className="hidden items-center gap-1 lg:flex">
                            {DEVICES.map(({ id, label }) => (
                                <button
                                    key={id}
                                    type="button"
                                    aria-pressed={device === id}
                                    onClick={() => setDevice(id)}
                                    className={`cursor-pointer rounded-md px-2.5 py-1 text-[13px] transition-colors ${FOCUS} ${
                                        device === id ? "bg-neutral-100 font-medium text-neutral-950" : "text-neutral-500 hover:text-neutral-900"
                                    }`}
                                >
                                    {tr(label)}
                                </button>
                            ))}
                        </div>
                        <span aria-hidden="true" className="hidden h-5 w-px bg-neutral-200 lg:block" />
                        <div className="flex shrink-0 items-center">
                            <button type="button" onClick={reload} aria-label={tr("Обновить демо")} title={tr("Обновить")} className={TOOL}>
                                <RotateCw size={15} aria-hidden="true" />
                            </button>
                            <a href={src} target="_blank" rel="noopener noreferrer" aria-label={tr("Открыть демо в новой вкладке")} title={tr("В новой вкладке")} className={TOOL}>
                                <ExternalLink size={15} aria-hidden="true" />
                            </a>
                        </div>
                    </>
                )}
            </div>

            {/* Сам сайт */}
            <div className="relative flex h-[72svh] min-h-[480px] max-h-[860px] justify-center">
                <div
                    className={`relative h-full max-w-full bg-white transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${width ? "border-x border-neutral-200" : ""}`}
                    style={{ width: width ? `${width}px` : "100%" }}
                >
                    {/* Обложка: до запуска демо (чтобы не грузить 3–5 МБ фрейма на старте) или вместо демо, если его ещё нет */}
                    <div
                        aria-hidden={Boolean(src && started && loaded)}
                        className={`absolute inset-0 transition-opacity duration-500 ${src && started && loaded ? "pointer-events-none opacity-0" : "opacity-100"}`}
                    >
                        <Image src={cover} alt={title} fill priority sizes="(max-width: 1200px) 100vw, 1200px" className="object-cover" />
                        {src && !started && (
                            <div className="absolute inset-0 flex items-center justify-center bg-neutral-950/20 p-5 transition-colors hover:bg-neutral-950/30">
                                <button
                                    type="button"
                                    onClick={startDemo}
                                    className={`inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-neutral-950 px-6 py-3.5 text-[15px] font-semibold text-white shadow-xl ring-1 ring-white/15 transition-transform duration-300 hover:scale-[1.03] hover:bg-neutral-900 active:scale-[0.98] ${FOCUS}`}
                                >
                                    <Play size={16} fill="currentColor" aria-hidden="true" />
                                    {LAUNCH_LABEL[locale]}
                                </button>
                            </div>
                        )}
                        {src && started && !loaded && (
                            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center p-5">
                                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] text-neutral-700 shadow-sm ring-1 ring-neutral-200">
                                    <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-neutral-200 border-t-neutral-700 motion-reduce:animate-none" />
                                    {tr("Загружаем демо…")}
                                </span>
                            </div>
                        )}
                    </div>

                    {src && started && (
                        <iframe
                            key={run}
                            src={src}
                            title={`${title} — ${tr("демо")}`}
                            loading="lazy"
                            onLoad={() => setLoaded(true)}
                            allow="fullscreen; clipboard-write; autoplay; encrypted-media; picture-in-picture"
                            allowFullScreen
                            className={`absolute inset-0 h-full w-full border-0 bg-white transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
                        />
                    )}
                </div>
            </div>
        </div>
    );
}
