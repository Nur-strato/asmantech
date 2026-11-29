"use client";

/* ============================================================
   INTERACTIVE DEMO — живой сайт проекта во фрейме, не уходя с нашего сайта
   · Компьютер / планшет / телефон (на больших экранах)
   · Обновить, открыть в новой вкладке, на весь экран (Esc — выйти)
   · Пока демо грузится — обложка проекта и индикатор
   Что открывать — поле demo в src/data/projects.ts
   ============================================================ */

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ExternalLink, Lock, Maximize2, Minimize2, Monitor, RotateCw, Smartphone, Tablet } from "lucide-react";
import { useTr } from "@/i18n/tr";

type Device = "desktop" | "tablet" | "mobile";

const DEVICES: { id: Device; label: string; icon: typeof Monitor; width?: number }[] = [
    { id: "desktop", label: "Компьютер", icon: Monitor },
    { id: "tablet", label: "Планшет", icon: Tablet, width: 834 },
    { id: "mobile", label: "Телефон", icon: Smartphone, width: 390 },
];

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/40";
const TOOL = `grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-200/80 hover:text-neutral-900 ${FOCUS}`;

type Props = {
    /** Адрес демо; без него — обложка и пометка «Демо готовится» */
    src?: string;
    title: string;
    domain: string;
    cover: string;
    accent: string;
};

