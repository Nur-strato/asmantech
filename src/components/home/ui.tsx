import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

/*
 * Общие детали главной — корпоративный чёрно-белый стиль (по мотивам страницы «Акции»):
 * белый лист с мягкой тенью, крупные плотные заголовки, карточки neutral-50 с подъёмом при наведении,
 * выделенная чёрная карточка с сеткой, списки с тёмной линией-заголовком. Никаких цветных акцентов.
 * Цвета — токены home-* (меняются со светлой/тёмной темой).
 */

export const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";

export const CONTAINER = "mx-auto w-full max-w-[1412px] px-4 sm:px-5 md:px-8";

export const FOCUS =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-brand/70 focus-visible:ring-offset-2 focus-visible:ring-offset-home-sheet";

// Большой лист, внутри которого живёт раздел (как основная панель «Акций»)
export const SHEET =
    "rounded-[28px] bg-home-sheet p-5 ring-1 ring-home-line/[0.06] shadow-[0_40px_100px_-50px_rgba(0,0,0,0.18)] sm:rounded-[44px] sm:p-12 md:p-16";

// Обычная карточка на листе (как невыбранная вкладка «Акций»)
export const CARD = `rounded-[30px] bg-home-raised/80 ring-1 ring-home-line/[0.08] transition-[background-color,box-shadow,transform] duration-500 ${EASE} hover:-translate-y-1 hover:bg-home-sheet hover:ring-home-line/20 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.25)] motion-reduce:hover:translate-y-0`;

// Выделенная тёмная карточка (как выбранная вкладка) — тёмная в любой теме
export const DARK_CARD = "relative overflow-hidden rounded-[30px] bg-neutral-950 text-white ring-1 ring-white/[0.06] shadow-[0_50px_100px_-50px_rgba(0,0,0,0.6)]";

export const MONO_NUM = "font-mono text-[12px] tabular-nums text-home-subtle";

export const gridLines = (maskAt: string): CSSProperties => ({
    backgroundImage:
        "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
    backgroundSize: "44px 44px",
    maskImage: `radial-gradient(ellipse 90% 80% at ${maskAt}, black, transparent 75%)`,
    WebkitMaskImage: `radial-gradient(ellipse 90% 80% at ${maskAt}, black, transparent 75%)`,
});

// Фон выделенной карточки: сетка + мягкий нейтральный свет
export function DarkCardBackdrop({ at = "85% 0%" }: { at?: string }) {
    return (
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
            <span className="absolute inset-0" style={gridLines(at)} />
            <span className="absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-white/[0.09] blur-[110px]" />
        </span>
    );
}

// Шапка раздела: крупный заголовок + описание слева, блок справа (как PanelHead в «Акциях»)
export function PanelHead({ title, desc, aside }: { title: ReactNode; desc?: string; aside?: ReactNode }) {
    return (
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
            <div>
                <h2 className="text-balance text-[36px] font-semibold leading-[0.98] tracking-[-0.05em] text-home-fg sm:text-[52px] lg:text-[60px]">
                    {title}
                </h2>
                {desc && <p className="mt-4 max-w-[52ch] text-pretty text-[17px] leading-relaxed text-home-muted sm:text-[19px]">{desc}</p>}
            </div>
            {aside && <div className="justify-self-start lg:justify-self-end">{aside}</div>}
        </div>
    );
}

// Заголовок списка с тёмной линией
export function ListTitle({ children }: { children: ReactNode }) {
    return (
        <h3 className="border-b-[1.5px] border-home-fg pb-4 text-[17px] font-semibold tracking-[-0.02em] text-home-fg sm:text-[18px]">
            {children}
        </h3>
    );
}

// Главная кнопка — капсула с кругом-стрелкой
export function PrimaryButton({ href, children }: { href: string; children: ReactNode }) {
    return (
        <Link
            href={href}
            className={`group inline-flex h-[58px] items-center justify-between gap-5 rounded-full bg-home-btn pl-7 pr-1.5 text-[16px] font-semibold tracking-[-0.01em] text-home-btn-fg transition-[opacity,transform] duration-300 hover:opacity-90 active:scale-[0.98] ${FOCUS}`}
        >
            {children}
            <span
                className={`grid size-[46px] place-items-center rounded-full bg-home-btn-fg text-home-btn transition-transform duration-500 ${EASE} group-hover:rotate-45`}
            >
                <ArrowUpRight size={19} strokeWidth={2.2} aria-hidden="true" />
            </span>
        </Link>
    );
}

// Второстепенная кнопка — капсула с рамкой
export function GhostButton({ href, children }: { href: string; children: ReactNode }) {
    const cls = `inline-flex h-[58px] items-center justify-center rounded-full px-7 text-[16px] font-semibold tracking-[-0.01em] text-home-fg ring-1 ring-home-line/15 transition-[background-color,box-shadow] duration-300 hover:bg-home-raised hover:ring-home-line/30 ${FOCUS}`;
    if (href.startsWith("#")) {
        return (
            <a href={href} className={cls}>
                {children}
            </a>
        );
    }
    return (
        <Link href={href} className={cls}>
            {children}
        </Link>
    );
}

// Круг в правом верхнем углу карточки (как отметка выбора у вкладок «Акций»)
export function CornerCircle({ dark = false }: { dark?: boolean }) {
    return (
        <span
            aria-hidden="true"
            className={`grid size-8 shrink-0 place-items-center rounded-full transition-all duration-500 ${EASE} group-hover:rotate-45 ${
                dark ? "bg-white text-neutral-950" : "text-home-fg ring-1 ring-home-line/25 group-hover:bg-home-fg group-hover:text-home-sheet group-hover:ring-home-fg"
            }`}
        >
            <ArrowUpRight size={15} strokeWidth={2.4} />
        </span>
    );
}
