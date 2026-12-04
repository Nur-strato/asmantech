"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, HeartHandshake, Landmark, Rocket, type LucideIcon } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useTr } from "@/i18n/tr";

type Tr = (text: string) => string;

const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";
const FOCUS =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-fg/60 focus-visible:ring-offset-2 focus-visible:ring-offset-home-sheet";

const KEYFRAMES = `
@keyframes of-reveal { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }
.of-reveal { animation: of-reveal .8s cubic-bezier(.16,1,.3,1) both; }
@keyframes of-in { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
.of-in { animation: of-in .7s cubic-bezier(.16,1,.3,1) both; }
@keyframes of-zoom { from { opacity: 0; transform: scale(1.06); } to { opacity: 1; transform: scale(1); } }
.of-zoom { animation: of-zoom 1s cubic-bezier(.16,1,.3,1) both; }
@media (prefers-reduced-motion: reduce) { .of-reveal, .of-in, .of-zoom { animation: none; } }
`;

const gridLines = (maskAt: string): React.CSSProperties => ({
    backgroundImage:
        "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
    backgroundSize: "44px 44px",
    maskImage: `radial-gradient(ellipse 90% 80% at ${maskAt}, black, transparent 75%)`,
    WebkitMaskImage: `radial-gradient(ellipse 90% 80% at ${maskAt}, black, transparent 75%)`,
});

const prefersReducedMotion = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Конец акции ребрендинга: 31 декабря 2026, 23:59 по местному времени посетителя */
const DEADLINE = new Date(2026, 11, 31, 23, 59, 59);

/* ═════════════════════ ДАННЫЕ ═════════════════════ */

/* Три вида скидок — они же вкладки */
const TABS = [
    { id: "rebranding", num: "01", name: "Акция ребрендинга", sub: "До 31 декабря 2026 года", stub: "Для новых заказов", prefix: "", figure: "−50%" },
    { id: "returning", num: "02", name: "Постоянный клиент", sub: "На все услуги", stub: "Для постоянных клиентов", prefix: "", figure: "−25%" },
    { id: "programs", num: "03", name: "Специальные программы", sub: "Стартапы, социальные проекты, госсектор", stub: "Условия под ваш проект", prefix: "до", figure: "−70%" },
] as const;
type TabId = (typeof TABS)[number]["id"];
type TabItem = (typeof TABS)[number];

/* 1. Акция ребрендинга */
type Service = { num: string; name: string; discount: string };

const REBRANDING_GROUPS: { id: string; title: string; services: Service[] }[] = [
    {
        id: "dev",
        title: "Разработка",
        services: [
            { num: "01", name: "Разработка сайтов", discount: "−50%" },
            { num: "02", name: "Мобильные приложения", discount: "−50%" },
            { num: "03", name: "3D Interactive", discount: "−50%" },
            { num: "04", name: "AI-чатботы", discount: "−50%" },
            { num: "05", name: "Аудит безопасности", discount: "−50%" },
            { num: "06", name: "SEO-оптимизация", discount: "−50%" },
        ],
    },
    {
        id: "infra",
        title: "Инфраструктурные услуги",
        services: [
            { num: "01", name: "Хостинг и сервер", discount: "−50%" },
            { num: "02", name: "Админ-панель", discount: "−50%" },
        ],
    },
];

/* 2. Постоянный клиент: три шага — по одной короткой строке, и три условия без пояснений */
const RETURNING_STEPS = [
    { title: "Сдаём проект", text: "Работа по ТЗ готова." },
    { title: "Подписываем акт", text: "Вы — постоянный клиент." },
    { title: "−25% на следующий заказ", text: "Фиксируем в договоре." },
];

const RETURNING_NOTES = ["Любая услуга", "Скидка не сгорает", "Не суммируется с другими акциями"];

/* 3. Специальные программы: всё видно сразу — без кликов и раскрытий */
type Program = {
    id: string;
    name: string;
    /** для кого — одной строкой */
    who: string;
    /** главное условие — крупно */
    terms: string;
    icon: LucideIcon;
    /** не больше трёх коротких пунктов */
    items: string[];
};