export function DemoViewer({ src, title, domain, cover, accent }: Props) {
    const tr = useTr();
    const [device, setDevice] = useState<Device>("desktop");
    const [full, setFull] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [loaded, setLoaded] = useState(false);
    const [run, setRun] = useState(0);

    // Фрейм ставим после загрузки страницы — так событие load точно не потеряется
    useEffect(() => setMounted(true), []);

    // Если сайт так и не сообщил о загрузке — всё равно убираем заставку
    useEffect(() => {
        if (!mounted || loaded) return;
        const id = window.setTimeout(() => setLoaded(true), 8000);
        return () => window.clearTimeout(id);
    }, [mounted, loaded, run]);

    // Полный экран: Esc выходит, страница под демо не прокручивается
    useEffect(() => {
        if (!full) return;
        const html = document.documentElement;
        const prev = html.style.overflow;
        html.style.overflow = "hidden";
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setFull(false);
        };
        window.addEventListener("keydown", onKey);
        return () => {
            html.style.overflow = prev;
            window.removeEventListener("keydown", onKey);
        };
    }, [full]);

    const reload = () => {
        setLoaded(false);
        setRun((n) => n + 1);
    };

    const width = DEVICES.find((d) => d.id === device)?.width;

    return (
        // Высота держит место в странице, пока демо развёрнуто на весь экран
        <div className="relative h-[78svh] min-h-[540px] max-h-[920px]">
            <div
                data-lenis-prevent="true"
                className={
                    full
                        ? "fixed inset-0 z-[70] flex flex-col bg-neutral-950 p-2 sm:p-4"
                        : "absolute inset-0 flex flex-col overflow-hidden rounded-[26px] bg-neutral-950 p-2 sm:rounded-[34px] sm:p-4 lg:p-5"
                }
            >
                {!full && (
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[120px]"
                        style={{ background: accent }}
                    />
                )}

                {/* Над окном: подпись и выбор устройства */}
                <div className="relative flex min-h-9 items-center justify-between gap-3 px-1.5 pb-2.5 sm:px-2 sm:pb-3.5">
                    <span className="inline-flex min-w-0 items-center gap-2.5 text-[13px] font-semibold text-white sm:text-[14px]">
                        <span className="relative flex h-2 w-2 shrink-0">
                            {src && (
                                <span
                                    className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-70 motion-reduce:animate-none"
                                    style={{ background: accent }}
                                />
                            )}
                            <span className="relative h-2 w-2 rounded-full" style={{ background: src ? accent : "#737373" }} />
                        </span>
                        Interactive Demo
                        <span className="hidden truncate font-normal text-neutral-400 md:inline">
                            — {tr(src ? "кликайте и листайте прямо здесь" : "скоро здесь можно будет пощёлкать живой сайт")}
                        </span>
                    </span>

                    {src && (
                        <div role="group" aria-label={tr("Размер экрана")} className="hidden items-center gap-1 rounded-full bg-white/[0.06] p-1 ring-1 ring-white/10 lg:flex">
                            {DEVICES.map(({ id, label, icon: Icon }) => (
                                <button
                                    key={id}
                                    type="button"
                                    aria-pressed={device === id}
                                    onClick={() => setDevice(id)}
                                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                                        device === id ? "bg-white text-neutral-950" : "text-neutral-300 hover:bg-white/10 hover:text-white"
                                    }`}
                                >
                                    <Icon size={14} aria-hidden="true" />
                                    {tr(label)}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Окно браузера */}
                <div className="relative flex min-h-0 flex-1 justify-center">
                    <div
                        className="flex h-full max-w-full flex-col overflow-hidden rounded-[14px] bg-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none sm:rounded-[18px]"
                        style={{ width: width ? `${width}px` : "100%" }}
                    >
                        <div className="flex h-11 shrink-0 items-center gap-2 border-b border-neutral-200 bg-neutral-100 px-2.5 sm:px-3">
                            <span aria-hidden="true" className="hidden shrink-0 gap-1.5 sm:flex">
                                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                                <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                                <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                            </span>
                            <div className="mx-auto flex h-7 min-w-0 max-w-md flex-1 items-center justify-center gap-1.5 rounded-lg bg-white px-3 text-[12px] text-neutral-500 ring-1 ring-neutral-200">
                                <Lock size={11} className="shrink-0 text-neutral-400" aria-hidden="true" />
                                <span className="truncate">{domain}</span>
                            </div>
                            {src && (
                                <div className="flex shrink-0 items-center">
                                    <button type="button" onClick={reload} aria-label={tr("Обновить демо")} title={tr("Обновить")} className={TOOL}>
                                        <RotateCw size={15} aria-hidden="true" />
                                    </button>
                                    <a
                                        href={src}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={tr("Открыть демо в новой вкладке")}
                                        title={tr("В новой вкладке")}
                                        className={TOOL}
                                    >
                                        <ExternalLink size={15} aria-hidden="true" />
                                    </a>
                                    <button
                                        type="button"
                                        onClick={() => setFull((v) => !v)}
                                        aria-label={tr(full ? "Свернуть демо" : "Развернуть демо на весь экран")}
                                        aria-pressed={full}
                                        title={tr(full ? "Свернуть (Esc)" : "На весь экран")}
                                        className={TOOL}
                                    >
                                        {full ? <Minimize2 size={15} aria-hidden="true" /> : <Maximize2 size={15} aria-hidden="true" />}
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="relative min-h-0 flex-1 bg-neutral-100">
                            {/* Обложка: заставка, пока грузится демо, или вместо демо, если его ещё нет */}
                            <div
                                aria-hidden={Boolean(src)}
                                className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${src && loaded ? "opacity-0" : "opacity-100"}`}
                            >
                                <Image src={cover} alt="" fill sizes="(max-width: 1024px) 100vw, 1300px" className="scale-105 object-cover blur-[2px]" />
                                <div className="absolute inset-0 bg-neutral-950/55" />
                                <div className="absolute inset-0 grid place-items-center p-6 text-center">
                                    {src ? (
                                        <span className="inline-flex items-center gap-2.5 rounded-full bg-black/50 px-4 py-2.5 text-[13px] font-semibold text-white ring-1 ring-white/15 backdrop-blur">
                                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/25 border-t-white motion-reduce:animate-none" />
                                            {tr("Загружаем демо…")}
                                        </span>
                                    ) : (
                                        <div className="max-w-sm">
                                            <span className="inline-flex rounded-full bg-white/15 px-3 py-1.5 text-[12px] font-semibold text-white ring-1 ring-white/20 backdrop-blur">
                                                {tr("Interactive Demo готовится")}
                                            </span>
                                            <p className="mt-3 text-[15px] leading-relaxed text-white/80">
                                                {tr("Скоро здесь появится живая версия проекта — её можно будет листать и нажимать, не уходя с сайта.")}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {src && mounted && (
                                <iframe
                                    key={run}
                                    src={src}
                                    title={`${title} — Interactive Demo`}
                                    onLoad={() => setLoaded(true)}
                                    allow="fullscreen; clipboard-write; autoplay; encrypted-media; picture-in-picture"
                                    allowFullScreen
                                    className={`absolute inset-0 h-full w-full border-0 bg-white transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
