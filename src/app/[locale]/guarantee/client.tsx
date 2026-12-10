"use client";

import React, { useEffect, useRef, useState } from "react";
import {
    ShieldCheck,
    Palette,
    Scale,
    Clock,
    CalendarCheck,
    KeyRound,
    Receipt,
    Check,
    type LucideIcon,
} from "lucide-react";
import { useTr } from "@/i18n/tr";

const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";

/* Ключевая мысль в описании — мягкий зелёный маркер (цвет плашек скидок) */
const HL_LIGHT =
    "hl-mark font-semibold text-neutral-950 bg-[linear-gradient(transparent_58%,#E7F8EE_58%)] [box-decoration-break:clone] [-webkit-box-decoration-break:clone]";
const HL_DARK =
    "font-semibold text-white bg-[linear-gradient(transparent_62%,rgba(52,211,153,0.28)_62%)] [box-decoration-break:clone] [-webkit-box-decoration-break:clone]";

type Variant = "hero" | "wide" | "speed" | "rights" | "default";

type GuaranteeItem = {
    id: string;
    indexStr: string;
    title: string;
    description: string; // **текст** — выделяется маркером
    icon: LucideIcon;
    variant: Variant;
    stat?: string;
};

const GUARANTEES: GuaranteeItem[] = [
    {
        id: "refund",
        indexStr: "01",
        title: "Полный возврат средств",
        description:
            "Мы гарантируем абсолютное качество всех продуктов. Если продукт окажется некачественным, мы сделаем **полный возврат средств**.",
        icon: ShieldCheck,
        variant: "hero",
    },
    {
        id: "design",
        indexStr: "02",
        title: "Передовой дизайн",
        description:
            "Каждый проект разрабатывается профессиональными дизайнерами с учётом мировых трендов и проходит **обязательную проверку качества** перед сдачей.",
        icon: Palette,
        variant: "default",
    },
    {
        id: "value",
        indexStr: "03",
        title: "Лучшее соотношение цены и качества",
        description:
            "Мы **субсидируем стоимость разработки**, чтобы сделать передовые технологии доступнее для бизнеса Кыргызстана и ускорить цифровизацию страны.",
        icon: Scale,
        variant: "default",
    },
    {
        id: "deadlines",
        indexStr: "04",
        title: "Соблюдение сроков",
        description:
            "Мы строго соблюдаем согласованные сроки. В случае задержки по нашей вине предоставляем **скидку 10% от стоимости проекта за каждый день просрочки**.",
        icon: Clock,
        variant: "default",
        stat: "−10% за каждый день просрочки",
    },
    {
        id: "speed",
        indexStr: "05",
        title: "Высокая скорость загрузки",
        description:
            "Все наши сайты набирают **не менее 90 из 100 баллов** по показателю производительности Google PageSpeed Insights.",
        icon: ShieldCheck,
        variant: "speed",
    },
    {
        id: "warranty",
        indexStr: "06",
        title: "365 дней гарантии",
        description:
            "Все наши разработки автоматически получают гарантию на **бесплатное исправление технических ошибок** в течение 365 дней.",
        icon: CalendarCheck,
        variant: "wide",
    },
    {
        id: "rights",
        indexStr: "07",
        title: "Полные права на продукт",
        description:
            "Передаём **исходный код, проектные материалы и доступы**. Исключительные права на результаты разработки переходят к клиенту в соответствии с договором.",
        icon: KeyRound,
        variant: "rights",
    },
    {
        id: "pricing",
        indexStr: "08",
        title: "Прозрачная стоимость",
        description:
            "**Стоимость фиксируется договором.** Любые дополнительные расходы, связанные с ошибками нашей оценки или недооценкой сложности работ, остаются на нашей стороне.",
        icon: Receipt,
        variant: "default",
        stat: "Цена фиксируется договором",
    },
];

const RIGHTS = ["Исходный код", "Проектные материалы", "Доступы"];

/* ------------------------------------------------------------------ */
/* Хелперы                                                             */
/* ------------------------------------------------------------------ */

// Счётчик 0 → target с ease-out; уважает prefers-reduced-motion
function useCountUp(target: number, start: boolean, duration = 1600) {
    const [value, setValue] = useState(0);
    useEffect(() => {
        if (!start) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setValue(target);
            return;
        }
        let raf = 0;
        const t0 = performance.now();
        const tick = (t: number) => {
            const p = Math.min((t - t0) / duration, 1);
            setValue(Math.round(target * (1 - Math.pow(1 - p, 4))));
            if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [start, target, duration]);
    return value;
}

// Число фиксированной ширины, чтобы при счёте ничего не прыгало
function CountNumber({ value, max, className = "" }: { value: number; max: number; className?: string }) {
    return (
        <span aria-hidden className={`relative inline-block tabular-nums ${className}`}>
            <span className="invisible">{max}</span>
            <span className="absolute inset-0 text-right">{value}</span>
        </span>
    );
}

// **текст** → маркер
function RichText({ text, hl }: { text: string; hl: string }) {
    return (
        <>
            {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
                i % 2 === 1 ? (
                    <strong key={i} className={hl}>
                        {part}
                    </strong>
                ) : (
                    <React.Fragment key={i}>{part}</React.Fragment>
                )
            )}
        </>
    );
}

