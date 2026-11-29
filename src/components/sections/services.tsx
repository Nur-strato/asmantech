"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight, Plus } from "lucide-react";
import { useTranslations } from "next-intl";

const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";

interface ServiceItem {
    num: string;
    href: string;
    visualType: "bars" | "pyramid" | "sphere" | "waves" | "shield" | "radial";
}

const SERVICES: ServiceItem[] = [
    { num: "01", href: "/solutions/web-dev", visualType: "bars" },
    { num: "02", href: "/solutions/mobile-apps", visualType: "pyramid" },
    { num: "03", href: "/solutions/3d-design", visualType: "sphere" },
    { num: "04", href: "/solutions/ai-chatbots", visualType: "waves" },
    { num: "05", href: "/solutions/security-audit", visualType: "shield" },
    { num: "06", href: "/solutions/seo-opt", visualType: "radial" },
];

const GRID_BG: React.CSSProperties = {
    backgroundImage:
        "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
    backgroundSize: "56px 56px",
    maskImage: "radial-gradient(ellipse at 80% 50%, black 0%, transparent 65%)",
    WebkitMaskImage: "radial-gradient(ellipse at 80% 50%, black 0%, transparent 65%)",
};

const VISUAL_MASK: React.CSSProperties = {
    maskImage: "linear-gradient(to right, transparent 0%, black 35%)",
    WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 35%)",
};

