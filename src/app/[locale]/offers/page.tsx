"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, HeartHandshake, Landmark, Rocket, type LucideIcon } from "lucide-react";
import { useTr } from "@/i18n/tr";

type Tr = (text: string) => string;

const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";
const FOCUS =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/70 focus-visible:ring-offset-2";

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
            { num: "05", name: "Audits", discount: "−50%" },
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

/* 2. Постоянный клиент */
const RETURNING_STEPS = [
    { title: "Завершаем проект", text: "Вы получаете готовый результат по ТЗ." },
    { title: "Подписываем акт приёмки", text: "С этого момента вы — наш постоянный клиент." },
    { title: "Следующий заказ — скидка 25%", text: "Скидка применяется к любой услуге и фиксируется в договоре." },
];

const RETURNING_NOTES = [
    { title: "На все услуги", text: "Разработка и инфраструктура." },
    { title: "Без ограничения по сроку", text: "Скидка не сгорает между проектами." },
    { title: "Не суммируется с акцией ребрендинга", text: "Применяется бо́льшая скидка." },
];

/* 3. Специальные программы */
type Program = {
    id: string;
    name: string;
    desc: string;
    terms: string;
    numeric: boolean;
    icon: LucideIcon;
    items: string[];
    conditions?: string[];
};

const SPECIAL_PROGRAMS: Program[] = [
    {
        id: "startup",
        name: "Программа для стартапов",
        desc: "Поддержка перспективных стартапов",
        terms: "Гибкое сотрудничество",
        numeric: false,
        icon: Rocket,
        items: [
            "Специальные цены на разработку.",
            "Гибкие условия оплаты.",
            "Бартер и взаимовыгодное партнёрство.",
            "Разработка MVP.",
        ],
    },
    {
        id: "social",
        name: "Социальная программа",
        desc: "Поддержка проектов с общественной пользой",
        terms: "Скидка до 70%",
        numeric: true,
        icon: HeartHandshake,
        items: [
            "Благотворительные инициативы.",
            "Образовательные проекты.",
            "Экологические инициативы.",
            "Социальные и инклюзивные проекты.",
        ],
        conditions: [
            "Скидка от 15% до 70%.",
            "Индивидуальная оценка проекта.",
            "Учитывается общественная польза и масштаб инициативы.",
        ],
    },
    {
        id: "public",
        name: "Программа для госсектора",
        desc: "Цифровизация государственного сектора",
        terms: "Индивидуальная цена",
        numeric: false,
        icon: Landmark,
        items: [
            "Разработка веб-платформ.",
            "Создание цифровых сервисов.",
            "Автоматизация процессов.",
            "Индивидуальная техническая разработка.",
        ],
        conditions: [
            "Индивидуальный расчёт стоимости.",
            "Оценка технического задания.",
            "Коммерческое предложение под проект.",
        ],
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
                <h2 className="text-[36px] sm:text-[52px] lg:text-[60px] font-semibold leading-[0.98] tracking-[-0.05em] text-neutral-950">
                    {tr(title)}
                </h2>
                {desc && <p className="mt-4 max-w-[52ch] text-[17px] sm:text-[19px] leading-relaxed text-neutral-500">{tr(desc)}</p>}
            </div>
            {aside}
        </div>
    );
}

/* Белая карточка с тёмной обводкой: крупная цифра + подпись */
function FactBox({ value, label, footer }: { value: React.ReactNode; label: React.ReactNode; footer?: React.ReactNode }) {
    return (
        <div className="w-full rounded-[22px] bg-white p-6 ring-[1.5px] ring-neutral-950 sm:w-[300px]">
            <div className="flex items-center gap-4">
                <span className="shrink-0 text-[56px] font-semibold leading-[0.85] tracking-[-0.05em] tabular-nums">{value}</span>
                <span className="min-w-0 text-[15px] font-semibold leading-snug text-neutral-950">{label}</span>
            </div>
            {footer && <p className="mt-5 border-t border-neutral-200 pt-4 text-[14px] leading-snug text-neutral-500">{footer}</p>}
        </div>
    );
}

