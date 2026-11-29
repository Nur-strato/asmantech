"use client";

import React from "react";
import { Handshake } from "lucide-react";
import { PARTNERS_DATA } from "@/data/partners";

export function Partners() {
    return (
        <section
            aria-label="Партнёры и клиенты"
            className="w-full py-16 sm:py-24 border-t border-neutral-200/70 select-none overflow-hidden"
        >
            <div className="max-w-[1412px] mx-auto px-4 xs:px-5 md:px-8">
                {/* Заголовок */}
                <div className="mb-10 sm:mb-14 space-y-5 sm:space-y-6">
                    <div className="flex items-center gap-3">
                        <Handshake size={14} strokeWidth={1.75} className="text-neutral-500" />
                        <span className="h-px w-8 bg-neutral-300" />
                        <span className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.3em] text-neutral-500">
                            TRUSTED NETWORK
                        </span>
                    </div>

                    <div className="flex items-end gap-6">
                        <h2 className="shrink-0 font-serif italic text-[38px] xs:text-[46px] sm:text-[60px] md:text-[72px] font-normal text-[#0A1A2F] tracking-[-0.04em] leading-[0.95]">
                            Партнёры и клиенты
                        </h2>
                        <span className="mb-3 hidden h-px flex-1 bg-neutral-200 md:block" />
                    </div>
                </div>
            </div>

            {/* Бесконечная лента */}
            <div className="relative w-full overflow-hidden marquee-mask">
                <div className="flex w-max marquee-track py-4 sm:py-6">
                    {[...PARTNERS_DATA, ...PARTNERS_DATA].map((partner, idx) => (
                        <div
                            key={`${partner.slug}-${idx}`}
                            aria-hidden={idx >= PARTNERS_DATA.length}
                            className="group relative mx-2 sm:mx-2.5 flex h-[200px] xs:h-[214px] sm:h-[236px] w-[148px] xs:w-[162px] sm:w-[180px] md:w-[196px] shrink-0 flex-col rounded-[22px] sm:rounded-[26px] bg-white p-4 sm:p-5 ring-1 ring-neutral-200/70 shadow-[0_1px_2px_rgba(10,26,47,0.03)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:ring-neutral-300 hover:shadow-[0_24px_50px_-24px_rgba(10,26,47,0.25)] cursor-default"
                        >
                            {/* Категория */}
                            <div className="flex min-w-0 items-center gap-1.5">
                                <span className="h-1 w-1 shrink-0 rounded-full bg-neutral-300 transition-colors duration-500 group-hover:bg-emerald-500" />
                                <span className="truncate font-mono text-[9.5px] xs:text-[10px] uppercase tracking-[0.12em] text-neutral-400">
                                    {partner.category}
                                </span>
                            </div>

                            {/* Логотип */}
                            <div className="flex flex-1 items-center justify-center">
                                <div className="pointer-events-none flex h-16 items-center justify-center scale-90 xs:scale-95 sm:scale-100 grayscale opacity-70 transition-all duration-500 group-hover:grayscale-0 group-hover:opacity-100">
                                    {partner.logo}
                                </div>
                            </div>

                            {/* Название */}
                            <div className="pointer-events-none min-w-0 border-t border-neutral-100 pt-3 text-center">
                                <p className="truncate font-sans text-[13px] xs:text-[14px] sm:text-[15px] font-semibold uppercase leading-none tracking-[0.02em] text-[#0A1A2F]">
                                    {partner.name}
                                </p>
                                {partner.subName && (
                                    <p className="mt-1.5 truncate font-mono text-[8.5px] xs:text-[9px] sm:text-[10px] uppercase leading-tight tracking-[0.18em] text-neutral-400">
                                        {partner.subName}
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                @keyframes marquee {
                    0% {
                        transform: translate3d(0, 0, 0);
                    }
                    100% {
                        transform: translate3d(-50%, 0, 0);
                    }
                }

                .marquee-mask {
                    -webkit-mask-image: linear-gradient(
                            to right,
                            transparent 0%,
                            black 12%,
                            black 88%,
                            transparent 100%
                    );
                    mask-image: linear-gradient(
                            to right,
                            transparent 0%,
                            black 12%,
                            black 88%,
                            transparent 100%
                    );
                }

                .marquee-track {
                    animation: marquee 40s linear infinite;
                    will-change: transform;
                    -webkit-backface-visibility: hidden;
                    backface-visibility: hidden;
                    transform: translate3d(0, 0, 0);
                }

                /* Пауза по наведению только на устройствах с мышью */
                @media (hover: hover) and (pointer: fine) {
                    .marquee-track:hover {
                        animation-play-state: paused;
                    }
                }

                /* Режим уменьшения движения */
                @media (prefers-reduced-motion: reduce) {
                    .marquee-track {
                        animation: none;
                        transform: none;
                    }
                    .marquee-mask {
                        overflow-x: auto;
                        -webkit-mask-image: none;
                        mask-image: none;
                    }
                }
            `}</style>
        </section>
    );
}

export default Partners;