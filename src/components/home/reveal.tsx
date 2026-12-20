"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Плавное появление блока при прокрутке.
// На SSR и первом экране контент сразу видим (opacity-100) — поисковики и медленные клиенты видят 100% текста.
// В браузере для блоков ниже текущего viewport анимация плавно срабатывает при скролле.
export function Reveal({
    children,
    delay = 0,
    className = "",
    immediate = false,
}: {
    children: ReactNode;
    delay?: number;
    className?: string;
    immediate?: boolean;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const [hidden, setHidden] = useState(false);

    useEffect(() => {
        if (immediate) return;
        const el = ref.current;
        if (!el) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        if (el.getBoundingClientRect().top <= window.innerHeight * 0.95) return;

        setHidden(true);
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setHidden(false);
                    observer.disconnect();
                }
            },
            { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [immediate]);

    if (immediate) {
        return (
            <div className={`reveal-in ${className}`} style={{ animationDelay: `${delay}ms` }}>
                {children}
            </div>
        );
    }

    return (
        <div
            ref={ref}
            style={{ transitionDelay: !hidden ? `${delay}ms` : "0ms" }}
            className={`transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                hidden ? "translate-y-6 opacity-0" : "translate-y-0 opacity-100"
            } ${className}`}
        >
            {children}
        </div>
    );
}