/* Заголовок списка с тёмной линией */
function ListTitle({ children }: { children: React.ReactNode }) {
    return (
        <h3 className="border-b-[1.5px] border-neutral-950 pb-4 text-[17px] sm:text-[18px] font-semibold tracking-[-0.02em] text-neutral-950">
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
                    : "bg-neutral-50/80 text-neutral-950 ring-1 ring-neutral-200/70 hover:-translate-y-1 hover:bg-white hover:ring-neutral-300 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.25)] motion-reduce:hover:translate-y-0"
            }`}
        >
            {/* Фон выбранной: сетка + фирменное свечение */}
            {on && (
                <>
                    <span aria-hidden className="pointer-events-none absolute inset-0" style={gridLines("85% 0%")} />
                    <span aria-hidden className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-[#058447]/35 blur-[110px]" />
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
                <span className={`font-mono text-[12px] tabular-nums ${on ? "text-neutral-500" : "text-neutral-400"}`}>{tab.num}</span>
                <span
                    aria-hidden
                    className={`grid size-8 shrink-0 place-items-center rounded-full transition-all duration-500 ${EASE} ${
                        on ? "bg-white text-neutral-950" : "ring-1 ring-neutral-300 group-hover:ring-neutral-500"
                    }`}
                >
                    <Check size={16} strokeWidth={3} className={`transition-all duration-300 ${on ? "scale-100 opacity-100" : "scale-50 opacity-0"}`} />
                </span>
            </span>

            {/* Крупная цифра */}
            <span
                className={`relative mt-8 sm:mt-10 flex items-baseline gap-2 whitespace-nowrap text-[72px] sm:text-[84px] lg:text-[68px] xl:text-[84px] font-semibold leading-[0.85] tracking-[-0.06em] tabular-nums transition-colors duration-500 ${
                    on ? "text-white" : "text-neutral-950 group-hover:text-[#058447]"
                }`}
            >
                {tab.prefix && <span className="text-[24px] sm:text-[28px] font-medium tracking-[-0.02em]">{tr(tab.prefix)}</span>}
                {tr(tab.figure)}
            </span>

            {/* Низ: название + для кого */}
            <span className={`relative mt-auto block border-t pt-5 ${on ? "border-white/10" : "border-neutral-200"}`}>
                <span className="block text-[21px] sm:text-[24px] font-semibold leading-tight tracking-[-0.03em]">{tr(tab.name)}</span>
                <span className={`mt-1.5 block text-[15px] sm:text-[16px] leading-snug ${on ? "text-neutral-400" : "text-neutral-500"}`}>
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
                        <span aria-hidden className={`text-neutral-950 transition-opacity duration-500 ${days === null ? "opacity-0" : "opacity-100"}`}>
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
                                    className="of-in group flex items-center gap-4 border-b border-neutral-200 py-5 sm:py-6"
                                    style={{ animationDelay: `${200 + gi * 200 + i * 60}ms` }}
                                >
                                    <span className="w-7 shrink-0 font-mono text-[11px] tabular-nums text-neutral-400">{s.num}</span>
                                    <span
                                        className={`min-w-0 flex-1 text-[17px] sm:text-[19px] font-medium leading-snug tracking-[-0.02em] text-neutral-950 transition-transform duration-500 ${EASE} group-hover:translate-x-1`}
                                    >
                                        {tr(s.name)}
                                    </span>
                                    <span className="shrink-0 text-[24px] sm:text-[30px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-[#058447]">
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

/* ═════════════════════ РАЗДЕЛ 2: ПОСТОЯННЫЙ КЛИЕНТ ═════════════════════ */

function ReturningSection({ tr }: { tr: Tr }) {
    const [ref, inView] = useInView<HTMLOListElement>(0.3);

    return (
        <>
            <PanelHead
                title="Постоянный клиент"
                desc="Специальная скидка для существующих клиентов на следующий проект."
                tr={tr}
                aside={
                    <FactBox
                        value={<span className="text-[#058447]">{tr("−25%")}</span>}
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
            <div className="mt-12 sm:mt-16">
                <ListTitle>{tr("Как получить скидку")}</ListTitle>
                <ol ref={ref} className="mt-10 grid gap-10 md:grid-cols-3 md:gap-0">
                    {RETURNING_STEPS.map((step, i) => {
                        const last = i === RETURNING_STEPS.length - 1;
                        const delay = inView ? `${300 + i * 450}ms` : "0ms";
                        return (
                            <li key={step.title} className="relative pl-16 md:pl-0 md:pr-10 md:pt-16">
                                {!last && (
                                    <span
                                        aria-hidden="true"
                                        className="absolute left-5 top-12 h-[calc(100%-1rem)] w-px overflow-hidden bg-neutral-200 md:left-12 md:right-0 md:top-5 md:h-px md:w-auto"
                                    >
                                        <span
                                            className={`absolute inset-0 origin-top bg-[#058447] transition-transform duration-700 ${EASE} md:origin-left motion-reduce:transition-none ${
                                                inView ? "scale-y-100 md:scale-x-100" : "scale-y-0 md:scale-y-100 md:scale-x-0"
                                            }`}
                                            style={{ transitionDelay: inView ? `${600 + i * 450}ms` : "0ms" }}
                                        />
                                    </span>
                                )}

                                <span
                                    className={`absolute left-0 top-0 grid size-10 place-items-center rounded-full font-mono text-[13px] font-semibold tabular-nums transition-all duration-500 motion-reduce:transition-none ${
                                        last
                                            ? inView
                                                ? "bg-[#058447] text-white shadow-[0_0_0_6px_rgba(5,132,71,0.12)]"
                                                : "bg-white text-neutral-400 ring-1 ring-neutral-300"
                                            : inView
                                                ? "bg-white text-[#058447] ring-[1.5px] ring-[#058447]"
                                                : "bg-white text-neutral-950 ring-[1.5px] ring-neutral-950"
                                    }`}
                                    style={{ transitionDelay: delay }}
                                >
                                    {last ? <Check size={17} strokeWidth={2.5} aria-hidden="true" /> : `0${i + 1}`}
                                </span>

                                <h4
                                    className={`text-[20px] sm:text-[23px] font-semibold leading-tight tracking-[-0.03em] ${
                                        last ? "text-[#058447]" : "text-neutral-950"
                                    }`}
                                >
                                    {tr(step.title)}
                                </h4>
                                <p className="mt-2 max-w-[30ch] text-[16px] sm:text-[17px] leading-relaxed text-neutral-500">{tr(step.text)}</p>
                            </li>
                        );
                    })}
                </ol>
            </div>

            {/* Условия */}
            <div className="mt-12 sm:mt-16">
                <ListTitle>{tr("Условия")}</ListTitle>
                <ul className="grid md:grid-cols-3">
                    {RETURNING_NOTES.map((n, i) => (
                        <li
                            key={n.title}
                            className={`flex gap-3 border-b border-neutral-200 py-6 md:border-b-0 md:py-8 md:pr-8 ${i > 0 ? "md:border-l md:pl-8" : ""}`}
                        >
                            <Check size={20} strokeWidth={2.25} className="mt-0.5 shrink-0 text-[#058447]" aria-hidden="true" />
                            <div>
                                <p className="text-[18px] sm:text-[19px] font-semibold leading-tight tracking-[-0.02em] text-neutral-950">{tr(n.title)}</p>
                                <p className="mt-1.5 text-[16px] sm:text-[17px] leading-snug text-neutral-500">{tr(n.text)}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
}

/* ═════════════════════ РАЗДЕЛ 3: СПЕЦИАЛЬНЫЕ ПРОГРАММЫ ═════════════════════
   Как «Услуги» в Solutions: список слева с плавающей тёмной подложкой,
   справа — тёмная панель с условиями выбранной программы. */

function ProgramsSection({ tr }: { tr: Tr }) {
    const [activeId, setActiveId] = useState(SPECIAL_PROGRAMS[0].id);
    const active = SPECIAL_PROGRAMS.find((p) => p.id === activeId) ?? SPECIAL_PROGRAMS[0];
    const ActiveIcon = active.icon;

    const listRef = useRef<HTMLDivElement>(null);
    const rowRefs = useRef<Record<string, HTMLButtonElement | null>>({});
    const panelRef = useRef<HTMLDivElement>(null);
    const [indicator, setIndicator] = useState({ top: 0, height: 0, ready: false });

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

    const handleSelect = (id: string) => {
        setActiveId(id);
        if (window.innerWidth < 1024 && panelRef.current) {
            panelRef.current.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "nearest" });
        }
    };

    return (
        <>
            <PanelHead title="Специальные программы" desc="Выберите программу, чтобы увидеть условия." tr={tr} />

            <div className="mt-12 grid grid-cols-1 items-start gap-8 sm:mt-16 lg:grid-cols-12 lg:gap-12">
                {/* Список программ */}
                <div ref={listRef} className="relative lg:col-span-7">
                    <span
                        aria-hidden
                        className={`pointer-events-none absolute inset-x-0 top-0 rounded-[22px] bg-neutral-950 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.6)] transition-[transform,height,opacity] duration-500 ${EASE} motion-reduce:transition-none ${
                            indicator.ready ? "opacity-100" : "opacity-0"
                        }`}
                        style={{ transform: `translateY(${indicator.top}px)`, height: indicator.height }}
                    />

                    <div className="relative space-y-1">
                        {SPECIAL_PROGRAMS.map((p, i) => {
                            const Icon = p.icon;
                            const isActive = p.id === activeId;
                            return (
                                <button
                                    key={p.id}
                                    ref={(el) => {
                                        rowRefs.current[p.id] = el;
                                    }}
                                    type="button"
                                    onClick={() => handleSelect(p.id)}
                                    aria-pressed={isActive}
                                    className={`group relative flex w-full items-center gap-3 xs:gap-4 sm:gap-6 rounded-[22px] px-3 xs:px-4 sm:px-6 py-5 sm:py-6 text-left transition-colors duration-500 cursor-pointer [touch-action:manipulation] ${FOCUS} ${
                                        isActive ? "text-white" : "text-neutral-900 hover:bg-neutral-50"
                                    }`}
                                >
                                    <span
                                        className={`hidden xs:block w-6 sm:w-7 shrink-0 font-mono text-[12px] tabular-nums transition-colors duration-500 ${
                                            isActive ? "text-neutral-500" : "text-neutral-300"
                                        }`}
                                    >
                                        {`0${i + 1}`}
                                    </span>

                                    <span
                                        className={`flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl transition-colors duration-500 ${
                                            isActive ? "bg-white/10 text-white" : "bg-neutral-100/80 text-neutral-600 group-hover:text-neutral-950"
                                        }`}
                                    >
                                        <Icon size={20} strokeWidth={1.7} />
                                    </span>

                                    <span className="min-w-0 flex-1">
                                        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                            <span className="text-[17px] xs:text-[18px] sm:text-[22px] font-medium tracking-[-0.02em] leading-tight">
                                                {tr(p.name)}
                                            </span>
                                            {p.numeric && (
                                                <span
                                                    className={`rounded-full px-2 py-0.5 text-[11px] sm:text-[11.5px] font-bold tracking-tight leading-none tabular-nums transition-colors duration-500 ${
                                                        isActive ? "bg-emerald-400/15 text-emerald-300" : "bg-[#E7F8EE] text-[#058447]"
                                                    }`}
                                                >
                                                    {tr("до −70%")}
                                                </span>
                                            )}
                                        </span>
                                        <span
                                            className={`mt-1 block text-[14px] sm:text-[15px] leading-snug transition-colors duration-500 ${
                                                isActive ? "text-neutral-400" : "text-neutral-500"
                                            }`}
                                        >
                                            {tr(p.desc)}
                                        </span>
                                    </span>

                                    <ArrowUpRight
                                        size={18}
                                        strokeWidth={1.75}
                                        className={`shrink-0 transition-all duration-500 ${EASE} ${
                                            isActive
                                                ? "text-white translate-x-0.5 -translate-y-0.5"
                                                : "text-neutral-300 group-hover:text-neutral-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                        }`}
                                    />
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Тёмная панель выбранной программы */}
                <div ref={panelRef} className="w-full scroll-mt-24 lg:sticky lg:top-28 lg:col-span-5">
                    <div className="overflow-hidden rounded-[30px] bg-neutral-950 text-white shadow-[0_50px_100px_-50px_rgba(0,0,0,0.6)]">
                        {/* Верх: условия крупно */}
                        <div className="relative overflow-hidden px-6 pb-7 pt-16 sm:px-8 sm:pb-8">
                            <span aria-hidden className="pointer-events-none absolute inset-0" style={gridLines("85% 0%")} />
                            <span aria-hidden className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-[#058447]/35 blur-[110px]" />

                            <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-5">
                                <span className="rounded-full bg-black/35 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-white/90 ring-1 ring-white/15 backdrop-blur-md">
                                    {tr("Условия")}
                                </span>
                                <ActiveIcon size={18} strokeWidth={1.7} className="text-neutral-400" aria-hidden="true" />
                            </div>

                            <p
                                key={`${active.id}-terms`}
                                className={`of-zoom relative mt-4 text-[38px] sm:text-[46px] font-semibold leading-[0.98] tracking-[-0.05em] ${
                                    active.numeric ? "text-emerald-400" : "text-white"
                                }`}
                            >
                                {tr(active.terms)}
                            </p>
                        </div>

                        {/* Низ: что входит + условия */}
                        <div key={`${active.id}-body`} className="of-in space-y-6 border-t border-white/[0.08] px-6 pb-7 pt-6 sm:px-8 sm:pb-8">
                            <div>
                                <h3 className="text-[22px] sm:text-[26px] font-semibold leading-tight tracking-[-0.03em]">{tr(active.name)}</h3>
                                <p className="mt-1.5 text-[15px] sm:text-[16px] text-neutral-400">{tr(active.desc)}</p>
                            </div>

                            <ul className="space-y-3">
                                {active.items.map((item) => (
                                    <li key={item} className="flex gap-3 text-[16px] sm:text-[17px] font-medium leading-snug text-neutral-200">
                                        <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-emerald-400/15 text-emerald-300">
                                            <Check size={13} strokeWidth={2.75} aria-hidden="true" />
                                        </span>
                                        <span>{tr(item)}</span>
                                    </li>
                                ))}
                            </ul>

                            {active.conditions && (
                                <div className="rounded-[20px] bg-white/[0.04] p-5 ring-1 ring-white/[0.08]">
                                    <h4 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-neutral-500">{tr("Условия")}</h4>
                                    <ul className="mt-3 space-y-2.5">
                                        {active.conditions.map((c) => (
                                            <li key={c} className="flex gap-2.5 text-[15px] sm:text-[16px] leading-snug text-neutral-300">
                                                <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
                                                <span>{tr(c)}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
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
        <main className="mx-auto w-full max-w-[1412px] px-4 xs:px-5 md:px-8 pb-28 pt-28 sm:pt-32 text-neutral-900">
            <style>{KEYFRAMES}</style>

            <div className="w-full rounded-[28px] sm:rounded-[44px] bg-white ring-1 ring-black/[0.05] p-5 xs:p-7 sm:p-12 md:p-16 shadow-[0_40px_100px_-50px_rgba(0,0,0,0.18)] space-y-12 sm:space-y-16">

                {/* ================= ШАПКА ================= */}
                <h1 className="text-[30px] min-[375px]:text-[34px] xs:text-[36px] sm:text-[56px] md:text-[64px] lg:text-[84px] xl:text-[96px] font-semibold leading-[0.92] tracking-[-0.055em] text-neutral-950">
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
                    className="of-reveal scroll-mt-28 sm:scroll-mt-32 border-t border-neutral-200 pt-12 sm:pt-16 focus-visible:outline-none"
                >
                    {active === "rebranding" && <RebrandingSection tr={tr} />}
                    {active === "returning" && <ReturningSection tr={tr} />}
                    {active === "programs" && <ProgramsSection tr={tr} />}
                </section>
            </div>
        </main>
    );
}