// Карточка с мягкой подсветкой за курсором
function GlowCard({
                      children,
                      className = "",
                      glow = "rgba(5,132,71,0.07)",
                      decor,
                  }: {
    children: React.ReactNode;
    className?: string;
    glow?: string;
    decor?: React.ReactNode;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--x", `${e.clientX - r.left}px`);
        el.style.setProperty("--y", `${e.clientY - r.top}px`);
    };
    return (
        <div ref={ref} onMouseMove={onMove} className={`group relative h-full overflow-hidden ${className}`}>
            {decor}
            <span
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: `radial-gradient(420px circle at var(--x) var(--y), ${glow}, transparent 60%)` }}
            />
            <div className="relative flex h-full flex-col">{children}</div>
        </div>
    );
}

const LIGHT_CARD = `rounded-[30px] bg-neutral-50/80 p-8 sm:p-11 ring-1 ring-neutral-200/70 transition-[background-color,box-shadow] duration-500 ${EASE} hover:bg-white hover:ring-neutral-300 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.2)]`;

function IconTile({ icon: Icon }: { icon: LucideIcon }) {
    return (
        <span className="flex h-16 w-16 items-center justify-center rounded-[20px] bg-white text-neutral-700 ring-1 ring-neutral-200/80 transition-colors duration-500 group-hover:bg-neutral-950 group-hover:text-white group-hover:ring-neutral-950">
            <Icon size={27} strokeWidth={1.6} />
        </span>
    );
}

function IndexNum({ children }: { children: React.ReactNode }) {
    return (
        <span className="font-mono text-[36px] sm:text-[44px] font-medium leading-none tracking-[-0.04em] tabular-nums text-neutral-300">
            {children}
        </span>
    );
}

function StatChip({ children }: { children: React.ReactNode }) {
    return (
        <span className="inline-flex items-center rounded-full bg-[#E7F8EE] px-4 py-2 text-[15px] sm:text-[16px] font-semibold tracking-[-0.01em] leading-none text-[#058447] tabular-nums">
            {children}
        </span>
    );
}

function CardTitle({ children }: { children: React.ReactNode }) {
    return (
        <h3 className="text-[25px] sm:text-[30px] font-semibold tracking-[-0.035em] leading-[1.12] text-neutral-950">
            {children}
        </h3>
    );
}

function CardText({ text }: { text: string }) {
    return (
        <p className="max-w-[600px] text-[17px] sm:text-[18px] leading-[1.65] text-neutral-500">
            <RichText text={text} hl={HL_LIGHT} />
        </p>
    );
}

/* ------------------------------------------------------------------ */
/* Визуалы                                                             */
/* ------------------------------------------------------------------ */

// Кольцо PageSpeed 90+
function SpeedGauge({ visible }: { visible: boolean }) {
    return (
        <span className="relative flex h-[100px] w-[100px] items-center justify-center" role="img" aria-label="PageSpeed 90+ / 100">
            <svg viewBox="0 0 88 88" className="absolute inset-0 h-full w-full -rotate-90">
                <circle cx="44" cy="44" r="38" fill="none" strokeWidth="7" className="stroke-neutral-200" />
                <circle
                    cx="44"
                    cy="44"
                    r="38"
                    fill="none"
                    stroke="#058447"
                    strokeWidth="7"
                    strokeLinecap="round"
                    pathLength={100}
                    strokeDasharray="100"
                    strokeDashoffset={visible ? 10 : 100}
                    className={`transition-[stroke-dashoffset] duration-[1600ms] delay-300 ${EASE} motion-reduce:transition-none`}
                />
            </svg>
            <span className="text-[26px] font-semibold tracking-[-0.04em] tabular-nums text-neutral-950">90+</span>
        </span>
    );
}