const SPECIAL_PROGRAMS: Program[] = [
    {
        id: "startup",
        name: "Стартапы",
        who: "Проекты на ранней стадии",
        terms: "Гибкая оплата",
        icon: Rocket,
        items: ["MVP по спеццене", "Оплата частями", "Бартер или партнёрство"],
    },
    {
        id: "social",
        name: "Социальные проекты",
        who: "Благотворительность, образование, экология",
        terms: "до −70%",
        icon: HeartHandshake,
        items: ["Скидка от 15 до 70%", "Размер — по пользе и масштабу"],
    },
    {
        id: "public",
        name: "Госсектор",
        who: "Цифровизация госорганов",
        terms: "Цена под ТЗ",
        icon: Landmark,
        items: ["Платформы и цифровые сервисы", "Автоматизация процессов", "КП под ваше задание"],
    },
];

/* ═════════════════════ ХУКИ ═════════════════════ */

/* Дней до конца акции. Считается только на клиенте, чтобы не было рассинхрона гидрации */
function useDaysLeft() {
    const [days, setDays] = useState<number | null>(null);
    useEffect(() => {
        const calc = () => setDays(Math.max(0, Math.ceil((DEADLINE.getTime() - Date.now()) / 86_400_000)));
        calc();
        const id = window.setInterval(calc, 60_000);
        return () => window.clearInterval(id);
    }, []);
    return days;
}

/* Срабатывает один раз при появлении на экране */
function useInView<T extends Element>(threshold = 0.3) {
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

/* Плавный счётчик от 0 до target */
function useCountUp(target: number, run: boolean, duration = 1400) {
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
            setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
            if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [run, target, duration]);
    return value;
}

function daysWord(n: number) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return "день";
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "дня";
    return "дней";
}

/* ═════════════════════ ОБЩИЕ ЭЛЕМЕНТЫ ═════════════════════ */

/* Шапка открытого раздела: название, описание + блок справа */
function PanelHead({ title, desc, tr, aside }: { title: string; desc?: string; tr: Tr; aside?: React.ReactNode }) {
    return (
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
            <div>
                <h2 className="text-[36px] sm:text-[52px] lg:text-[60px] font-semibold leading-[0.98] tracking-[-0.05em] text-home-fg">
                    {tr(title)}
                </h2>
                {desc && <p className="mt-4 max-w-[52ch] text-[17px] sm:text-[19px] leading-relaxed text-home-muted">{tr(desc)}</p>}
            </div>
            {aside}
        </div>
    );
}

/* Белая карточка с тёмной обводкой: крупная цифра + подпись */
function FactBox({ value, label, footer }: { value: React.ReactNode; label: React.ReactNode; footer?: React.ReactNode }) {
    return (
        <div className="w-full rounded-[22px] bg-home-sheet p-6 ring-[1.5px] ring-home-fg sm:w-[300px]">
            <div className="flex items-center gap-4">
                <span className="shrink-0 text-[56px] font-semibold leading-[0.85] tracking-[-0.05em] tabular-nums">{value}</span>
                <span className="min-w-0 text-[15px] font-semibold leading-snug text-home-fg">{label}</span>
            </div>
            {footer && <p className="mt-5 border-t border-home-line/10 pt-4 text-[14px] leading-snug text-home-muted">{footer}</p>}
        </div>
    );
}

/* Заголовок списка с тёмной линией */
function ListTitle({ children }: { children: React.ReactNode }) {
    return (
        <h3 className="border-b-[1.5px] border-home-fg pb-4 text-[17px] sm:text-[18px] font-semibold tracking-[-0.02em] text-home-fg">
            {children}
        </h3>
    );
}

/* ═════════════════════ КАРТОЧКА-ВКЛАДКА ═════════════════════ */

