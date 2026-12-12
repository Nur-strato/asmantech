"use client";

import React, { useEffect, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import {
    ArrowUpRight,
    ArrowUp,
    ArrowRight,
    AppWindow,
    LayoutGrid,
    Boxes,
    Flame,
    Smartphone,
    Zap,
    Search,
    Sparkles,
    GitBranch,
    Check,
    BadgeCheck,
    Code,
    Folder,
} from "lucide-react";
import { useTr } from "@/i18n/tr";
import { PromoOldPrice, PromoPrice } from "@/components/ui/promo-price";

// ============================================================
// ДЕКОРАТИВНЫЕ ФОНЫ
// ============================================================
const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";

const DOT_PATTERN: React.CSSProperties = {
    backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.07) 1px, transparent 1px)",
    backgroundSize: "16px 16px",
};

const DOT_PATTERN_LIGHT: React.CSSProperties = {
    backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
    backgroundSize: "16px 16px",
};

const gridLines = (maskAt: string): React.CSSProperties => ({
    backgroundImage:
        "linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)",
    backgroundSize: "48px 48px",
    maskImage: `radial-gradient(ellipse at ${maskAt}, black 10%, transparent 70%)`,
    WebkitMaskImage: `radial-gradient(ellipse at ${maskAt}, black 10%, transparent 70%)`,
});

const prefersReducedMotion = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ============================================================
// ХУКИ
// ============================================================

// Срабатывает один раз, когда элемент появился в зоне видимости
function useInView<T extends Element>(threshold = 0.35) {
    const ref = useRef<T>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    io.disconnect();
                }
            },
            { threshold }
        );
        io.observe(el);
        return () => io.disconnect();
    }, [threshold]);

    return [ref, inView] as const;
}

// Плавный счётчик от 0 до target
function useCountUp(target: number, run: boolean, duration = 1600) {
    const [value, setValue] = useState(0);

    useEffect(() => {
        if (!run) return;
        if (prefersReducedMotion()) {
            setValue(target);
            return;
        }
        let raf = 0;
        const start = performance.now();
        const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setValue(Math.round(target * eased));
            if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [run, target, duration]);

    return value;
}

// ============================================================
// АНИМАЦИЯ ПОЯВЛЕНИЯ ПРИ СКРОЛЛЕ
// ============================================================
function Reveal({
                    children,
                    delay = 0,
                    className = "",
                }: {
    children: React.ReactNode;
    delay?: number;
    className?: string;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const [shown, setShown] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShown(true);
                    io.disconnect();
                }
            },
            { threshold: 0.12 }
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            style={{ transitionDelay: `${delay}ms` }}
            className={`transition-all duration-1000 ${EASE} motion-reduce:transition-none ${
                shown
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10 motion-reduce:opacity-100 motion-reduce:translate-y-0"
            } ${className}`}
        >
            {children}
        </div>
    );
}

// ============================================================
// КАРТОЧКА С ПОДСВЕТКОЙ ЗА КУРСОРОМ (glow={false} — без подсветки)
// ============================================================
function Spotlight({
                       children,
                       className = "",
                       glow = true,
                   }: {
    children: React.ReactNode;
    className?: string;
    glow?: boolean;
}) {
    const ref = useRef<HTMLDivElement>(null);

    const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--x", `${e.clientX - rect.left}px`);
        el.style.setProperty("--y", `${e.clientY - rect.top}px`);
    };

    return (
        <div
            ref={ref}
            onMouseMove={glow ? handleMove : undefined}
            className={`group relative overflow-hidden ${className}`}
        >
            {glow && (
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                        background:
                            "radial-gradient(420px circle at var(--x) var(--y), rgba(16,185,129,0.09), transparent 60%)",
                    }}
                />
            )}
            <div className="relative z-10 flex h-full flex-col">{children}</div>
        </div>
    );
}

// ============================================================
// УСТРОЙСТВА ДЛЯ МОКАПОВ
// ============================================================
function Laptop({ children }: { children: React.ReactNode }) {
    return (
        <div className="relative w-[74%] aspect-[16/10] mr-[14%] flex flex-col items-center">
            <div className="w-full h-full bg-[#1A1A1A] rounded-t-[14px] p-2 border-2 border-[#2A2A2A] shadow-2xl flex flex-col overflow-hidden">
                <div className="w-1.5 h-1.5 rounded-full bg-neutral-800 mx-auto mb-1 shrink-0" />
                {children}
            </div>
            <div className="w-[108%] h-2 bg-gradient-to-b from-[#D1D5DB] via-[#9CA3AF] to-[#6B7280] rounded-b-md shadow-md flex justify-center">
                <div className="w-12 h-1 bg-[#4B5563] rounded-b-sm" />
            </div>
        </div>
    );
}

function Phone({ children }: { children: React.ReactNode }) {
    return (
        <div className="absolute right-4 bottom-0 w-[94px] aspect-[9/19] bg-[#161616] rounded-[22px] p-1 border-2 border-[#383838] shadow-[0_20px_40px_rgba(0,0,0,0.45)] z-20 flex flex-col">
            <div className="w-5 h-1.5 bg-black rounded-full mx-auto my-0.5 shrink-0" />
            {children}
        </div>
    );
}

