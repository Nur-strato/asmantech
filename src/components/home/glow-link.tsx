"use client";

import type { PointerEvent, ReactNode } from "react";
import { Link } from "@/i18n/navigation";

// Карточка-ссылка с мягким светом за курсором (как у вкладок на странице «Акции»)
export function GlowLink({
    href,
    className = "",
    dark = false,
    children,
}: {
    href: string;
    className?: string;
    dark?: boolean;
    children: ReactNode;
}) {
    const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
    };

    return (
        <Link href={href} onPointerMove={onMove} className={`group relative block overflow-hidden ${className}`}>
            <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                    background: `radial-gradient(360px circle at var(--x,50%) var(--y,50%), ${
                        dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.035)"
                    }, transparent 60%)`,
                }}
            />
            {children}
        </Link>
    );
}