function TabCard({
                     tab,
                     on,
                     tr,
                     onSelect,
                     buttonRef,
                     focusable,
                 }: {
    tab: TabItem;
    on: boolean;
    tr: Tr;
    onSelect: () => void;
    buttonRef: (el: HTMLButtonElement | null) => void;
    focusable: boolean;
}) {
    /* Мягкий свет за курсором — как у карточек в Solutions */
    const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
    };

    return (
        <button
            ref={buttonRef}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={on}
            aria-controls={`panel-${tab.id}`}
            tabIndex={focusable ? 0 : -1}
            onClick={onSelect}
            onPointerMove={onMove}
            className={`group relative flex min-h-[300px] sm:min-h-[340px] flex-col overflow-hidden rounded-[30px] p-7 sm:p-8 text-left cursor-pointer [touch-action:manipulation] transition-[background-color,box-shadow,transform] duration-500 ${EASE} ${FOCUS} ${
                on
                    ? "bg-neutral-950 text-white shadow-[0_50px_100px_-50px_rgba(0,0,0,0.6)]"
                    : "bg-home-raised/80 text-home-fg ring-1 ring-home-line/[0.08] hover:-translate-y-1 hover:bg-home-sheet hover:ring-home-line/20 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.25)] motion-reduce:hover:translate-y-0"
            }`}
        >
            {/* Фон выбранной: сетка + фирменное свечение */}
            {on && (
                <>
                    <span aria-hidden className="pointer-events-none absolute inset-0" style={gridLines("85% 0%")} />
                    <span aria-hidden className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-white/[0.09] blur-[110px]" />
                </>
            )}
            <span
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                    background: `radial-gradient(360px circle at var(--x,50%) var(--y,50%), ${
                        on ? "rgba(255,255,255,0.06)" : "rgba(5,132,71,0.08)"
                    }, transparent 60%)`,
                }}
            />

            {/* Верх: номер + отметка выбора */}
            <span className="relative flex items-start justify-between gap-4">
                <span className={`font-mono text-[12px] tabular-nums ${on ? "text-home-muted" : "text-neutral-400"}`}>{tab.num}</span>
                <span
                    aria-hidden
                    className={`grid size-8 shrink-0 place-items-center rounded-full transition-all duration-500 ${EASE} ${
                        on ? "bg-white text-neutral-950" : "ring-1 ring-home-line/20 group-hover:ring-home-line/40"
                    }`}
                >
                    <Check size={16} strokeWidth={3} className={`transition-all duration-300 ${on ? "scale-100 opacity-100" : "scale-50 opacity-0"}`} />
                </span>
            </span>

            {/* Крупная цифра */}
            <span
                className={`relative mt-8 sm:mt-10 flex items-baseline gap-2 whitespace-nowrap text-[72px] sm:text-[84px] lg:text-[68px] xl:text-[84px] font-semibold leading-[0.85] tracking-[-0.06em] tabular-nums transition-colors duration-500 ${
                    on ? "text-white" : "text-home-fg"
                }`}
            >
                {tab.prefix && <span className="text-[24px] sm:text-[28px] font-medium tracking-[-0.02em]">{tr(tab.prefix)}</span>}
                {tr(tab.figure)}
            </span>

            {/* Низ: название + для кого */}
            <span className={`relative mt-auto block border-t pt-5 ${on ? "border-white/10" : "border-home-line/10"}`}>
                <span className="block text-[21px] sm:text-[24px] font-semibold leading-tight tracking-[-0.03em]">{tr(tab.name)}</span>
                <span className={`mt-1.5 block text-[15px] sm:text-[16px] leading-snug ${on ? "text-neutral-400" : "text-home-muted"}`}>
                    {tr(tab.sub)}
                </span>
            </span>
        </button>
    );
}

/* ═════════════════════ РАЗДЕЛ 1: АКЦИЯ РЕБРЕНДИНГА ═════════════════════ */

function Countdown({ tr }: { tr: Tr }) {
    const days = useDaysLeft();
    const [ref, inView] = useInView<HTMLDivElement>(0.3);
    const shown = useCountUp(days ?? 0, inView && days !== null);
    const ended = days === 0;

    return (
        <div ref={ref}>
            {days !== null && !ended && (
                <span className="sr-only">
                    {days} {tr(daysWord(days))} {tr("до конца акции")}
                </span>
            )}
            <FactBox
                value={
                    ended ? null : (
                        <span aria-hidden className={`text-home-fg transition-opacity duration-500 ${days === null ? "opacity-0" : "opacity-100"}`}>
                            {shown}
                        </span>
                    )
                }
                label={
                    ended ? (
                        <span className="text-[20px] tracking-[-0.03em]">{tr("Акция завершена")}</span>
                    ) : (
                        <span aria-hidden>
                            {tr(daysWord(days ?? 0))}
                            <br />
                            {tr("до конца акции")}
                        </span>
                    )
                }
                footer={tr("Последний день — 31 декабря 2026, 23:59")}
            />
        </div>
    );
}

