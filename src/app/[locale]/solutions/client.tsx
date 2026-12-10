"use client";

import React, { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import {
    Cpu,
    ArrowUpRight,
    Server,
    Globe,
    LayoutDashboard,
    Wrench,
    ShieldCheck,
} from "lucide-react";
import { SERVICES } from "@/data/services";
import { useTr } from "@/i18n/tr";

// Отложенная загрузка Three.js только при выборе 3D-направления (ускоряет First Load JS и Core Web Vitals)
const Real3DCanvas = dynamic(() => import("@/components/Real3DCanvas").then((m) => m.Real3DCanvas), { ssr: false });

const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";
const FOCUS =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/70 focus-visible:ring-offset-2";

const KEYFRAMES = `
@keyframes sol-zoom { from { opacity: 0; transform: scale(1.08); } to { opacity: 1; transform: scale(1); } }
@keyframes sol-up { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
@media (prefers-reduced-motion: reduce) { .sol-anim { animation: none !important; } }
`;

// Скидка −50% на все основные услуги, кроме 3D-дизайна
const getServiceDiscount = (item: { indexStr?: string; title?: string; id?: string }) => {
    const title = item.title?.toLowerCase() || "";
    const id = item.id?.toLowerCase() || "";

    if (id === "3d-design" || id.includes("3d") || title.includes("3d")) return null;
    return "−50%";
};

// 4 инфраструктурные услуги (−50% везде, кроме Domains)
const ADDITIONAL_SERVICES = [
    { indexStr: "01", title: "Hosting & Server", href: "/solutions/additional/hosting-server", icon: Server, badge: "−50%" },
    { indexStr: "02", title: "Domains", href: "/solutions/additional/domains", icon: Globe },
    { indexStr: "03", title: "Admin Panel", href: "/solutions/additional/admin-panel", icon: LayoutDashboard, badge: "−50%" },
    { indexStr: "04", title: "Technical Maintenance", href: "/solutions/additional/technical-maintenance", icon: Wrench, badge: "−50%" },
];

// Карточка с мягкой подсветкой за курсором
function GlowCard({
                      children,
                      className = "",
                      style,
                      href,
                  }: {
    children: React.ReactNode;
    className?: string;
    style?: React.CSSProperties;
    href: string;
}) {
    const ref = useRef<HTMLAnchorElement>(null);
    const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--x", `${e.clientX - r.left}px`);
        el.style.setProperty("--y", `${e.clientY - r.top}px`);
    };
    return (
        <Link ref={ref} href={href} onMouseMove={onMove} style={style} className={`group relative overflow-hidden ${className}`}>
            <span
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "radial-gradient(320px circle at var(--x) var(--y), rgba(5,132,71,0.08), transparent 60%)" }}
            />
            <span className="relative flex h-full flex-col justify-between">{children}</span>
        </Link>
    );
}