// Лента из 12 месяцев гарантии
function YearStrip({ visible }: { visible: boolean }) {
    return (
        <div aria-hidden className="flex gap-1.5 sm:gap-2">
            {Array.from({ length: 12 }).map((_, i) => (
                <span key={i} className="relative h-12 sm:h-14 flex-1 overflow-hidden rounded-lg bg-neutral-200/70">
                    <span
                        className={`absolute inset-0 origin-bottom bg-[#058447] transition-transform duration-700 ${EASE} motion-reduce:transition-none`}
                        style={{
                            opacity: 1 - i * 0.04,
                            transform: visible ? "scaleY(1)" : "scaleY(0)",
                            transitionDelay: visible ? `${450 + i * 70}ms` : "0ms",
                        }}
                    />
                </span>
            ))}
        </div>
    );
}

/* ------------------------------------------------------------------ */
/* Карточки                                                            */
/* ------------------------------------------------------------------ */

// 01 — главная гарантия, на всю ширину
function HeroCard({ item, visible }: { item: GuaranteeItem; visible: boolean }) {
    const tr = useTr();
    const value = useCountUp(100, visible);

    return (
        <GlowCard
            glow="rgba(255,255,255,0.06)"
            className="rounded-[34px] bg-neutral-950 p-8 sm:p-12 lg:p-16 text-white shadow-[0_50px_100px_-50px_rgba(0,0,0,0.6)]"
            decor={
                <span
                    aria-hidden
                    className="pointer-events-none absolute -bottom-48 -left-32 h-[28rem] w-[28rem] rounded-full bg-[#058447]/30 blur-[120px]"
                />
            }
        >
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
                {/* Цифра */}
                <div className="lg:col-span-6 space-y-8">
                    <div className="flex items-center gap-4">
                        <span className="flex h-16 w-16 items-center justify-center rounded-[20px] bg-white text-neutral-950">
                            <item.icon size={27} strokeWidth={1.6} />
                        </span>
                        <span className="font-mono text-[13px] sm:text-[14px] uppercase tracking-[0.2em] text-white/70">
                            {tr(item.indexStr)} — {tr("Главная гарантия")}
                        </span>
                    </div>

                    <div className="flex items-start font-semibold leading-[0.8] tracking-[-0.065em]" aria-label="100%">
                        <CountNumber value={value} max={100} className="text-[112px] xs:text-[132px] sm:text-[170px] lg:text-[190px]" />
                        <span aria-hidden className="ml-2 mt-2 text-[52px] sm:text-[76px] lg:text-[84px] text-emerald-400">
                            %
                        </span>
                    </div>
                </div>

                {/* Текст */}
                <div className="lg:col-span-6 space-y-5 border-t border-white/10 pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-16 lg:pb-3">
                    <h3 className="text-[32px] sm:text-[44px] lg:text-[40px] xl:text-[44px] font-semibold tracking-[-0.04em] leading-[1.05]">
                        {tr(item.title)}
                    </h3>
                    <p className="max-w-[540px] text-[18px] sm:text-[20px] leading-[1.6] text-neutral-300">
                        <RichText text={tr(item.description)} hl={HL_DARK} />
                    </p>
                </div>
            </div>
        </GlowCard>
    );
}

// 06 — 365 дней, на всю ширину
function WarrantyCard({ item, visible }: { item: GuaranteeItem; visible: boolean }) {
    const tr = useTr();
    const days = useCountUp(365, visible, 1800);

    return (
        <GlowCard className={LIGHT_CARD}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
                <div className="lg:col-span-5 space-y-8">
                    <div className="flex items-start justify-between gap-4">
                        <IconTile icon={item.icon} />
                        <IndexNum>{tr(item.indexStr)}</IndexNum>
                    </div>
                    <div className="space-y-4">
                        <CardTitle>{tr(item.title)}</CardTitle>
                        <CardText text={tr(item.description)} />
                    </div>
                </div>

                <div className="lg:col-span-7 space-y-5">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1" aria-label={tr("365 дней")}>
                        <CountNumber
                            value={days}
                            max={365}
                            className="text-[88px] sm:text-[120px] font-semibold leading-[0.85] tracking-[-0.06em] text-neutral-950"
                        />
                        <span aria-hidden className="text-[21px] sm:text-[26px] font-medium tracking-[-0.02em] text-neutral-500">
                            {tr("дней бесплатных исправлений")}
                        </span>
                    </div>
                    <YearStrip visible={visible} />
                    <div className="flex justify-between text-[15px] sm:text-[16px] font-medium text-neutral-500">
                        <span>{tr("Сдача проекта")}</span>
                        <span>{tr("+12 месяцев")}</span>
                    </div>
                </div>
            </div>
        </GlowCard>
    );
}