function RebrandingSection({ tr }: { tr: Tr }) {
    return (
        <>
            <PanelHead
                title="Акция ребрендинга"
                desc="Лимитированная скидка в честь ребрендинга Asman Tech."
                tr={tr}
                aside={<Countdown tr={tr} />}
            />

            <div className="mt-12 grid gap-12 sm:mt-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
                {REBRANDING_GROUPS.map((group, gi) => (
                    <div key={group.id}>
                        <ListTitle>{tr(group.title)}</ListTitle>
                        <ul>
                            {group.services.map((s, i) => (
                                <li
                                    key={s.name}
                                    className="of-in group flex items-center gap-4 border-b border-home-line/10 py-5 sm:py-6"
                                    style={{ animationDelay: `${200 + gi * 200 + i * 60}ms` }}
                                >
                                    <span className="w-7 shrink-0 font-mono text-[11px] tabular-nums text-neutral-400">{s.num}</span>
                                    <span
                                        className={`min-w-0 flex-1 text-[17px] sm:text-[19px] font-medium leading-snug tracking-[-0.02em] text-home-fg transition-transform duration-500 ${EASE} group-hover:translate-x-1`}
                                    >
                                        {tr(s.name)}
                                    </span>
                                    <span className="shrink-0 text-[24px] sm:text-[30px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-home-fg">
                                        {tr(s.discount)}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </>
    );
}

/* ═════════════════════ РАЗДЕЛ 2: ПОСТОЯННЫЙ КЛИЕНТ ═════════════════════
   Одна мысль крупно (−25% на следующий проект), путь к скидке в три шага и условия одной строкой. */

function ReturningSection({ tr }: { tr: Tr }) {
    const [ref, inView] = useInView<HTMLOListElement>(0.3);

    return (
        <>
            <PanelHead
                title="Постоянный клиент"
                desc="Каждый следующий проект — на 25% дешевле."
                tr={tr}
                aside={
                    <FactBox
                        value={<span className="text-home-fg">{tr("−25%")}</span>}
                        label={
                            <>
                                {tr("на все")}
                                <br />
                                {tr("услуги")}
                            </>
                        }
                    />
                }
            />

            {/* Путь к скидке: линия «дорисовывается» от шага к шагу */}
            <ol ref={ref} className="mt-12 grid gap-8 sm:mt-16 md:grid-cols-3 md:gap-0">
                {RETURNING_STEPS.map((step, i) => {
                    const last = i === RETURNING_STEPS.length - 1;
                    return (
                        <li key={step.title} className="relative pl-16 md:pl-0 md:pr-10 md:pt-16">
                            {!last && (
                                <span
                                    aria-hidden="true"
                                    className="absolute left-5 top-12 h-[calc(100%-1rem)] w-px overflow-hidden bg-home-line/15 md:left-12 md:right-0 md:top-5 md:h-px md:w-auto"
                                >
                                    <span
                                        className={`absolute inset-0 origin-top bg-home-fg transition-transform duration-700 ${EASE} md:origin-left motion-reduce:transition-none ${
                                            inView ? "scale-y-100 md:scale-x-100" : "scale-y-0 md:scale-y-100 md:scale-x-0"
                                        }`}
                                        style={{ transitionDelay: inView ? `${500 + i * 400}ms` : "0ms" }}
                                    />
                                </span>
                            )}

                            <span
                                className={`absolute left-0 top-0 grid size-10 place-items-center rounded-full font-mono text-[13px] font-semibold tabular-nums transition-all duration-500 motion-reduce:transition-none ${
                                    last
                                        ? inView
                                            ? "bg-home-fg text-home-sheet shadow-[0_0_0_6px_rgb(var(--h-line)/0.08)]"
                                            : "bg-home-sheet text-home-subtle ring-1 ring-home-line/20"
                                        : "bg-home-sheet text-home-fg ring-[1.5px] ring-home-fg"
                                }`}
                                style={{ transitionDelay: inView ? `${300 + i * 400}ms` : "0ms" }}
                            >
                                {last ? <Check size={17} strokeWidth={2.5} aria-hidden="true" /> : `0${i + 1}`}
                            </span>

                            <h3 className="text-[20px] sm:text-[23px] font-semibold leading-tight tracking-[-0.03em] text-home-fg">{tr(step.title)}</h3>
                            <p className="mt-1.5 text-[16px] sm:text-[17px] leading-snug text-home-muted">{tr(step.text)}</p>
                        </li>
                    );
                })}
            </ol>

            {/* Условия — одной строкой */}
            <ul className="mt-12 flex flex-wrap gap-2 border-t border-home-line/10 pt-8 sm:mt-16">
                {RETURNING_NOTES.map((note) => (
                    <li
                        key={note}
                        className="flex items-center gap-2 rounded-full bg-home-raised px-4 py-2.5 text-[15px] font-medium text-home-fg ring-1 ring-home-line/[0.08]"
                    >
                        <Check size={16} strokeWidth={2.5} className="shrink-0" aria-hidden="true" />
                        {tr(note)}
                    </li>
                ))}
            </ul>
        </>
    );
}

/* ═════════════════════ РАЗДЕЛ 3: СПЕЦИАЛЬНЫЕ ПРОГРАММЫ ═════════════════════
   Три карточки рядом: для кого → главное условие крупно → 2–3 коротких пункта. Внизу — один призыв.
   Строки карточек выровнены общей сеткой (subgrid), чтобы крупные условия стояли на одной линии. */

function ProgramsSection({ tr }: { tr: Tr }) {
    return (
        <>
            <PanelHead title="Специальные программы" desc="Особые условия для стартапов, социальных и государственных проектов." tr={tr} />

            <ul className="mt-12 grid gap-3 sm:mt-16 sm:gap-4 md:grid-cols-3 md:grid-rows-[auto_auto_1fr]">
                {SPECIAL_PROGRAMS.map((p, i) => {
                    const Icon = p.icon;
                    return (
                        <li
                            key={p.id}
                            className="of-in flex flex-col rounded-[26px] bg-home-raised/80 p-6 ring-1 ring-home-line/[0.08] sm:p-7 md:row-span-3 md:grid md:grid-rows-subgrid md:gap-y-0"
                            style={{ animationDelay: `${150 + i * 90}ms` }}
                        >
                            <div className="flex items-start gap-3">
                                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-home-sheet text-home-fg ring-1 ring-home-line/10">
                                    <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                                </span>
                                <div className="min-w-0">
                                    <h3 className="text-[19px] sm:text-[20px] font-semibold leading-tight tracking-[-0.02em] text-home-fg">{tr(p.name)}</h3>
                                    <p className="mt-0.5 text-[14px] leading-snug text-home-muted">{tr(p.who)}</p>
                                </div>
                            </div>

                            <p className="mt-8 text-[34px] sm:text-[38px] font-semibold leading-none tracking-[-0.045em] text-home-fg">{tr(p.terms)}</p>

                            <ul className="mt-6 space-y-2.5 border-t border-home-line/10 pt-5">
                                {p.items.map((item) => (
                                    <li key={item} className="flex gap-2.5 text-[15px] sm:text-[16px] leading-snug text-home-fg">
                                        <Check size={16} strokeWidth={2.5} className="mt-[3px] shrink-0" aria-hidden="true" />
                                        {tr(item)}
                                    </li>
                                ))}
                            </ul>
                        </li>
                    );
                })}
            </ul>

            {/* Один понятный следующий шаг */}
            <div className="mt-8 flex flex-col gap-4 rounded-[26px] bg-home-sel p-6 text-home-sel-fg ring-1 ring-home-sel-line/15 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:p-7">
                <p className="text-[17px] sm:text-[19px] font-semibold leading-snug tracking-[-0.02em]">
                    {tr("Условия считаем под проект.")} <span className="text-neutral-400">{tr("Расскажите о задаче — предложим условия.")}</span>
                </p>
                <Link
                    href="/contacts"
                    className={`inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 text-[15px] font-semibold text-neutral-950 transition-transform duration-300 ${EASE} hover:-translate-y-0.5 ${FOCUS}`}
                >
                    {tr("Обсудить проект")}
                    <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
                </Link>
            </div>
        </>
    );
}

/* ═════════════════════ СТРАНИЦА ═════════════════════ */

export default function OffersPage() {
    const tr = useTr();
    const [active, setActive] = useState<TabId>("rebranding");
    const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
    const panelRef = useRef<HTMLElement>(null);
    const scrollOnOpen = useRef(false);

    /* Открываем раздел из ссылки: /offers#returning */
    useEffect(() => {
        const fromHash = window.location.hash.slice(1);
        if (TABS.some((t) => t.id === fromHash)) {
            scrollOnOpen.current = true;
            setActive(fromHash as TabId);
        }
    }, []);

    /* После выбора — плавно к открывшемуся разделу, если он ниже экрана */
    useEffect(() => {
        if (!scrollOnOpen.current) return;
        scrollOnOpen.current = false;
        const raf = requestAnimationFrame(() => {
            const el = panelRef.current;
            if (!el) return;
            if (el.getBoundingClientRect().top > window.innerHeight * 0.6) {
                el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
            }
        });
        return () => cancelAnimationFrame(raf);
    }, [active]);

    const select = (id: TabId, fromKeyboard = false) => {
        scrollOnOpen.current = !fromKeyboard;
        setActive(id);
        window.history.replaceState(null, "", `#${id}`);
        if (fromKeyboard) tabRefs.current[id]?.focus();
    };

    /* Стрелки переключают разделы, как в стандартных вкладках */
    const onKeyDown = (e: React.KeyboardEvent) => {
        const i = TABS.findIndex((t) => t.id === active);
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
            e.preventDefault();
            select(TABS[(i + 1) % TABS.length].id, true);
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
            e.preventDefault();
            select(TABS[(i - 1 + TABS.length) % TABS.length].id, true);
        }
    };

    return (
        <main className="mx-auto w-full max-w-[1412px] px-4 xs:px-5 md:px-8 pb-12 pt-28 sm:pt-32 text-home-fg">
            <style>{KEYFRAMES}</style>

            <div className="w-full rounded-[28px] sm:rounded-[44px] bg-home-sheet ring-1 ring-home-line/[0.06] p-5 xs:p-7 sm:p-12 md:p-16 shadow-[0_40px_100px_-50px_rgba(0,0,0,0.18)] space-y-12 sm:space-y-16">

                {/* ================= ШАПКА ================= */}
                <h1 className="text-[30px] min-[375px]:text-[34px] xs:text-[36px] sm:text-[56px] md:text-[64px] lg:text-[84px] xl:text-[96px] font-semibold leading-[0.92] tracking-[-0.055em] text-home-fg">
                    {tr("Спецпредложения")}
                </h1>

                {/* ================= ВЫБОР: 3 КАРТОЧКИ ================= */}
                <div
                    role="tablist"
                    aria-label={tr("Виды скидок")}
                    onKeyDown={onKeyDown}
                    className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3"
                >
                    {TABS.map((t) => (
                        <TabCard
                            key={t.id}
                            tab={t}
                            on={t.id === active}
                            tr={tr}
                            onSelect={() => select(t.id)}
                            focusable={t.id === active}
                            buttonRef={(el) => {
                                tabRefs.current[t.id] = el;
                            }}
                        />
                    ))}
                </div>

                {/* ================= ОТКРЫТЫЙ РАЗДЕЛ ================= */}
                <section
                    key={active}
                    ref={panelRef}
                    role="tabpanel"
                    id={`panel-${active}`}
                    aria-labelledby={`tab-${active}`}
                    tabIndex={-1}
                    className="of-reveal scroll-mt-28 sm:scroll-mt-32 border-t border-home-line/10 pt-12 sm:pt-16 focus-visible:outline-none"
                >
                    {active === "rebranding" && <RebrandingSection tr={tr} />}
                    {active === "returning" && <ReturningSection tr={tr} />}
                    {active === "programs" && <ProgramsSection tr={tr} />}
                </section>
            </div>
        </main>
    );
}