export default function Solutions() {
    const tr = useTr();
    const [activeId, setActiveId] = useState<string>("web-dev");

    const [isInfraVisible, setIsInfraVisible] = useState(false);
    const infraRef = useRef<HTMLDivElement>(null);
    const detailPanelRef = useRef<HTMLDivElement>(null);

    // Плавающая подложка активной строки
    const listRef = useRef<HTMLDivElement>(null);
    const rowRefs = useRef<Record<string, HTMLDivElement | null>>({});
    const [indicator, setIndicator] = useState({ top: 0, height: 0, ready: false });

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInfraVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.15 }
        );
        if (infraRef.current) observer.observe(infraRef.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const update = () => {
            const el = rowRefs.current[activeId];
            if (!el) return;
            setIndicator({ top: el.offsetTop, height: el.offsetHeight, ready: true });
        };
        update();
        const ro = new ResizeObserver(update);
        if (listRef.current) ro.observe(listRef.current);
        return () => ro.disconnect();
    }, [activeId]);

    const activeService = SERVICES.find((s) => s.id === activeId) || SERVICES[0];
    const ActiveIcon = activeService.icon;
    const activeDiscount = getServiceDiscount(activeService);

    const handleSecretAdminAccess = () => {
        window.location.href = "/admin";
    };

    const handleServiceSelect = (id: string) => {
        setActiveId(id);
        if (window.innerWidth < 1024 && detailPanelRef.current) {
            detailPanelRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
    };

    return (
        <main
            id="solutions"
            className="w-[94vw] sm:w-[90vw] lg:w-[81vw] lg:max-w-[81vw] mx-auto pt-24 sm:pt-36 pb-12 md:pb-20 scroll-mt-28 text-neutral-900 overflow-x-clip"
        >
            <style>{KEYFRAMES}</style>

            <div className="w-full rounded-[28px] sm:rounded-[44px] bg-white ring-1 ring-black/[0.05] p-5 xs:p-7 sm:p-12 md:p-16 shadow-[0_40px_100px_-50px_rgba(0,0,0,0.18)] space-y-14 sm:space-y-20">

                {/* ================= ШАПКА ================= */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
                    <div className="lg:col-span-8 space-y-6">
                        <div className="flex items-center gap-4">
                            <button
                                type="button"
                                onClick={handleSecretAdminAccess}
                                aria-label={tr("Engine Status")}
                                className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-950 text-white transition-transform active:scale-90 cursor-default focus:outline-none"
                            >
                                <Cpu size={16} strokeWidth={1.75} />
                            </button>
                            <span className="h-px w-12 bg-neutral-400" />
                            <span className="font-mono text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.22em] text-neutral-900">
                                {tr("DIGITAL ENGINEERING")}
                            </span>
                        </div>

                        <h1 className="text-[48px] xs:text-[56px] sm:text-7xl lg:text-[96px] font-semibold tracking-[-0.055em] leading-[0.92] text-neutral-950">
                            {tr("ASMAN TECH")}
                        </h1>
                    </div>

                    {/* Акция — редакционный блок без карточки */}
                    <div className="lg:col-span-4 border-t border-neutral-200 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10 lg:pb-1.5">
                        <div className="text-[56px] sm:text-[64px] lg:text-[72px] font-semibold leading-[0.9] tracking-[-0.055em] text-[#058447] tabular-nums">
                            {tr("−50%")}
                        </div>
                        <p className="mt-4 max-w-[300px] text-[15px] sm:text-[16px] leading-snug text-neutral-500">
                            {tr("Акции до 31 Декабря в честь ребрендинга")}
                        </p>
                    </div>
                </div>

                {/* ================= УСЛУГИ + ПАНЕЛЬ ================= */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

                    {/* Список направлений с плавающей подложкой */}
                    <div ref={listRef} className="relative lg:col-span-7">
                        <span
                            aria-hidden
                            className={`dark-keep dark-raised pointer-events-none absolute inset-x-0 top-0 rounded-[22px] bg-neutral-950 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.6)] transition-[transform,height,opacity] duration-500 ${EASE} motion-reduce:transition-none ${
                                indicator.ready ? "opacity-100" : "opacity-0"
                            }`}
                            style={{ transform: `translateY(${indicator.top}px)`, height: indicator.height }}
                        />

                        <div className="relative space-y-1">
                            {SERVICES.map((item) => {
                                const IconComponent = item.icon;
                                const isActive = activeId === item.id;
                                const discount = getServiceDiscount(item);

                                return (
                                    <div
                                        key={item.id}
                                        ref={(el) => {
                                            rowRefs.current[item.id] = el;
                                        }}
                                        className={`group relative flex w-full items-center gap-3 xs:gap-4 sm:gap-6 rounded-[22px] px-3 xs:px-4 sm:px-6 py-4 sm:py-5 text-left transition-colors duration-500 ${
                                            isActive ? "dark-keep text-white" : "text-neutral-900 hover:bg-neutral-50"
                                        }`}
                                    >
                                        <button
                                            type="button"
                                            onClick={() => handleServiceSelect(item.id)}
                                            aria-pressed={isActive}
                                            className={`flex min-w-0 flex-1 items-center gap-3 xs:gap-4 sm:gap-6 text-left cursor-pointer [touch-action:manipulation] rounded-xl ${FOCUS}`}
                                        >
                                            <span
                                                className={`hidden xs:block w-6 sm:w-7 shrink-0 font-mono text-[12px] tabular-nums transition-colors duration-500 ${
                                                    isActive ? "text-neutral-500" : "text-neutral-300"
                                                }`}
                                            >
                                                {tr(item.indexStr)}
                                            </span>

                                            <span
                                                className={`flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-2xl transition-colors duration-500 ${
                                                    isActive ? "bg-white/10 text-white" : "bg-neutral-100/80 text-neutral-600 group-hover:text-neutral-950"
                                                }`}
                                            >
                                                <IconComponent size={19} strokeWidth={1.7} />
                                            </span>

                                            <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1">
                                                <span className="text-[16px] xs:text-[17px] sm:text-[21px] font-medium tracking-[-0.02em] leading-tight">
                                                    {tr(item.title)}
                                                </span>
                                                {discount && (
                                                    <span
                                                        className={`rounded-full px-2 py-0.5 text-[11px] sm:text-[11.5px] font-bold tracking-tight leading-none tabular-nums transition-colors duration-500 ${
                                                            isActive ? "bg-emerald-400/15 text-emerald-300" : "bg-[#E7F8EE] text-[#058447]"
                                                        }`}
                                                    >
                                                        {tr(discount)}
                                                    </span>
                                                )}
                                            </span>
                                        </button>

                                        <Link
                                            href={`/solutions/${item.id}`}
                                            aria-label={tr(item.title)}
                                            className={`shrink-0 rounded-full p-1 transition-all duration-500 ${EASE} ${FOCUS} ${
                                                isActive
                                                    ? "text-white translate-x-0.5 -translate-y-0.5"
                                                    : "text-neutral-300 group-hover:text-neutral-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                            }`}
                                        >
                                            <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" />
                                        </Link>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Панель деталей */}
                    <div ref={detailPanelRef} className="lg:col-span-5 lg:sticky lg:top-28 w-full scroll-mt-24">
                        <div className="dark-keep dark-raised overflow-hidden rounded-[30px] bg-neutral-950 text-white shadow-[0_50px_100px_-50px_rgba(0,0,0,0.6)]">

                            {/* Медиа — без рамки, на всю ширину карточки */}
                            <div className="relative h-60 xs:h-64 sm:h-72 lg:h-[320px] overflow-hidden bg-neutral-900">
                                <div
                                    key={activeService.id}
                                    className="sol-anim absolute inset-0"
                                    style={{ animation: "sol-zoom 1.1s cubic-bezier(0.16,1,0.3,1)" }}
                                >
                                    {activeService.id === "3d-design" ? (
                                        <Real3DCanvas />
                                    ) : (
                                        <Image
                                            src={activeService.imageUrl}
                                            alt={activeService.title}
                                            fill
                                            priority
                                            className="object-cover"
                                            sizes="(max-width: 1024px) 100vw, 40vw"
                                        />
                                    )}
                                </div>

                                {/* Плавный переход картинки в тёмный фон */}
                                <div
                                    aria-hidden
                                    className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent"
                                />

                                <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-5">
                                    <span className="rounded-full bg-black/35 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-white/90 ring-1 ring-white/15 backdrop-blur-md">
                                        {tr(activeService.badge)}
                                    </span>
                                    {activeDiscount && (
                                        <span className="rounded-full bg-white px-2.5 py-1 text-[11.5px] font-bold tracking-tight text-[#058447] tabular-nums">
                                            {tr(activeDiscount)}
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Текст */}
                            <div
                                key={`${activeService.id}-text`}
                                className="sol-anim space-y-5 px-6 pb-6 pt-5 sm:px-8 sm:pb-8 sm:pt-6"
                                style={{ animation: "sol-up .7s cubic-bezier(0.16,1,0.3,1)" }}
                            >
                                <div className="flex items-center gap-3">
                                    <ActiveIcon size={20} strokeWidth={1.7} className="shrink-0 text-neutral-400" />
                                    <h2 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.03em] leading-tight">
                                        {tr(activeService.title)}
                                    </h2>
                                </div>

                                <p className="text-[15px] sm:text-[16px] leading-relaxed text-neutral-300">
                                    {tr(activeService.description)}
                                </p>

                                <p className="text-[13.5px] sm:text-[14px] leading-relaxed text-neutral-500">
                                    {tr(activeService.details)}
                                </p>

                                <div className="flex items-center gap-2.5 border-t border-white/[0.08] pt-5 font-mono text-[10px] sm:text-[10.5px] uppercase tracking-[0.2em] text-neutral-400">
                                    <ShieldCheck size={15} strokeWidth={1.75} className="shrink-0 text-neutral-300" />
                                    {tr("Guarantee for quality")}
                                </div>

                                <Link
                                    href={`/solutions/${activeService.id}`}
                                    className={`group flex w-full items-center justify-between gap-4 rounded-full bg-white py-2 pl-6 pr-2 text-neutral-950 text-[13px] sm:text-[14px] font-semibold tracking-tight transition-all duration-300 hover:bg-neutral-100 active:scale-[0.98] ${FOCUS} focus-visible:ring-offset-neutral-950`}
                                >
                                    <span>{tr("Подробнее")}</span>
                                    <span className={`flex h-10 w-10 items-center justify-center rounded-full bg-neutral-950 text-white transition-transform duration-500 ${EASE} group-hover:rotate-45`}>
                                        <ArrowUpRight size={17} />
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ================= ИНФРАСТРУКТУРА ================= */}
                <div
                    ref={infraRef}
                    className={`space-y-8 sm:space-y-10 transition-all duration-1000 ${EASE} ${
                        isInfraVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    }`}
                >
                    <div className="flex items-center gap-5">
                        <h2 className="shrink-0 text-[26px] sm:text-[34px] lg:text-[40px] font-semibold tracking-[-0.04em] leading-tight text-neutral-950">
                            {tr("Infrastructure Services")}
                        </h2>
                        <span className="h-px flex-1 bg-neutral-200" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
                        {ADDITIONAL_SERVICES.map((item, i) => {
                            const IconComponent = item.icon;
                            return (
                                <GlowCard
                                    key={item.indexStr}
                                    href={item.href}
                                    style={{ transitionDelay: isInfraVisible ? `${150 + i * 90}ms` : "0ms" }}
                                    className={`min-h-[160px] sm:min-h-[190px] rounded-[24px] bg-neutral-50/80 p-5 sm:p-6 ring-1 ring-neutral-200/70 transition-all duration-700 ${EASE} hover:-translate-y-1 hover:bg-white hover:ring-neutral-300 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.25)] active:scale-[0.99] [touch-action:manipulation] ${FOCUS} ${
                                        isInfraVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                                    }`}
                                >
                                    <span className="flex items-start justify-between gap-3">
                                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-neutral-600 ring-1 ring-neutral-200/80 transition-colors duration-500 group-hover:bg-neutral-950 group-hover:text-white group-hover:ring-neutral-950">
                                            <IconComponent size={19} strokeWidth={1.7} />
                                        </span>
                                        <span className="font-mono text-[28px] sm:text-[32px] font-medium leading-none tracking-[-0.04em] text-neutral-200 tabular-nums">
                                            {tr(item.indexStr)}
                                        </span>
                                    </span>

                                    <span className="flex items-end justify-between gap-3 pt-8">
                                        <span className="min-w-0 space-y-2">
                                            {item.badge && (
                                                <span className="inline-block rounded-full bg-[#E7F8EE] px-2 py-0.5 text-[11.5px] font-bold tracking-tight leading-none text-[#058447] tabular-nums">
                                                    {tr(item.badge)}
                                                </span>
                                            )}
                                            <span className="block text-[18px] sm:text-[20px] font-medium tracking-[-0.025em] leading-tight text-neutral-950">
                                                {tr(item.title)}
                                            </span>
                                        </span>
                                        <ArrowUpRight
                                            size={18}
                                            strokeWidth={1.75}
                                            className={`shrink-0 text-neutral-900 opacity-0 -translate-x-1 translate-y-1 transition-all duration-500 ${EASE} group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0`}
                                        />
                                    </span>
                                </GlowCard>
                            );
                        })}
                    </div>
                </div>

            </div>
        </main>
    );
}