export function Services() {
    const t = useTranslations("ServicesSection");
    const [openedSet, setOpenedSet] = useState<Set<number>>(new Set([0]));
    const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
    const sectionRef = useRef<HTMLElement | null>(null);

    const toggleCard = useCallback((index: number) => {
        setOpenedSet((prev) => {
            const updated = new Set(prev);
            if (updated.has(index)) {
                if (updated.size > 1) updated.delete(index);
            } else {
                updated.add(index);
            }
            return updated;
        });
    }, []);

    useEffect(() => {
        const isMobile = window.innerWidth < 768;
        const dynamicMargin = isMobile ? "-12% 0px -18% 0px" : "-25% 0px -35% 0px";
        const targetThreshold = isMobile ? 0.15 : 0.2;

        const observer = new IntersectionObserver(
            (entries) => {
                setOpenedSet((prev) => {
                    const updated = new Set(prev);
                    let changed = false;

                    entries.forEach((entry) => {
                        const index = Number(entry.target.getAttribute("data-index"));
                        if (isNaN(index)) return;

                        const rect = entry.boundingClientRect;

                        if (entry.intersectionRatio >= targetThreshold) {
                            if (!updated.has(index)) {
                                updated.add(index);
                                changed = true;
                            }
                        } else if (entry.intersectionRatio === 0 && rect.top > 0 && index !== 0) {
                            if (updated.has(index)) {
                                updated.delete(index);
                                changed = true;
                            }
                        }
                    });

                    return changed ? updated : prev;
                });
            },
            { root: null, rootMargin: dynamicMargin, threshold: [0, targetThreshold] }
        );

        itemRefs.current.forEach((el) => {
            if (el) observer.observe(el);
        });

        const sectionEl = sectionRef.current;
        let sectionObserver: IntersectionObserver | null = null;

        if (sectionEl) {
            sectionObserver = new IntersectionObserver(
                ([entry]) => {
                    if (!entry.isIntersecting && entry.boundingClientRect.top > 0) {
                        setOpenedSet(new Set([0]));
                    }
                },
                { root: null, threshold: 0 }
            );
            sectionObserver.observe(sectionEl);
        }

        return () => {
            observer.disconnect();
            if (sectionObserver) sectionObserver.disconnect();
        };
    }, []);

    const renderVisual = (type: ServiceItem["visualType"], isOpen: boolean) => (
        <div
            aria-hidden
            style={VISUAL_MASK}
            className={`pointer-events-none absolute inset-y-0 right-0 w-[70%] xs:w-[62%] sm:w-[56%] md:w-[50%] overflow-hidden select-none transform-gpu transition-[transform,opacity] duration-[1200ms] ${EASE} ${
                isOpen
                    ? "opacity-30 sm:opacity-100 translate-x-0 scale-100"
                    : "opacity-0 translate-x-12 scale-[0.96]"
            }`}
        >
            {type === "bars" && (
                <div className="flex h-full w-full justify-end">
                    <div className="h-full w-6 sm:w-12 border-l border-sky-400/15 bg-gradient-to-b from-transparent via-[#0066FF]/15 to-transparent" />
                    <div className="h-full w-6 sm:w-12 border-l border-sky-400/20 bg-gradient-to-b from-transparent via-[#0066FF]/25 to-transparent" />
                    <div className="h-full w-8 sm:w-12 border-l border-sky-400/25 bg-gradient-to-b from-transparent via-[#0284C7]/35 to-transparent" />
                    <div className="h-full w-8 sm:w-12 border-l border-sky-300/35 bg-gradient-to-b from-transparent via-[#38BDF8]/35 to-transparent" />
                    <div className="h-full w-10 sm:w-16 border-l border-sky-400/45 bg-gradient-to-b from-[#0B2545] via-[#0066FF]/45 to-[#07080C]" />
                </div>
            )}

            {type === "pyramid" && (
                <div className="relative flex h-full w-full items-center justify-end pr-2 sm:pr-6 lg:pr-12">
                    <svg viewBox="0 0 400 400" className="h-[250px] w-[250px] xs:h-[290px] xs:w-[290px] sm:h-[420px] sm:w-[420px]" fill="none">
                        <path d="M200 40 L370 360 L30 360 Z" fill="url(#blue-pyr-outer)" opacity="0.6" />
                        <path d="M200 110 L330 360 L70 360 Z" fill="url(#blue-pyr-mid)" opacity="0.8" />
                        <path d="M200 180 L290 360 L110 360 Z" fill="url(#blue-pyr-inner)" />
                        <path d="M200 250 L250 360 L150 360 Z" fill="#061224" />
                        <line x1="200" y1="40" x2="200" y2="360" stroke="#38BDF8" strokeWidth="1.4" strokeOpacity="0.6" />
                        <line x1="200" y1="40" x2="370" y2="360" stroke="#0066FF" strokeWidth="1.2" strokeOpacity="0.5" />
                        <line x1="200" y1="40" x2="30" y2="360" stroke="#0284C7" strokeWidth="1.2" strokeOpacity="0.5" />
                        <defs>
                            <linearGradient id="blue-pyr-outer" x1="200" y1="40" x2="200" y2="360" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#0B2545" />
                                <stop offset="1" stopColor="#040914" />
                            </linearGradient>
                            <linearGradient id="blue-pyr-mid" x1="200" y1="110" x2="200" y2="360" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#134E96" />
                                <stop offset="1" stopColor="#071836" />
                            </linearGradient>
                            <linearGradient id="blue-pyr-inner" x1="200" y1="180" x2="200" y2="360" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#0066FF" />
                                <stop offset="1" stopColor="#0B2545" />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>
            )}

            {type === "sphere" && (
                <div className="relative flex h-full w-full items-center justify-end pr-3 sm:pr-8 lg:pr-14">
                    <svg viewBox="0 0 320 320" className="h-56 w-56 xs:h-64 xs:w-64 sm:h-80 sm:w-80" fill="none">
                        <circle cx="160" cy="160" r="140" stroke="#0066FF" strokeWidth="1" strokeOpacity="0.22" strokeDasharray="4 4" />
                        <circle cx="160" cy="160" r="110" stroke="#0284C7" strokeWidth="1.1" strokeOpacity="0.35" />
                        <circle cx="160" cy="160" r="75" stroke="#38BDF8" strokeWidth="1.4" strokeOpacity="0.55" />
                        <circle cx="160" cy="160" r="40" fill="url(#sphere-core)" />
                        <line x1="20" y1="160" x2="300" y2="160" stroke="#38BDF8" strokeWidth="1" strokeOpacity="0.25" />
                        <line x1="160" y1="20" x2="160" y2="300" stroke="#38BDF8" strokeWidth="1" strokeOpacity="0.25" />
                        <defs>
                            <radialGradient id="sphere-core" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(160 160) rotate(90) scale(40)">
                                <stop stopColor="#38BDF8" />
                                <stop offset="0.6" stopColor="#0066FF" />
                                <stop offset="1" stopColor="#040914" />
                            </radialGradient>
                        </defs>
                    </svg>
                </div>
            )}

            {type === "waves" && (
                <div className="relative flex h-full w-full items-center justify-end pr-3 sm:pr-8 lg:pr-14">
                    <svg viewBox="0 0 320 320" className="h-56 w-56 xs:h-64 xs:w-64 sm:h-80 sm:w-80" fill="none">
                        <path d="M 40 180 Q 90 90, 160 160 T 280 140" stroke="#0066FF" strokeWidth="1.4" strokeOpacity="0.3" />
                        <path d="M 40 160 Q 100 80, 160 150 T 280 130" stroke="#0284C7" strokeWidth="1.6" strokeOpacity="0.45" />
                        <path d="M 40 140 Q 110 70, 160 140 T 280 120" stroke="#38BDF8" strokeWidth="2" strokeOpacity="0.7" />
                        <path d="M 40 120 Q 120 60, 160 130 T 280 110" stroke="#60A5FA" strokeWidth="1.5" strokeOpacity="0.45" />
                        <path d="M 40 100 Q 130 50, 160 120 T 280 100" stroke="#93C5FD" strokeWidth="1.1" strokeOpacity="0.28" />
                    </svg>
                </div>
            )}

            {type === "shield" && (
                <div className="relative flex h-full w-full items-center justify-end pr-3 sm:pr-8 lg:pr-14">
                    <svg viewBox="0 0 300 300" className="h-52 w-52 xs:h-60 xs:w-60 sm:h-72 sm:w-72" fill="none">
                        <path d="M150 30 L250 70 V160 C250 220 150 270 150 270 C150 270 50 220 50 160 V70 L150 30 Z" stroke="#0066FF" strokeWidth="1.4" strokeOpacity="0.35" fill="#0B2545" fillOpacity="0.3" />
                        <path d="M150 60 L220 90 V155 C220 200 150 235 150 235 C150 235 80 200 80 155 V90 L150 60 Z" stroke="#0284C7" strokeWidth="1.6" strokeOpacity="0.55" fill="#134E96" fillOpacity="0.4" />
                        <path d="M150 90 L190 110 V150 C190 180 150 205 150 205 C150 205 110 180 110 150 V110 L150 90 Z" stroke="#38BDF8" strokeWidth="1.8" strokeOpacity="0.75" fill="#0066FF" fillOpacity="0.5" />
                    </svg>
                </div>
            )}

            {type === "radial" && (
                <div className="relative flex h-full w-full items-center justify-end pr-3 sm:pr-8 lg:pr-14">
                    <svg viewBox="0 0 320 320" className="h-56 w-56 xs:h-64 xs:w-64 sm:h-80 sm:w-80" fill="none">
                        <circle cx="160" cy="160" r="130" stroke="#0066FF" strokeWidth="1.1" strokeOpacity="0.28" />
                        <circle cx="160" cy="160" r="95" stroke="#0284C7" strokeWidth="1.3" strokeOpacity="0.42" />
                        <circle cx="160" cy="160" r="60" stroke="#38BDF8" strokeWidth="1.6" strokeOpacity="0.65" />
                        <circle cx="160" cy="160" r="25" stroke="#60A5FA" strokeWidth="1.8" strokeOpacity="0.85" fill="#0066FF" fillOpacity="0.3" />
                        <line x1="30" y1="30" x2="290" y2="290" stroke="#38BDF8" strokeWidth="1" strokeOpacity="0.25" />
                        <line x1="290" y1="30" x2="30" y2="290" stroke="#38BDF8" strokeWidth="1" strokeOpacity="0.25" />
                    </svg>
                </div>
            )}
        </div>
    );

    return (
        <section ref={sectionRef} id="services" className="w-full py-14 sm:py-20 lg:py-32">
            <div className="space-y-3 sm:space-y-4 lg:space-y-5">
                {SERVICES.map((service, index) => {
                    const isOpen = openedSet.has(index);
                    const panelId = `service-panel-${service.num}`;

                    return (
                        <div
                            key={service.num}
                            data-index={index}
                            ref={(el) => {
                                itemRefs.current[index] = el;
                            }}
                            role="button"
                            tabIndex={0}
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            onClick={() => toggleCard(index)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                    e.preventDefault();
                                    toggleCard(index);
                                }
                            }}
                            className={`group relative overflow-hidden rounded-[26px] sm:rounded-[34px] lg:rounded-[40px] cursor-pointer select-none [touch-action:manipulation] transform-gpu transition-[background-color,box-shadow] duration-[1000ms] ${EASE} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60 focus-visible:ring-offset-2 ${
                                isOpen
                                    ? "bg-[#07080C] text-white shadow-[0_40px_90px_-40px_rgba(0,102,255,0.35)]"
                                    : "bg-[#F6F7F9] text-neutral-900 hover:bg-[#EFF1F4]"
                            }`}
                        >
                            {/* Рамка */}
                            <span
                                aria-hidden
                                className={`pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset transition-colors duration-700 ${
                                    isOpen ? "ring-white/[0.07]" : "ring-black/[0.05]"
                                }`}
                            />

                            {/* Сетка и свечение (только в открытом состоянии) */}
                            <span
                                aria-hidden
                                style={GRID_BG}
                                className={`pointer-events-none absolute inset-0 transition-opacity duration-[1200ms] ${isOpen ? "opacity-100" : "opacity-0"}`}
                            />
                            <span
                                aria-hidden
                                className={`pointer-events-none absolute -right-24 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[#0066FF]/20 blur-[120px] transition-opacity duration-[1200ms] ${
                                    isOpen ? "opacity-100" : "opacity-0"
                                }`}
                            />

                            {renderVisual(service.visualType, isOpen)}

                            <div className="relative z-10 p-6 xs:p-7 sm:p-11 lg:p-14">
                                {/* Шапка карточки */}
                                <div className="flex items-center gap-4 sm:gap-6">
                                    <span
                                        className={`w-7 sm:w-9 shrink-0 font-mono text-[12px] sm:text-[14px] tabular-nums transition-colors duration-700 ${
                                            isOpen ? "text-sky-400" : "text-neutral-400"
                                        }`}
                                    >
                                        {service.num}
                                    </span>

                                    <h3
                                        className={`flex-1 min-w-0 text-[21px] xs:text-[23px] sm:text-[38px] lg:text-[48px] font-semibold tracking-[-0.04em] leading-[1.08] transition-colors duration-700 ${
                                            isOpen ? "text-white" : "text-neutral-900"
                                        }`}
                                    >
                                        {t(`items.${service.num}.title`)}
                                    </h3>

                                    <span
                                        aria-hidden
                                        className={`flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full transition-all duration-700 ${EASE} ${
                                            isOpen
                                                ? "rotate-45 bg-white text-[#07080C]"
                                                : "bg-white text-neutral-500 ring-1 ring-black/[0.06] group-hover:text-neutral-900"
                                        }`}
                                    >
                                        <Plus size={18} strokeWidth={2} />
                                    </span>
                                </div>

                                {/* Раскрывающаяся часть */}
                                <div
                                    id={panelId}
                                    className={`grid transition-[grid-template-rows,opacity] duration-[1000ms] ${EASE} ${
                                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
                                    }`}
                                >
                                    <div className="overflow-hidden">
                                        <div
                                            className={`max-w-xl space-y-7 sm:space-y-9 pt-6 sm:pt-9 lg:pt-10 sm:pl-[60px] transform-gpu transition-all duration-[1000ms] delay-100 ${EASE} ${
                                                isOpen ? "translate-y-0 opacity-100 blur-0" : "translate-y-5 opacity-0 blur-[3px]"
                                            }`}
                                        >
                                            <p className="text-[14px] xs:text-[15px] sm:text-[17px] leading-[1.65] tracking-[-0.01em] text-neutral-400">
                                                {t(`items.${service.num}.description`)}
                                            </p>

                                            <Link
                                                href={service.href}
                                                onClick={(e) => e.stopPropagation()}
                                                tabIndex={isOpen ? 0 : -1}
                                                className={`group/link inline-flex items-center gap-4 rounded-full bg-white py-1.5 pl-5 pr-1.5 text-[13px] sm:text-[14px] font-semibold tracking-tight text-[#07080C] transition-colors duration-300 hover:bg-sky-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#07080C]`}
                                            >
                                                <span>{t("explore")}</span>
                                                <span className={`flex h-9 w-9 items-center justify-center rounded-full bg-[#07080C] text-white transition-transform duration-500 ${EASE} group-hover/link:rotate-45`}>
                                                    <ArrowUpRight size={16} strokeWidth={2.2} />
                                                </span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}