function DevicePairMockup({ type }: { type: "basic" | "multi" | "platform" }) {
    const tr = useTr();

    // 01 — БАЗОВЫЙ САЙТ: сайт-визитка
    if (type === "basic") {
        return (
            <div className="relative w-full h-[220px] flex items-end justify-center">
                <Laptop>
                    <div className="flex-1 rounded-[6px] bg-white p-2.5 text-neutral-900 overflow-hidden flex flex-col justify-between">
                        <div className="flex items-center justify-between border-b border-neutral-100 pb-1.5">
                            <div className="flex items-center gap-1">
                                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                                <span className="text-[8px] font-bold tracking-tight">{tr("Ваша компания")}</span>
                            </div>
                            <div className="flex items-center gap-2 text-[6.5px] text-neutral-500">
                                <span>{tr("Услуги")}</span>
                                <span>{tr("О нас")}</span>
                                <span>{tr("Контакты")}</span>
                                <span className="px-1.5 py-0.5 rounded-sm bg-neutral-900 text-white font-semibold">{tr("Связаться")}</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-12 gap-2 items-center">
                            <div className="col-span-7 space-y-1">
                                <span className="inline-block px-1.5 py-[1px] rounded-sm bg-emerald-50 text-emerald-700 text-[6px] font-bold uppercase tracking-wider">
                                    {tr("Сайт-визитка")}
                                </span>
                                <p className="font-bold text-[10px] leading-tight">{tr("Представьте ваш бизнес онлайн")}</p>
                                <p className="text-[6.5px] text-neutral-400 leading-snug">
                                    {tr("Услуги, цены и контакты на одной странице.")}
                                </p>
                                <span className="inline-block px-2 py-0.5 rounded-sm bg-emerald-500 text-white text-[6.5px] font-semibold">
                                    {tr("Оставить заявку")}
                                </span>
                            </div>
                            <div className="col-span-5 h-[52px] rounded-md bg-gradient-to-br from-emerald-100 via-teal-50 to-sky-100 relative overflow-hidden">
                                <div className="absolute left-2 top-2 w-5 h-5 rounded-full bg-white/80 shadow-sm" />
                                <div className="absolute left-2 bottom-2 right-2 space-y-1">
                                    <div className="h-1 w-3/4 rounded-full bg-white/80" />
                                    <div className="h-1 w-1/2 rounded-full bg-white/60" />
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-1">
                            {["Услуги", "Цены", "Контакты"].map((t) => (
                                <div key={t} className="rounded-sm bg-neutral-50 border border-neutral-100 p-1 space-y-0.5">
                                    <div className="w-2 h-2 rounded-[2px] bg-emerald-200" />
                                    <div className="text-[6px] font-semibold text-neutral-700">{tr(t)}</div>
                                    <div className="h-[2px] w-3/4 rounded-full bg-neutral-200" />
                                </div>
                            ))}
                        </div>

                        <div className="text-[6px] text-neutral-400 font-mono">{tr("01 // САЙТ-ВИЗИТКА")}</div>
                    </div>
                </Laptop>

                <Phone>
                    <div className="flex-1 rounded-[17px] bg-white p-2 text-neutral-900 overflow-hidden flex flex-col justify-between">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-0.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                <span className="text-[5.5px] font-bold">{tr("Ваша компания")}</span>
                            </div>
                            <span className="text-[6px] text-neutral-400">☰</span>
                        </div>
                        <div className="space-y-1">
                            <p className="font-bold text-[8px] leading-tight">{tr("Ваш бизнес онлайн")}</p>
                            <div className="w-full h-9 rounded bg-gradient-to-br from-emerald-100 via-teal-50 to-sky-100" />
                            <div className="space-y-0.5">
                                <div className="h-[2px] w-full rounded-full bg-neutral-200" />
                                <div className="h-[2px] w-2/3 rounded-full bg-neutral-200" />
                            </div>
                        </div>
                        <div className="w-full py-1 rounded bg-emerald-500 text-white text-[6px] font-semibold text-center">
                            {tr("Позвонить")}
                        </div>
                    </div>
                </Phone>
            </div>
        );
    }

    // 02 — БИЗНЕС-САЙТ: каталог, портфолио, заявки
    if (type === "multi") {
        return (
            <div className="relative w-full h-[220px] flex items-end justify-center">
                <Laptop>
                    <div className="flex-1 rounded-[6px] bg-white text-neutral-900 overflow-hidden flex flex-col">
                        <div className="flex items-center justify-between bg-[#0E1726] px-2.5 py-1.5 text-white">
                            <span className="text-[7.5px] font-bold tracking-[0.12em]">{tr("BUSINESS")}</span>
                            <div className="flex items-center gap-2 text-[6.5px]">
                                <span className="font-semibold border-b border-blue-400 pb-[1px]">{tr("Каталог")}</span>
                                <span className="text-neutral-400">{tr("Портфолио")}</span>
                                <span className="text-neutral-400">{tr("Заявка")}</span>
                                <span className="px-1.5 py-0.5 rounded-sm bg-blue-500 font-semibold">{tr("Корзина · 3")}</span>
                            </div>
                        </div>

                        <div className="flex-1 grid grid-cols-12 gap-1.5 p-2">
                            <div className="col-span-3 space-y-1">
                                <div className="text-[6px] font-bold uppercase tracking-wider text-neutral-500">{tr("Категории")}</div>
                                {[true, false, true, false].map((on, i) => (
                                    <div key={i} className="flex items-center gap-1">
                                        <span className={`w-1.5 h-1.5 rounded-[1px] border ${on ? "bg-blue-500 border-blue-500" : "border-neutral-300"}`} />
                                        <span className="h-[2px] flex-1 rounded-full bg-neutral-200" />
                                    </div>
                                ))}
                            </div>

                            <div className="col-span-9 grid grid-cols-3 gap-1">
                                {[
                                    { bg: "from-blue-100 to-blue-200", price: "12 400" },
                                    { bg: "from-slate-100 to-slate-200", price: "8 900" },
                                    { bg: "from-indigo-100 to-indigo-200", price: "21 300" },
                                ].map((p, i) => (
                                    <div key={i} className="rounded-sm border border-neutral-100 p-1 space-y-0.5">
                                        <div className={`h-7 rounded-[2px] bg-gradient-to-br ${p.bg}`} />
                                        <div className="h-[2px] w-4/5 rounded-full bg-neutral-200" />
                                        <div className="flex items-center justify-between">
                                            <span className="text-[6px] font-bold tabular-nums">{p.price}</span>
                                            <span className="w-2 h-2 rounded-[2px] bg-blue-500 text-white text-[5px] leading-none flex items-center justify-center">+</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="px-2.5 pb-1.5 text-[6px] text-neutral-400 font-mono">{tr("02 // КАТАЛОГ · ЗАЯВКИ")}</div>
                    </div>
                </Laptop>

                <Phone>
                    <div className="flex-1 rounded-[17px] bg-white p-2 text-neutral-900 overflow-hidden flex flex-col justify-between">
                        <div className="flex items-center justify-between">
                            <span className="text-[5.5px] font-bold tracking-wider text-[#0E1726]">{tr("BUSINESS")}</span>
                            <span className="text-[6px] text-neutral-400">☰</span>
                        </div>
                        <div className="space-y-1">
                            <p className="font-bold text-[7.5px] leading-tight">{tr("Оставить заявку")}</p>
                            <div className="rounded-[3px] border border-neutral-200 px-1 py-[3px] text-[5px] text-neutral-400">{tr("Имя")}</div>
                            <div className="rounded-[3px] border border-neutral-200 px-1 py-[3px] text-[5px] text-neutral-400">{tr("Телефон")}</div>
                            <div className="rounded-[3px] border border-neutral-200 px-1 py-[3px] h-4 text-[5px] text-neutral-400">{tr("Комментарий")}</div>
                        </div>
                        <div className="w-full py-1 rounded bg-blue-500 text-white text-[6px] font-semibold text-center">
                            {tr("Отправить")}
                        </div>
                    </div>
                </Phone>
            </div>
        );
    }

    // 03 — СЛОЖНЫЙ САЙТ: панель управления, БД, API
    return (
        <div className="relative w-full h-[220px] flex items-end justify-center">
            <Laptop>
                <div className="flex-1 rounded-[6px] bg-[#0A0D14] text-white overflow-hidden flex">
                    <div className="w-7 shrink-0 bg-black/40 border-r border-white/5 flex flex-col items-center gap-1.5 py-2">
                        <span className="w-3 h-3 rounded-[3px] bg-purple-500" />
                        {[true, false, false, false].map((on, i) => (
                            <span key={i} className={`w-2.5 h-2.5 rounded-[3px] ${on ? "bg-white/30" : "bg-white/10"}`} />
                        ))}
                    </div>

                    <div className="flex-1 min-w-0 p-2 flex flex-col justify-between">
                        <div className="flex items-center justify-between">
                            <span className="text-[8px] font-bold">{tr("Панель управления")}</span>
                            <span className="flex items-center gap-1 text-[6px] font-mono text-emerald-400">
                                <span className="w-1 h-1 rounded-full bg-emerald-400" />
                                {tr("API · online")}
                            </span>
                        </div>

                        <div className="grid grid-cols-3 gap-1">
                            {[
                                { label: "Пользователи", value: "48K" },
                                { label: "Записей в БД", value: "1.2M" },
                                { label: "Запросов/с", value: "3.4K" },
                            ].map((k) => (
                                <div key={k.label} className="rounded-[3px] bg-white/5 border border-white/10 p-1">
                                    <div className="text-[5px] text-neutral-400 truncate">{tr(k.label)}</div>
                                    <div className="text-[8px] font-bold tabular-nums">{k.value}</div>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-2 gap-1">
                            <div className="h-8 rounded-[3px] bg-white/5 border border-white/10 p-1 flex items-end gap-[2px]">
                                {[35, 55, 45, 70, 60, 85, 100].map((h, i) => (
                                    <div
                                        key={i}
                                        className={`flex-1 rounded-[1px] ${i === 6 ? "bg-emerald-400" : "bg-purple-500"}`}
                                        style={{ height: `${h}%` }}
                                    />
                                ))}
                            </div>
                            <div className="rounded-[3px] bg-white/5 border border-white/10 p-1 space-y-[3px]">
                                {["bg-emerald-400", "bg-amber-400", "bg-emerald-400"].map((c, i) => (
                                    <div key={i} className="flex items-center gap-1">
                                        <span className={`w-1 h-1 rounded-full ${c}`} />
                                        <span className="h-[2px] flex-1 rounded-full bg-white/15" />
                                        <span className="h-[2px] w-2 rounded-full bg-white/25" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="text-[6px] text-neutral-500 font-mono">{tr("03 // ПЛАТФОРМА")}</div>
                    </div>
                </div>
            </Laptop>

            <Phone>
                <div className="flex-1 rounded-[17px] bg-[#0A0D14] p-2 text-white overflow-hidden flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                        <span className="text-[5.5px] font-bold text-purple-400">{tr("Кабинет")}</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    </div>

                    <div className="space-y-1">
                        <div className="flex items-center gap-1">
                            <span className="w-4 h-4 rounded-full bg-purple-600/40 border border-purple-500/60 flex items-center justify-center text-[5px] font-bold">
                                A
                            </span>
                            <div>
                                <div className="text-[6px] font-semibold leading-none">{tr("Админ")}</div>
                                <div className="text-[4.5px] text-neutral-400">{tr("Полный доступ")}</div>
                            </div>
                        </div>

                        {[
                            { text: "Новый заказ", dot: "bg-purple-400" },
                            { text: "БД синхронизирована", dot: "bg-emerald-400" },
                        ].map((n) => (
                            <div key={n.text} className="flex items-center gap-1 rounded-[3px] bg-white/5 p-1">
                                <span className={`w-1 h-1 rounded-full shrink-0 ${n.dot}`} />
                                <span className="text-[5px] text-neutral-300 truncate">{tr(n.text)}</span>
                            </div>
                        ))}
                    </div>

                    <div className="flex items-center justify-between rounded-[3px] bg-white/5 p-1">
                        <span className="text-[5px] text-neutral-300">{tr("Автоотчёты")}</span>
                        <span className="w-4 h-2 rounded-full bg-emerald-500 relative">
                            <span className="absolute right-[1px] top-[1px] w-1.5 h-1.5 rounded-full bg-white" />
                        </span>
                    </div>
                </div>
            </Phone>
        </div>
    );
}

// ============================================================
// ЛОГОТИПЫ (inline SVG)
// ============================================================
function GoogleLogo({ className = "" }: { className?: string }) {
    return (
        <svg viewBox="0 0 48 48" className={className} aria-label="Google">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.090-.38-4.55H24v9.02h12.94c-.58 2.960-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.090-10.36 7.090-17.65z" />
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
        </svg>
    );
}

function GitHubLogo({ className = "" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-label="GitHub">
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
    );
}

function ChatGPTLogo({ className = "" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-label="ChatGPT">
            <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
        </svg>
    );
}

function GeminiLogo({ className = "" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-label="Gemini">
            <defs>
                <linearGradient id="wd-gemini-grad" x1="0" y1="1" x2="1" y2="0">
                    <stop offset="0%" stopColor="#1C7DFF" />
                    <stop offset="27%" stopColor="#4893FC" />
                    <stop offset="78%" stopColor="#969DFF" />
                    <stop offset="100%" stopColor="#BD99FE" />
                </linearGradient>
            </defs>
            <path
                fill="url(#wd-gemini-grad)"
                d="M12 24A14.304 14.304 0 0 0 0 12 14.304 14.304 0 0 0 12 0a14.305 14.305 0 0 0 12 12 14.305 14.305 0 0 0-12 12"
            />
        </svg>
    );
}

const CLAUDE_RAYS = [10, 8.4, 9.6, 8, 10, 8.8, 9.4, 8.2, 9.8, 8.6, 9.2];

function ClaudeLogo({ className = "" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-label="Claude">
            {CLAUDE_RAYS.map((len, i) => {
                const angle = (i * (360 / CLAUDE_RAYS.length) - 90) * (Math.PI / 180);
                return (
                    <line
                        key={i}
                        x1="12"
                        y1="12"
                        x2={(12 + len * Math.cos(angle)).toFixed(2)}
                        y2={(12 + len * Math.sin(angle)).toFixed(2)}
                        stroke="#D97757"
                        strokeWidth="2.3"
                        strokeLinecap="round"
                    />
                );
            })}
        </svg>
    );
}

// ============================================================
// 02 — ВИЗУАЛЫ ПРЕИМУЩЕСТВ (оживают при появлении на экране)
// ============================================================
type VisualProps = { active: boolean };

// --- Быстрый сайт: шкала скорости со счётчиком ---
const GAUGE_ARC = 251.33; // длина полуокружности r=80

function SpeedVisual({ active }: VisualProps) {
    const tr = useTr();
    const score = useCountUp(98, active);

    return (
        <div className="relative w-[260px] sm:w-[330px]">
            <svg viewBox="0 0 200 115" className="w-full overflow-visible" aria-hidden>
                <defs>
                    <linearGradient id="wd-speed-grad" x1="0" x2="1" y1="0" y2="0">
                        <stop offset="0%" stopColor="#10B981" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#34D399" />
                    </linearGradient>
                </defs>
                <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="12" strokeLinecap="round" />
                <path
                    d="M20 100 A80 80 0 0 1 180 100"
                    fill="none"
                    stroke="url(#wd-speed-grad)"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={GAUGE_ARC}
                    strokeDashoffset={GAUGE_ARC * (1 - score / 100)}
                />
                <line x1="166.6" y1="78.4" x2="189" y2="71.1" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" strokeDasharray="2 2" />
                <text x="193" y="66" fill="rgba(255,255,255,0.55)" fontSize="8" textAnchor="middle" fontFamily="ui-monospace, monospace">
                    90
                </text>
            </svg>

            <div className="absolute inset-x-0 bottom-0 flex flex-col items-center">
                <div className="text-[60px] sm:text-[76px] font-semibold leading-none tracking-[-0.05em] text-white tabular-nums">
                    {score}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-neutral-500">{tr("из 100")}</div>
            </div>
        </div>
    );
}

// --- Удобно везде: устройства разъезжаются при наведении ---
function DevicesVisual() {
    const tr = useTr();
    return (
        <div className="flex items-end justify-center scale-[0.9] sm:scale-[1.15]">
            <div className={`relative w-[178px] aspect-[16/10] -mr-10 mb-0.5 flex flex-col items-center transition-transform duration-700 ${EASE} group-hover:-translate-x-4`}>
                <div className="w-full h-full bg-[#1A1A1A] rounded-t-md p-1 border border-[#2A2A2A] shadow-sm flex flex-col overflow-hidden">
                    <div className="flex-1 rounded-xs bg-white p-1.5 flex flex-col justify-between">
                        <div className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            <span className="text-[7px] font-bold text-neutral-800">{tr("Ваша компания")}</span>
                        </div>
                        <div className="grid grid-cols-3 gap-1">
                            <div className="col-span-2 h-7 rounded-xs bg-gradient-to-br from-emerald-100 to-sky-100" />
                            <div className="h-7 rounded-xs bg-neutral-100" />
                        </div>
                    </div>
                </div>
                <div className="w-[106%] h-1.5 bg-neutral-400 rounded-b" />
            </div>

            <div className={`relative w-[81px] aspect-[3/4] -mr-4 z-10 bg-[#1A1A1A] rounded-md p-0.5 border border-neutral-700 shadow-md transition-transform duration-700 ${EASE} group-hover:-translate-y-2`}>
                <div className="w-full h-full rounded-xs bg-white p-1 flex flex-col justify-between">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <div className="h-8 rounded-xs bg-gradient-to-br from-emerald-100 to-sky-100" />
                    <div className="h-1 w-3/4 rounded-full bg-neutral-200" />
                </div>
            </div>

            <div className={`relative w-[51px] aspect-[9/19] z-20 bg-[#1A1A1A] rounded-lg p-0.5 border border-neutral-700 shadow-xl transition-transform duration-700 ${EASE} group-hover:translate-x-4`}>
                <div className="w-full h-full rounded-md bg-white p-0.5 flex flex-col justify-between">
                    <div className="w-2.5 h-0.5 bg-black rounded-full mx-auto" />
                    <div className="h-7 rounded-xs bg-gradient-to-br from-emerald-100 to-sky-100 my-auto" />
                    <div className="w-full py-[2px] rounded-[2px] bg-emerald-500" />
                </div>
            </div>
        </div>
    );
}

// --- Готовность к Google: логотип Google + рост вверх ---
const SEO_BARS = [28, 42, 55, 72, 92];

function SearchVisual({ active }: VisualProps) {
    const tr = useTr();

    return (
        <div className="flex flex-col items-center gap-5">
            <div className="flex items-end gap-5 sm:gap-6">
                <div
                    className={`flex h-[84px] w-[84px] shrink-0 items-center justify-center rounded-[22px] bg-white shadow-[0_12px_30px_-10px_rgba(0,0,0,0.2)] ring-1 ring-neutral-200 transition-all duration-700 ${EASE} ${
                        active ? "opacity-100 scale-100" : "opacity-0 scale-90"
                    }`}
                >
                    <GoogleLogo className="h-11 w-11" />
                </div>

                <div className="relative h-[110px] w-[150px]">
                    <div className="absolute inset-0 flex items-end gap-2">
                        {SEO_BARS.map((h, i) => (
                            <div
                                key={i}
                                className={`flex-1 origin-bottom rounded-t-md transition-transform duration-700 ${EASE} motion-reduce:transition-none ${
                                    i === SEO_BARS.length - 1 ? "bg-emerald-500" : "bg-emerald-500/25"
                                }`}
                                style={{
                                    height: `${h}%`,
                                    transform: active ? "scaleY(1)" : "scaleY(0)",
                                    transitionDelay: active ? `${200 + i * 120}ms` : "0ms",
                                }}
                            />
                        ))}
                    </div>

                    <span
                        className={`absolute -right-3 -top-4 flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500 text-white shadow-[0_10px_25px_-5px_rgba(16,185,129,0.6)] transition-all duration-700 ${EASE} ${
                            active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                        }`}
                        style={{ transitionDelay: active ? "900ms" : "0ms" }}
                    >
                        <ArrowUp size={22} strokeWidth={2.75} />
                    </span>
                </div>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1.5 text-[12px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                <ArrowUp size={13} strokeWidth={2.75} />
                {tr("SEO-оптимизация · рост в поиске")}
            </span>
        </div>
    );
}

// --- Видимость для ИИ: логотипы ChatGPT, Gemini, Claude ---
const AI_LOGOS = [
    { name: "ChatGPT", Logo: ChatGPTLogo, tile: "bg-neutral-950 text-white ring-neutral-900" },
    { name: "Gemini", Logo: GeminiLogo, tile: "bg-white ring-neutral-200" },
    { name: "Claude", Logo: ClaudeLogo, tile: "bg-[#F5F0E8] ring-[#E8DFD2]" },
];

function AiVisual({ active }: VisualProps) {
    const tr = useTr();

    return (
        <div className="flex flex-col items-center gap-6">
            <div className="flex items-start gap-4 sm:gap-6">
                {AI_LOGOS.map(({ name, Logo, tile }, i) => (
                    <div
                        key={name}
                        className={`flex flex-col items-center gap-2.5 transition-all duration-700 ${EASE} motion-reduce:transition-none ${
                            active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                        }`}
                        style={{ transitionDelay: active ? `${i * 150}ms` : "0ms" }}
                    >
                        <div
                            className={`flex h-[68px] w-[68px] items-center justify-center rounded-[20px] shadow-[0_12px_30px_-12px_rgba(0,0,0,0.3)] ring-1 transition-transform duration-500 ${EASE} group-hover:-translate-y-1 ${tile}`}
                        >
                            <Logo className="h-9 w-9" />
                        </div>
                        <span className="text-[12.5px] font-semibold text-neutral-700">{name}</span>
                    </div>
                ))}
            </div>

            <span
                className={`inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1.5 text-[12px] font-semibold text-emerald-700 ring-1 ring-emerald-200 transition-all duration-700 ${EASE} ${
                    active ? "opacity-100 scale-100" : "opacity-0 scale-95"
                }`}
                style={{ transitionDelay: active ? "600ms" : "0ms" }}
            >
                <Check size={13} strokeWidth={3} />
                {tr("Рекомендуют ваш сайт")}
            </span>
        </div>
    );
}

// --- Передача кода: папка с кодом → ваш GitHub ---
function CodeVisual({ active }: VisualProps) {
    const tr = useTr();

    return (
        <div className="flex items-center gap-4 sm:gap-6">
            {/* Код сайта */}
            <div className="flex flex-col items-center gap-2.5">
                <div className="relative flex h-[68px] w-[68px] items-center justify-center rounded-[20px] bg-white/[0.06] text-sky-300 ring-1 ring-white/10">
                    <Folder size={32} strokeWidth={1.6} />
                    <span className="absolute bottom-3.5 flex h-4 w-4 items-center justify-center rounded bg-sky-400 text-[#0D1117]">
                        <Code size={10} strokeWidth={3} />
                    </span>
                </div>
                <span className="text-[12.5px] font-semibold text-neutral-300">{tr("Код сайта")}</span>
            </div>

            {/* Стрелка */}
            <ArrowRight
                size={22}
                className={`mb-7 text-neutral-500 transition-all duration-700 ${EASE} ${
                    active ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"
                }`}
                style={{ transitionDelay: active ? "300ms" : "0ms" }}
            />

            {/* Ваш GitHub */}
            <div className="flex flex-col items-center gap-2.5">
                <div className="relative flex h-[68px] w-[68px] items-center justify-center rounded-[20px] bg-white text-neutral-950 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.6)]">
                    <GitHubLogo className="h-9 w-9" />
                    <span
                        className={`absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white ring-4 ring-neutral-950 transition-all duration-500 ${EASE} ${
                            active ? "opacity-100 scale-100" : "opacity-0 scale-50"
                        }`}
                        style={{ transitionDelay: active ? "900ms" : "0ms" }}
                    >
                        <Check size={13} strokeWidth={3} />
                    </span>
                </div>
                <span className="text-[12.5px] font-semibold text-white">{tr("Ваш GitHub")}</span>
            </div>
        </div>
    );
}

// ============================================================
// ДАННЫЕ
// ============================================================
interface ServiceDirection {
    num: string;
    type: "basic" | "multi" | "platform";
    title: string;
    description: string;
    suitable: string;
    price: string;
    timeline: string;
    express: string;
    icon: React.ElementType;
    glow: string;
}

const DIRECTIONS: ServiceDirection[] = [
    {
        num: "01",
        type: "basic",
        title: "Базовые сайты",
        description: "Если вам нужен небольшой сайт для презентации вашей компании, услуг или продуктов.",
        suitable: "малого бизнеса, стартапов, частных специалистов и личных проектов.",
        price: "15 000–45 000 сом",
        timeline: "до 7 дней",
        express: "3 дня",
        icon: AppWindow,
        glow: "bg-emerald-500/35",
    },
    {
        num: "02",
        type: "multi",
        title: "Бизнес-сайты",
        description:
            "Если вам нужен полноценный многостраничный сайт с каталогами товаров и услуг, портфолио, формами заявок и базой данных.",
        suitable:
            "среднего бизнеса, интернет-магазинов и компаний, которым нужно полноценное представительство в интернете.",
        price: "45 000–100 000 сом",
        timeline: "14 дней",
        express: "7 дней",
        icon: LayoutGrid,
        glow: "bg-blue-500/40",
    },
    {
        num: "03",
        type: "platform",
        title: "Сложные сайты",
        description:
            "Если вам нужен сайт с расширенным функционалом, сложной логикой работы, большими базами данных и индивидуальными IT-решениями.",
        suitable: "крупного бизнеса, организаций и компаний с нестандартными задачами.",
        price: "от 100 000 сом",
        timeline: "до 28 дней",
        express: "14 дней",
        icon: Boxes,
        glow: "bg-purple-500/40",
    },
];

interface Advantage {
    icon: React.ElementType;
    title: string;
    text: string;
    Visual: React.ComponentType<VisualProps>;
    span: string;
    dark: boolean;
    tall: boolean;
}

const ADVANTAGES: Advantage[] = [
    {
        icon: Zap,
        title: "Быстрый сайт",
        text: "Ваш сайт прогружается моментально — минимум 90% по тестам.",
        Visual: SpeedVisual,
        span: "lg:col-span-7",
        dark: true,
        tall: true,
    },
    {
        icon: Smartphone,
        title: "Удобно везде",
        text: "Сайт работает на телефонах, планшетах и компьютерах.",
        Visual: DevicesVisual,
        span: "lg:col-span-5",
        dark: false,
        tall: true,
    },
    {
        icon: Search,
        title: "Готовность к Google",
        text: "Полная SEO-оптимизация вашего сайта.",
        Visual: SearchVisual,
        span: "lg:col-span-4",
        dark: false,
        tall: false,
    },
    {
        icon: Sparkles,
        title: "Видимость для ИИ",
        text: "ChatGPT, Gemini и Claude будут рекомендовать ваш сайт в своих чатах.",
        Visual: AiVisual,
        span: "lg:col-span-4",
        dark: false,
        tall: false,
    },
    {
        icon: GitBranch,
        title: "Передача кода вам",
        text: "Заливка кода в ваш GitHub.",
        Visual: CodeVisual,
        span: "lg:col-span-4",
        dark: true,
        tall: false,
    },
];

const STEPS = [
    { num: "01", title: "Обсуждаем", text: "Вы рассказываете, что вам нужно." },
    { num: "02", title: "Планируем", text: "Согласовываем дизайн, сроки и стоимость." },
    { num: "03", title: "Разрабатываем", text: "Создаём сайт и проверяем его." },
    { num: "04", title: "Запускаем", text: "Публикуем сайт в интернете." },
    { num: "05", title: "Гарантируем", text: "30 дней устраняем любые ошибки." },
];

const GUARANTEES = [
    { icon: BadgeCheck, lead: "Гарантия качества", muted: "или 100% возврат средств" },
];

// ============================================================
// ЗАГОЛОВОК РАЗДЕЛА (крупная подпись: номер + название)
// ============================================================
function SectionHeader({ num, label, as = "h2", children }: { num: string; label: string; as?: "h1" | "h2"; children?: React.ReactNode }) {
    const tr = useTr();
    const Heading = as;
    return (
        <div className="space-y-6 max-w-4xl">
            <div className="flex items-center gap-3 sm:gap-4">
                <span className="inline-flex h-9 sm:h-10 min-w-9 sm:min-w-10 items-center justify-center rounded-full bg-neutral-950 px-3 font-mono text-[14px] sm:text-[15px] font-semibold text-white tabular-nums">
                    {num}
                </span>
                <span className="text-[18px] sm:text-[22px] font-semibold tracking-[-0.02em] text-neutral-900">
                    {tr(label)}
                </span>
                <span className="hidden sm:block h-px w-16 bg-neutral-300" />
            </div>
            {children && (
                <Heading className="text-[38px] sm:text-6xl lg:text-[72px] font-semibold tracking-[-0.045em] leading-[1.02] text-neutral-950">
                    {children}
                </Heading>
            )}
        </div>
    );
}

// ============================================================
// 01 — НАПРАВЛЕНИЯ: 3 КАРТОЧКИ В РЯД
// ============================================================
function DirectionsCards() {
    const tr = useTr();

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            {DIRECTIONS.map((d, i) => {
                const Icon = d.icon;
                return (
                    <Reveal key={d.num} delay={i * 100} className="h-full">
                        <article
                            className={`group flex h-full flex-col rounded-[28px] border border-neutral-200/80 bg-white p-2 transition-all duration-500 ${EASE} hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_30px_60px_-25px_rgba(0,0,0,0.25)]`}
                        >
                            <div className="relative h-[250px] sm:h-[270px] overflow-hidden rounded-[22px] bg-neutral-950">
                                <div aria-hidden className="absolute inset-0" style={gridLines("center")} />
                                <div
                                    aria-hidden
                                    className={`absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px] opacity-60 transition-opacity duration-700 group-hover:opacity-100 ${d.glow}`}
                                />

                                <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between p-4">
                                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white backdrop-blur">
                                        <Icon size={16} />
                                    </span>
                                    <span className="font-mono text-[11px] font-semibold tracking-widest text-neutral-500 tabular-nums">
                                        {d.num}
                                    </span>
                                </div>

                                <div className="absolute inset-x-0 bottom-3 flex justify-center">
                                    <div
                                        className={`w-[340px] origin-bottom scale-[0.88] sm:scale-100 transition-transform duration-700 ${EASE} lg:group-hover:scale-[1.04]`}
                                    >
                                        <DevicePairMockup type={d.type} />
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-1 flex-col p-5 sm:p-6">
                                <h2 className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.035em] leading-[1.1] text-neutral-950">
                                    {tr(d.title)}
                                </h2>

                                <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-neutral-600">{tr(d.description)}</p>

                                <div className="mt-5 rounded-2xl bg-neutral-50 p-4 ring-1 ring-neutral-200/70">
                                    <span className="block font-mono text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">
                                        {tr("Подходит для:")}
                                    </span>
                                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-neutral-800">{tr(d.suitable)}</p>
                                </div>

                                <div className="mt-auto pt-6">
                                    {/* Цена (зачёркнута) и срок — в одной строке, выровнены по верху */}
                                    <div className="flex items-start justify-between gap-4 border-t border-neutral-200/80 pt-5">
                                        <div>
                                            <span className="block font-mono text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">
                                                {tr("Цена")}
                                            </span>
                                            <div className="mt-1">
                                                <PromoOldPrice price={tr(d.price)} />
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className="block font-mono text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">
                                                {tr("Срок")}
                                            </span>
                                            <div className="mt-1 text-[15px] font-semibold text-neutral-950">{tr(d.timeline)}</div>
                                            <div className="mt-0.5 flex items-center justify-end gap-1 text-[12px] text-neutral-500">
                                                <Flame size={11} className="text-amber-500" />
                                                {tr("Срочно")}: {tr(d.express)}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Ниже, отдельно от срока: «−50% до 31 декабря» (→ /offers) и новая цена */}
                                    <PromoPrice price={tr(d.price)} className="mt-4" />
                                </div>
                            </div>
                        </article>
                    </Reveal>
                );
            })}
        </div>
    );
}

// ============================================================
// 02 — КАРТОЧКА ПРЕИМУЩЕСТВА
// ============================================================
function AdvantageCard({ item }: { item: Advantage }) {
    const tr = useTr();
    const [visualRef, inView] = useInView<HTMLDivElement>(0.4);
    const { icon: Icon, title, text, Visual, dark, tall } = item;

    return (
        <Spotlight
            glow={!dark}
            className={`h-full rounded-[28px] border p-2 transition-colors duration-300 ${
                dark ? "bg-neutral-950 border-neutral-900" : "bg-neutral-50/70 border-neutral-200/80 hover:border-neutral-300"
            }`}
        >
            {/* Визуал */}
            <div
                ref={visualRef}
                className={`relative flex items-center justify-center overflow-hidden rounded-[22px] border ${
                    tall ? "h-[290px] sm:h-[340px]" : "h-[250px] sm:h-[270px]"
                } ${dark ? "border-white/10 bg-white/[0.03]" : "border-neutral-200/70 bg-white"}`}
            >
                <div aria-hidden className="absolute inset-0" style={dark ? DOT_PATTERN_LIGHT : DOT_PATTERN} />

                <div className="relative flex w-full items-center justify-center">
                    <Visual active={inView} />
                </div>
            </div>

            {/* Текст */}
            <div className="flex flex-1 items-end justify-between gap-6 p-5 sm:p-7">
                <div className="space-y-1.5 max-w-md">
                    <h3 className={`text-2xl sm:text-[28px] font-semibold tracking-[-0.03em] ${dark ? "text-white" : "text-neutral-950"}`}>
                        {tr(title)}
                    </h3>
                    <p className={`text-[15px] sm:text-base leading-relaxed ${dark ? "text-neutral-400" : "text-neutral-500"}`}>
                        {tr(text)}
                    </p>
                </div>
                <span
                    className={`hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-transform duration-500 ${EASE} group-hover:-rotate-12 ${
                        dark ? "border-white/15 text-emerald-400" : "border-neutral-200 bg-white text-emerald-600"
                    }`}
                >
                    <Icon size={19} strokeWidth={2} />
                </span>
            </div>
        </Spotlight>
    );
}

// ============================================================
// 04 — ПРОЦЕСС СО SCROLL-ПОДСВЕТКОЙ
// ============================================================
function ProcessSection() {
    const tr = useTr();
    const [active, setActive] = useState(0);
    const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActive(Number((entry.target as HTMLElement).dataset.index));
                    }
                });
            },
            { rootMargin: "-45% 0px -45% 0px" }
        );
        itemRefs.current.forEach((el) => el && io.observe(el));
        return () => io.disconnect();
    }, []);

    const progress = ((active + 1) / STEPS.length) * 100;

    return (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start space-y-12">
                <SectionHeader num="04" label="Процесс — как всё происходит">
                    {tr("От идеи до готового сайта.")}
                </SectionHeader>

                <div className="hidden lg:block space-y-5">
                    <div className="text-[128px] font-semibold leading-none tracking-[-0.06em] tabular-nums text-neutral-950">
                        {STEPS[active].num}
                        <span className="text-neutral-200">/0{STEPS.length}</span>
                    </div>
                    <div className="h-1 w-full max-w-sm overflow-hidden rounded-full bg-neutral-100">
                        <div
                            className={`h-full rounded-full bg-emerald-500 transition-[width] duration-700 ${EASE}`}
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>
            </div>

            <ol className="lg:col-span-7 border-b border-neutral-200">
                {STEPS.map((step, i) => {
                    const isActive = i === active;
                    const isLast = i === STEPS.length - 1;
                    return (
                        <li
                            key={step.num}
                            ref={(el) => {
                                itemRefs.current[i] = el;
                            }}
                            data-index={i}
                            className="grid grid-cols-12 gap-4 border-t border-neutral-200 py-10 sm:py-14"
                        >
                            <span
                                className={`col-span-2 pt-3 font-mono text-xs font-semibold tabular-nums transition-colors duration-500 ${
                                    isActive ? (isLast ? "text-emerald-600" : "text-neutral-950") : "text-neutral-300"
                                }`}
                            >
                                {step.num}
                            </span>
                            <div className="col-span-10 space-y-3">
                                <h3
                                    className={`text-[32px] sm:text-5xl font-semibold tracking-[-0.04em] leading-[1.05] transition-colors duration-500 ${
                                        isActive ? "text-neutral-950" : "text-neutral-300"
                                    }`}
                                >
                                    {tr(step.title)}
                                </h3>
                                <p
                                    className={`text-base sm:text-lg leading-relaxed transition-colors duration-500 ${
                                        isActive ? "text-neutral-500" : "text-neutral-300"
                                    }`}
                                >
                                    {tr(step.text)}
                                </p>
                            </div>
                        </li>
                    );
                })}
            </ol>
        </section>
    );
}