// Обычная карточка (половина ширины)
function StandardCard({ item, visible }: { item: GuaranteeItem; visible: boolean }) {
    const tr = useTr();

    return (
        <GlowCard className={LIGHT_CARD}>
            <div className="flex items-start justify-between gap-4">
                {item.variant === "speed" ? <SpeedGauge visible={visible} /> : <IconTile icon={item.icon} />}
                <IndexNum>{tr(item.indexStr)}</IndexNum>
            </div>

            <div className="mt-auto space-y-4 pt-12 sm:pt-16">
                <CardTitle>{tr(item.title)}</CardTitle>
                <CardText text={tr(item.description)} />

                {item.stat && (
                    <div className="pt-2">
                        <StatChip>{tr(item.stat)}</StatChip>
                    </div>
                )}

                {item.variant === "rights" && (
                    <ul className="flex flex-wrap gap-2 pt-2">
                        {RIGHTS.map((r) => (
                            <li
                                key={r}
                                className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[15px] sm:text-[16px] font-medium text-neutral-800 ring-1 ring-neutral-200"
                            >
                                <Check size={17} strokeWidth={2.25} className="text-[#058447]" />
                                {tr(r)}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </GlowCard>
    );
}

/* ------------------------------------------------------------------ */
/* Секция                                                              */
/* ------------------------------------------------------------------ */

// Сетка 2 колонки: 01 и 06 — на всю ширину, остальные — по две в ряд
const SPAN: Record<Variant, string> = {
    hero: "md:col-span-2",
    wide: "md:col-span-2",
    speed: "",
    rights: "",
    default: "",
};

// Каждая карточка появляется сама, когда доходит до экрана
function RevealItem({ item, isRight }: { item: GuaranteeItem; isRight: boolean }) {
    const ref = useRef<HTMLLIElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.2 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        // Появление — на обёртке, чтобы задержка не тормозила hover самой карточки
        <li
            ref={ref}
            className={`${SPAN[item.variant]} transition-[opacity,transform] duration-1000 ${EASE} motion-reduce:transition-none ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            // небольшой сдвиг для правой карточки в ряду
            style={{ transitionDelay: visible && isRight ? "100ms" : "0ms" }}
        >
            {item.variant === "hero" ? (
                <HeroCard item={item} visible={visible} />
            ) : item.variant === "wide" ? (
                <WarrantyCard item={item} visible={visible} />
            ) : (
                <StandardCard item={item} visible={visible} />
            )}
        </li>
    );
}

export default function Guarantee() {
    const tr = useTr();

    return (
        <main
            id="guarantee"
            className="w-[94vw] sm:w-[90vw] lg:w-[81vw] lg:max-w-[81vw] mx-auto pt-28 sm:pt-32 pb-12 md:pb-20 scroll-mt-28 text-neutral-900 overflow-x-clip"
        >
            <div className="w-full rounded-[28px] sm:rounded-[44px] bg-white ring-1 ring-black/[0.05] p-5 xs:p-7 sm:p-12 md:p-16 lg:p-20 shadow-[0_40px_100px_-50px_rgba(0,0,0,0.18)] space-y-14 sm:space-y-24">

                {/* ================= ШАПКА ================= */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
                    <div className="lg:col-span-8 space-y-6">
                        <div className="flex items-center gap-4">
                            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-950 text-white">
                                <ShieldCheck size={18} strokeWidth={1.75} />
                            </span>
                            <span className="h-px w-12 bg-neutral-400" />
                            <span className="font-mono text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.22em] text-neutral-900">
                                {tr("QUALITY GUARANTEE")}
                            </span>
                        </div>

                        <h1 className="text-[56px] xs:text-[64px] sm:text-[80px] lg:text-[112px] font-semibold tracking-[-0.055em] leading-[0.92] text-neutral-950">
                            {tr("ГАРАНТИИ")}
                        </h1>
                    </div>

                    <div className="lg:col-span-4 border-t border-neutral-200 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10 lg:pb-2">
                        <p className="max-w-[360px] text-[19px] sm:text-[22px] leading-[1.45] tracking-[-0.01em] text-neutral-500">
                            <span className="font-semibold text-neutral-950">
                                <span className="text-[#058447]">8</span> {tr("гарантий,")}
                            </span>{" "}
                            {tr("которые защищают ваш проект на каждом этапе — от дизайна до поддержки.")}
                        </p>
                    </div>
                </div>

                {/* ================= КАРТОЧКИ ================= */}
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                    {(() => {
                        // 0 — левая колонка, 1 — правая (широкие карточки сбрасывают счёт)
                        let col = 0;
                        return GUARANTEES.map((item) => {
                            const isFull = Boolean(SPAN[item.variant]);
                            const isRight = !isFull && col === 1;
                            col = isFull ? 0 : (col + 1) % 2;
                            return <RevealItem key={item.id} item={item} isRight={isRight} />;
                        });
                    })()}
                </ul>

            </div>
        </main>
    );
}
