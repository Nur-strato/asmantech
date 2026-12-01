"use client";

import { useEffect, useState } from "react";
import { HOME_THEME_KEY } from "./home-theme-script";

// Тема сайта: хранится в localStorage и в атрибуте <html data-home-theme>; одна на все страницы.
// Пока посетитель ничего не выбрал: страницы в стиле главной (.home) — тёмные, остальные — светлые.

export type HomeTheme = "light" | "dark";

const EVENT = "asman-home-theme";

export function readHomeTheme(): HomeTheme {
    if (typeof document === "undefined") return "dark";
    const chosen = document.documentElement.getAttribute("data-home-theme");
    if (chosen === "light" || chosen === "dark") return chosen;
    return document.querySelector(".home") ? "dark" : "light";
}

export function setHomeTheme(theme: HomeTheme) {
    document.documentElement.setAttribute("data-home-theme", theme);
    try {
        localStorage.setItem(HOME_THEME_KEY, theme);
    } catch {
        /* приватный режим — тема просто не запомнится */
    }
    window.dispatchEvent(new CustomEvent(EVENT, { detail: theme }));
}

// pathname — чтобы после перехода на другую страницу заново определить тему по умолчанию
export function useHomeTheme(pathname?: string): HomeTheme {
    const [theme, setTheme] = useState<HomeTheme>("dark");

    useEffect(() => {
        setTheme(readHomeTheme());
        // содержимое новой страницы может прийти чуть позже шапки
        const frame = window.requestAnimationFrame(() => setTheme(readHomeTheme()));
        const onChange = (e: Event) => setTheme((e as CustomEvent<HomeTheme>).detail);
        window.addEventListener(EVENT, onChange);
        return () => {
            window.cancelAnimationFrame(frame);
            window.removeEventListener(EVENT, onChange);
        };
    }, [pathname]);

    return theme;
}
