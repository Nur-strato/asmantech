"use client";

import React from "react";
import { useTranslations } from "next-intl";

type TrustedBrand = {
    id: string;
    logo: React.ReactNode;
};

/** Настоящий логотип из /public/images/partners */
function BrandImg({ src, alt, width, height, className }: { src: string; alt: string; width: number; height: number; className: string }) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" draggable={false} className={`w-auto max-w-none object-contain [filter:grayscale(1)_brightness(0.45)_contrast(1.8)] ${className}`} />;
}

const TRUSTED_BRANDS: TrustedBrand[] = [
    {
        id: "auca",
        logo: <BrandImg src="/images/partners/auca-wordmark.png" alt="American University of Central Asia" width={315} height={70} className="h-8 sm:h-9" />,
    },
    {
        id: "konurat",
        logo: (
            <div className="flex items-center gap-2.5 leading-none">
                <BrandImg src="/images/partners/konurat.png" alt="Konurat Construction" width={337} height={237} className="h-7 sm:h-8" />
                {/* Название уже в alt логотипа — текст рядом скрываем от экранных дикторов, чтобы не читалось дважды */}
                <span aria-hidden="true" className="flex flex-col leading-none text-content">
                    <span className="font-sans text-xs font-semibold uppercase leading-none tracking-[0.14em] sm:text-sm">Konurat</span>
                    <span className="mt-1 font-sans text-[8px] font-medium uppercase leading-none tracking-[0.2em] sm:text-[9px]">Construction</span>
                </span>
            </div>
        ),
    },
    {
        id: "playmatica",
        logo: (
            <div className="flex items-center gap-2 leading-none">
                <div className="w-5 h-5 rounded-md bg-ink flex items-center justify-center shrink-0">
                    <svg width="9" height="9" viewBox="0 0 24 24" fill="none">
                        <path d="M8 5V19L19 12L8 5Z" fill="#ffffff" />
                    </svg>
                </div>
                <span className="font-sans font-bold text-base sm:text-lg text-content tracking-tight leading-none inline-flex items-center">
                    Playmatica
                </span>
            </div>
        ),
    },
    {
        id: "concept-clinic",
        logo: <BrandImg src="/images/partners/concept-clinic.png" alt="Concept Clinic" width={209} height={72} className="h-9 sm:h-10" />,
    },
    {
        id: "knopka",
        logo: <BrandImg src="/images/partners/knopka.svg" alt="Knopka" width={120} height={28} className="h-6 sm:h-7" />,
    },
];

export function TrustedBy() {
    const t = useTranslations("TrustedBy");
    const loop = [...TRUSTED_BRANDS, ...TRUSTED_BRANDS];
    return (
        <section aria-label={t("ariaLabel")} className="select-none">
            <div className="mx-auto flex w-full max-w-[1320px] flex-col items-center gap-6 px-5 sm:px-8 lg:px-10">
                <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-home-subtle">{t("title")}</p>

                {/* Бегущая строка: список продублирован, чтобы лента шла без шва */}
                <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
                    <ul className="flex w-max animate-[home-marquee_38s_linear_infinite] items-center hover:[animation-play-state:paused] motion-reduce:animate-none">
                        {loop.map((brand, i) => (
                            <li
                                key={`${brand.id}-${i}`}
                                aria-hidden={i >= TRUSTED_BRANDS.length}
                                className="home-invert shrink-0 px-8 text-content opacity-80 transition-opacity duration-300 hover:opacity-100 sm:px-12"
                            >
                                {brand.logo}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

export default TrustedBy;
