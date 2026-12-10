"use client";

/* Экран «3D-проекты загружаются» при входе на страницу 3D.
   Закрывает страницу сразу с первой отрисовки (рендерится и на сервере, поэтому страница не мелькает),
   держится 1,5 с — тонкая полоска заполняется, — затем мягко растворяется.
   Анимация на чистом CSS: работает с первого кадра, ещё до загрузки скриптов. Цвета — из темы сайта. */

import React, { useEffect, useState } from "react";
import { Rotate3d } from "lucide-react";
import { useTr } from "@/i18n/tr";

const SHOW_MS = 1500;
const FADE_MS = 450;

const CSS = `
@keyframes three-loader-out { to { opacity: 0; visibility: hidden; } }
@keyframes three-loader-bar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes three-loader-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
.three-loader { animation: three-loader-out ${FADE_MS}ms cubic-bezier(0.16,1,0.3,1) ${SHOW_MS}ms forwards; }
.three-loader-inner { animation: three-loader-in 600ms cubic-bezier(0.16,1,0.3,1) both; }
.three-loader-bar { animation: three-loader-bar ${SHOW_MS}ms cubic-bezier(0.4,0,0.2,1) forwards; }
@media (prefers-reduced-motion: reduce) {
    .three-loader-inner, .three-loader-bar, .three-loader-icon { animation: none; }
    .three-loader-bar { transform: scaleX(1); }
}
`;

export function ThreeLoadingNotice() {
    const tr = useTr();
    const [done, setDone] = useState(false);

    // После растворения убираем экран из DOM
    useEffect(() => {
        const t = window.setTimeout(() => setDone(true), SHOW_MS + FADE_MS + 50);
        return () => window.clearTimeout(t);
    }, []);

    if (done) return null;

    return (
        <div role="status" aria-live="polite" className="three-loader fixed inset-0 z-[100] flex items-center justify-center bg-white">
            <style>{CSS}</style>
            <div className="three-loader-inner flex flex-col items-center gap-4">
                <Rotate3d
                    size={22}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="three-loader-icon text-neutral-400 motion-safe:animate-spin [animation-duration:3s]"
                />
                <span className="text-[13px] font-medium tracking-[0.01em] text-neutral-500">{tr("3D-проекты загружаются")}</span>
                <span aria-hidden="true" className="relative h-px w-28 overflow-hidden rounded-full bg-neutral-200">
                    <span className="three-loader-bar absolute inset-0 origin-left bg-neutral-950" />
                </span>
            </div>
        </div>
    );
}
