"use client";

/* ============================================================
   ПРОЕКТ НА ВСЁ ОКНО: чистый живой сайт — без рамок, ноутбуков и подписей.
   Вернуться: маленькая кнопка × в правом нижнем углу или Esc.
   Используется на /projects/<slug> и в слайдере проектов на главной.
   ============================================================ */

import React, { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { useTr } from "@/i18n/tr";

/** Пришёл ли посетитель на страницу проекта со списка проектов (тогда «закрыть» = шаг назад) */
export const demoNav = { fromList: false };

type Props = {
    /** Адрес демо: /embed/<slug>, /projects/<slug>/demo/index.html или https://... */
    src: string;
    title: string;
    onClose: () => void;
};

export function FullscreenDemo({ src, title, onClose }: Props) {
    const tr = useTr();
    const [mounted, setMounted] = useState(false);
    const [loaded, setLoaded] = useState(false);
    const frameRef = useRef<HTMLIFrameElement>(null);
    const closeRef = useRef(onClose);

    useEffect(() => {
        closeRef.current = onClose;
    }, [onClose]);

    // Фрейм ставим после загрузки страницы — так событие load точно не потеряется
    useEffect(() => setMounted(true), []);

    // Страница под проектом не прокручивается; Esc закрывает
    useEffect(() => {
        const html = document.documentElement;
        const prev = html.style.overflow;
        html.style.overflow = "hidden";
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") closeRef.current();
        };
        window.addEventListener("keydown", onKey);
        return () => {
            html.style.overflow = prev;
            window.removeEventListener("keydown", onKey);
        };
    }, []);

    // Если сайт так и не сообщил о загрузке — всё равно убираем индикатор
    useEffect(() => {
        if (!mounted || loaded) return;
        const id = window.setTimeout(() => setLoaded(true), 8000);
        return () => window.clearTimeout(id);
    }, [mounted, loaded]);

    const handleLoad = () => {
        setLoaded(true);
        const frame = frameRef.current;
        if (!frame) return;
        frame.focus();
        // Esc работает и когда фокус внутри сайта проекта (если сайт лежит на нашем домене)
        try {
            frame.contentWindow?.addEventListener("keydown", (e: KeyboardEvent) => {
                if (e.key === "Escape") closeRef.current();
            });
        } catch {
            // сайт на чужом домене — Esc сработает после клика вне фрейма
        }
    };

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            data-lenis-prevent="true"
            className={`fixed inset-0 z-[100] bg-white transition-opacity duration-300 motion-reduce:transition-none ${mounted ? "opacity-100" : "opacity-0"}`}
        >
            {!loaded && (
                <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
                    <span className="h-8 w-8 animate-spin rounded-full border-2 border-neutral-200 border-t-neutral-900 motion-reduce:animate-none" />
                </div>
            )}

            {mounted && (
                <iframe
                    ref={frameRef}
                    src={src}
                    title={title}
                    onLoad={handleLoad}
                    allow="fullscreen; clipboard-write; autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    className={`absolute inset-0 h-full w-full border-0 bg-white transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
                />
            )}

            <button
                type="button"
                onClick={onClose}
                aria-label={tr("Закрыть проект")}
                title={tr("Закрыть (Esc)")}
                className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-[101] grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-neutral-950/75 text-white opacity-70 shadow-[0_8px_24px_rgba(0,0,0,0.25)] ring-1 ring-white/20 backdrop-blur-md transition-[opacity,transform,background-color] duration-200 hover:scale-105 hover:bg-neutral-950 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-5"
            >
                <X size={20} aria-hidden="true" />
            </button>
        </div>
    );
}