// ============================================================
// СТРАНИЦА
// ============================================================
export default function WebDevPage() {
    const tr = useTr();

    return (
        <main className="max-w-[1544px] mx-auto px-5 sm:px-10 pt-28 pb-32 space-y-28 sm:space-y-40 bg-white text-neutral-900 font-sans overflow-x-clip">

            {/* 01 / НАПРАВЛЕНИЯ */}
            <section className="space-y-14 sm:space-y-20">
                <SectionHeader num="01" label="Наши направления" as="h1">
                    {tr("Разработка сайтов")}{" "}
                    <span className="block text-neutral-300">{tr("любого уровня сложности")}</span>
                </SectionHeader>

                <DirectionsCards />

                <Reveal delay={100}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[24px] border border-neutral-200/80 bg-neutral-50/70 p-5 sm:p-6">
                        <div className="flex items-start sm:items-center gap-4">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-100/70 text-amber-600 ring-1 ring-amber-200/60">
                                <Flame size={20} />
                            </span>
                            <p className="text-[15px] sm:text-base text-neutral-700 leading-relaxed">
                                {tr("Ускоренная разработка без очереди: лендинг — 3 дня, корпоративный — 7 дней, платформа — 14 дней")}
                            </p>
                        </div>
                        <span className="shrink-0 w-fit rounded-full bg-neutral-950 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white">
                            {tr("+20% К СТОИМОСТИ")}
                        </span>
                    </div>
                </Reveal>
            </section>

            {/* 02 / ПРЕИМУЩЕСТВА */}
            <section className="space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="02" label="Преимущества">
                        {tr("Что вы получаете")}{" "}
                        <span className="block text-neutral-300">{tr("вместе с сайтом")}</span>
                    </SectionHeader>
                </Reveal>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
                    {ADVANTAGES.map((item, i) => (
                        <Reveal key={item.title} delay={(i < 2 ? i : i - 2) * 100} className={item.span}>
                            <AdvantageCard item={item} />
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* 03 / ГАРАНТИИ */}
            <section className="space-y-14 sm:space-y-16">
                <Reveal>
                    <SectionHeader num="03" label="Наши гарантии" />
                </Reveal>

                <div className="border-b border-neutral-200">
                    {GUARANTEES.map(({ icon: Icon, lead, muted }, i) => (
                        <Reveal key={i}>
                            <div className="group grid grid-cols-12 gap-4 sm:gap-6 items-start border-t border-neutral-200 py-10 sm:py-14">
                                <p className="col-span-12 sm:col-span-10 text-[32px] sm:text-5xl lg:text-[64px] font-semibold tracking-[-0.045em] leading-[1.05] text-neutral-950">
                                    {tr(lead)}{" "}
                                    <span className="text-neutral-300 transition-colors duration-500 group-hover:text-neutral-500">
                                        {tr(muted)}
                                    </span>
                                </p>
                                <div className="hidden sm:flex col-span-2 justify-end pt-2">
                                    <span className={`flex h-14 w-14 items-center justify-center rounded-full border border-neutral-200 text-neutral-950 transition-all duration-500 ${EASE} group-hover:border-neutral-950 group-hover:bg-neutral-950 group-hover:text-white group-hover:-rotate-12`}>
                                        <Icon size={22} strokeWidth={1.8} />
                                    </span>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* 04 / ПРОЦЕСС */}
            <ProcessSection />

            {/* ФИНАЛЬНЫЙ CTA — компактный, без цветных свечений */}
            <Reveal>
                <section className="relative overflow-hidden rounded-[32px] bg-neutral-950 px-6 py-10 sm:px-12 sm:py-12 text-white">
                    <div aria-hidden className="absolute inset-0" style={gridLines("top right")} />

                    <div className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                        <div className="space-y-3 max-w-3xl">
                            <h2 className="text-[32px] sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.045em] leading-[1.02]">
                                {tr("Создадим сайт с гарантией по договору")}
                            </h2>
                            <p className="max-w-md text-neutral-400 text-[15px] sm:text-base leading-relaxed">
                                {tr("Фиксированная цена, передача 100% исходного кода и соблюдение сроков.")}
                            </p>
                        </div>

                        <Link
                            href="/contacts"
                            className="group inline-flex w-full sm:w-auto shrink-0 items-center justify-between sm:justify-center gap-4 rounded-full bg-white py-2 pl-7 pr-2 text-neutral-950 font-mono text-sm font-bold uppercase tracking-wider transition-all duration-300 hover:bg-neutral-100 active:scale-95"
                        >
                            <span>{tr("Обсудить разработку")}</span>
                            <span className={`flex h-11 w-11 items-center justify-center rounded-full bg-neutral-950 text-white transition-transform duration-500 ${EASE} group-hover:rotate-45`}>
                                <ArrowUpRight size={18} />
                            </span>
                        </Link>
                    </div>
                </section>
            </Reveal>

        </main>
    );
}