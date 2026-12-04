"use client";

import { useLocale } from "next-intl";
import { halfPrice } from "@/components/ui/promo-price";
import { useTr } from "@/i18n/tr";

/* Цена в карточке услуги на главной: «от 15 000 сом» зачёркнуто → «−50% до 31 декабря» → «от 7 500 сом».
   Обычные карточки берут цвета темы главной (home-*), выделенная тёмная — всегда светлый текст.
   Карточка сама является ссылкой, поэтому внутри нет своей ссылки на «Акции».
   Когда акция закончится — уберите этот компонент из home/services.tsx. */
export function ServicePrice({ from, dark = false }: { from: string; dark?: boolean }) {
    const tr = useTr();
    const locale = useLocale();
    const price = `${tr("от")} ${from} ${tr("сом")}`;
    const half = halfPrice(price, locale);
    if (!half) return null;
    return (
        <span className="relative mt-auto block pt-7">
            <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                <span
                    className={`whitespace-nowrap text-[14px] font-medium tabular-nums line-through decoration-[1.5px] ${dark ? "text-neutral-500" : "text-home-subtle"}`}
                >
                    <span className="sr-only">{tr("Без скидки:")} </span>
                    {price}
                </span>
                <span className={`inline-flex items-center gap-1.5 whitespace-nowrap text-[12.5px] font-medium ${dark ? "text-neutral-400" : "text-home-muted"}`}>
                    <span
                        className={`rounded-full px-1.5 py-[3px] text-[11px] font-bold leading-none tabular-nums ${dark ? "bg-white text-neutral-950" : "bg-home-fg text-home-bg"}`}
                    >
                        −50%
                    </span>
                    {tr("до 31 декабря")}
                </span>
            </span>
            <span
                className={`mt-1.5 block whitespace-nowrap text-[24px] font-semibold leading-none tracking-[-0.03em] tabular-nums ${dark ? "text-white" : "text-home-fg"}`}
            >
                <span className="sr-only">{tr("Со скидкой:")} </span>
                {half}
            </span>
        </span>
    );
}
