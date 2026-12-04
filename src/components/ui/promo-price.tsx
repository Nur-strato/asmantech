"use client";

/* ============================================================
   АКЦИЯ −50% ДО 31 ДЕКАБРЯ — общий вид цены в разделах «Решения» (кроме Domains).
   Сверху старая цена зачёркнута, ниже — «−50% до 31 декабря» и крупно новая цена.

   Новая цена считается сама: halfPrice() делит пополам каждое число в строке цены,
   уже переведённой на язык страницы («от 59 000 сом» → «от 29 500 сом», «15–45K» → «7.5–22.5K»).
   Когда акция закончится — уберите использование PromoPrice / PromoOldPrice и верните обычную цену.
   ============================================================ */

import React from "react";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useTr } from "@/i18n/tr";

const PROMO_UNTIL = "до 31 декабря";
const PROMO_FIGURE = "−50%";

/** Половина каждого числа в строке цены. null — если в строке нет чисел (например, «по запросу») */
export function halfPrice(text: string, locale: string): string | null {
    const en = locale === "en";
    // en: 59,000 (или 59 000) и 7.5;  ru/kg: 59 000 и 7,5
    const re = en ? /\d{1,3}(?:[, \u00A0]\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?/g : /\d{1,3}(?:[ \u00A0]\d{3})+(?:,\d+)?|\d+(?:,\d+)?/g;
    let found = false;
    const out = text.replace(re, (m) => {
        found = true;
        const n = Number(en ? m.replace(/[, \u00A0]/g, "") : m.replace(/[ \u00A0]/g, "").replace(",", ".")) / 2;
        if (en) return n.toLocaleString("en-US", { maximumFractionDigits: 1 });
        const [int, frac] = String(Math.round(n * 10) / 10).split(".");
        const grouped = int.length > 3 ? int.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : int;
        return frac ? `${grouped},${frac}` : grouped;
    });
    return found ? out : null;
}

/** «−50% до 31 декабря». link — ссылка на «Акции» (нельзя внутри другой ссылки, тогда link={false}) */
export function PromoTag({ link = true, dark = false, className = "" }: { link?: boolean; dark?: boolean; className?: string }) {
    const tr = useTr();
    const inner = (
        <>
            <span
                className={`rounded-full px-1.5 py-[3px] text-[11px] font-bold leading-none tabular-nums ${dark ? "bg-white text-neutral-950" : "bg-neutral-950 text-white"}`}
            >
                {PROMO_FIGURE}
            </span>
            {tr(PROMO_UNTIL)}
        </>
    );
    const base = `inline-flex items-center gap-1.5 whitespace-nowrap rounded-full text-[12.5px] font-medium ${dark ? "text-neutral-400" : "text-neutral-500"}`;
    if (!link) return <span className={`${base} ${className}`}>{inner}</span>;
    return (
        <Link
            href="/offers"
            className={`${base} transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                dark ? "hover:text-white focus-visible:ring-white/50 focus-visible:ring-offset-neutral-950" : "hover:text-neutral-950 focus-visible:ring-neutral-950/40"
            } ${className}`}
        >
            {inner}
        </Link>
    );
}

/** Старая цена — мелко и зачёркнуто. price — уже переведённая строка */
export function PromoOldPrice({ price, dark = false, className = "" }: { price: string; dark?: boolean; className?: string }) {
    const tr = useTr();
    return (
        <span
            className={`whitespace-nowrap text-[15px] font-medium tabular-nums line-through decoration-[1.5px] ${dark ? "text-neutral-500" : "text-neutral-400"} ${className}`}
        >
            <span className="sr-only">{tr("Без скидки:")} </span>
            {price}
        </span>
    );
}

/** Новая цена со скидкой. price — уже переведённая строка обычной цены */
export function PromoNewPrice({ price, dark = false, className = "" }: { price: string; dark?: boolean; className?: string }) {
    const tr = useTr();
    const locale = useLocale();
    const half = halfPrice(price, locale);
    if (!half) return null;
    return (
        <span className={`whitespace-nowrap font-semibold tabular-nums ${dark ? "text-white" : "text-neutral-950"} ${className}`}>
            <span className="sr-only">{tr("Со скидкой:")} </span>
            {half}
        </span>
    );
}

/** Блок под строкой «Цена / Срок»: «−50% до 31 декабря» и крупно новая цена */
export function PromoPrice({ price, link = true, className = "" }: { price: string; link?: boolean; className?: string }) {
    return (
        <div className={className}>
            <PromoTag link={link} />
            <PromoNewPrice price={price} className="mt-1.5 block text-[24px] leading-none tracking-[-0.03em] sm:text-[28px]" />
        </div>
    );
}

/** Крупная цена целиком (hero, тарифы): старая зачёркнута → «−50% до 31 декабря» → новая цена.
    newClassName — размер новой цены, как была у обычной */
export function PromoStack({
    price,
    newClassName = "text-[32px] leading-none tracking-[-0.04em]",
    dark = false,
    link = true,
    align = "start",
    className = "",
}: {
    price: string;
    newClassName?: string;
    dark?: boolean;
    link?: boolean;
    align?: "start" | "end";
    className?: string;
}) {
    return (
        <div className={`flex flex-col ${align === "end" ? "items-start sm:items-end" : "items-start"} ${className}`}>
            <PromoOldPrice price={price} dark={dark} />
            <PromoTag link={link} dark={dark} className="mt-2" />
            <PromoNewPrice price={price} dark={dark} className={`mt-2 ${newClassName}`} />
        </div>
    );
}
