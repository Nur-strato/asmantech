"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
    ArrowUpRight,
    Clock,
    X,
    Sparkles,
    CheckCircle2,
    Lock,
    Code2,
    Zap,
    Scale,
    ShieldAlert,
    Cpu,
} from "lucide-react";

const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";
const FOCUS =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0C12]";

// Плёночное зерно (SVG-шум)
const GRAIN =
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

type Tone = "blue" | "indigo" | "emerald" | "amber" | "purple" | "rose";
const TONES: Record<Tone, { text: string; chip: string; glow: string; line: string; solid: string }> = {
    blue: { text: "text-blue-400", chip: "bg-blue-500/15 ring-blue-400/30", glow: "rgba(59,130,246,0.18)", line: "from-transparent via-blue-400/80 to-transparent", solid: "bg-blue-500" },
    indigo: { text: "text-indigo-400", chip: "bg-indigo-500/15 ring-indigo-400/30", glow: "rgba(99,102,241,0.18)", line: "from-transparent via-indigo-400/80 to-transparent", solid: "bg-indigo-500" },
    emerald: { text: "text-emerald-400", chip: "bg-emerald-500/15 ring-emerald-400/30", glow: "rgba(16,185,129,0.16)", line: "from-transparent via-emerald-400/80 to-transparent", solid: "bg-emerald-500" },
    amber: { text: "text-amber-400", chip: "bg-amber-500/15 ring-amber-400/30", glow: "rgba(245,158,11,0.16)", line: "from-transparent via-amber-400/80 to-transparent", solid: "bg-amber-500" },
    purple: { text: "text-purple-400", chip: "bg-purple-500/15 ring-purple-400/30", glow: "rgba(168,85,247,0.16)", line: "from-transparent via-purple-400/80 to-transparent", solid: "bg-purple-500" },
    rose: { text: "text-rose-400", chip: "bg-rose-500/15 ring-rose-400/30", glow: "rgba(244,63,94,0.16)", line: "from-transparent via-rose-400/80 to-transparent", solid: "bg-rose-500" },
};

const STACK_GROUPS = [
    {
        icon: Sparkles,
        tone: "blue" as Tone,
        title: "Frontend и интерфейсы",
        text: "Серверные компоненты, строгая типизация и изолированные песочницы для предпросмотра без конфликтов скролла.",
        tags: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS"],
    },
    {
        icon: Zap,
        tone: "indigo" as Tone,
        title: "Backend, API и автоматизация",
        text: "Быстрые асинхронные микросервисы, оптимизированная база данных и интеграции CRM под ключ.",
        tags: ["Python", "FastAPI", "PostgreSQL", "Redis"],
    },
    {
        icon: Code2,
        tone: "emerald" as Tone,
        title: "ИИ-пайплайны и медиа",
        text: "Интеллектуальные ассистенты для обработки лидов и генеративные пайплайны.",
        tags: ["AI-ассистенты", "Python", "FFmpeg"],
    },
];

const TERMS = [
    { icon: Lock, tone: "emerald" as Tone, title: "Никаких предоплат до NDA и твёрдой сметы", text: "Работа начинается после подписания соглашения о конфиденциальности и утверждения фиксированной сметы." },
    { icon: ShieldAlert, tone: "emerald" as Tone, title: "100% качество. Или вернём всю сумму", text: "Если результат не соответствует утверждённому ТЗ и критериям приёмки, мы возвращаем оплату в полном объёме." },
    { icon: Clock, tone: "amber" as Tone, title: "Опоздали — платите меньше", text: "Проект на 3 дня позже — скидка 10%. Ещё на 3 дня позже — скидка уже 20%." },
    { icon: CheckCircle2, tone: "blue" as Tone, title: "Цена в договоре — окончательная", text: "Ошиблись в оценке или задача оказалась сложнее — все переработки оплачиваем мы, а не вы." },
    { icon: Zap, tone: "purple" as Tone, title: "Безусловная гарантия 45 дней", text: "Любые дефекты и отклонения от ТЗ устраняем вне очереди, в день обращения." },
    { icon: Code2, tone: "emerald" as Tone, title: "100% исходного кода и доступов", text: "После завершения работы передаём весь код и все доступы. Права на проект полностью ваши." },
];

/* ───────── Карточка: градиентная рамка, подсветка за курсором в цвет карточки ───────── */
function Card({ tone, children }: { tone: Tone; children: React.ReactNode }) {
    const t = TONES[tone];
    const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    return (
        <div
            onMouseMove={onMove}
            style={{ ["--tone-glow" as string]: t.glow } as React.CSSProperties}
            className={`group relative rounded-[32px] bg-gradient-to-b from-white/[0.16] via-white/[0.05] to-white/[0.02] p-px shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)] transition-all duration-700 ${EASE} hover:-translate-y-1 hover:shadow-[0_50px_100px_-40px_var(--tone-glow)]`}
        >
            <div className="relative flex h-full min-h-[560px] flex-col overflow-hidden rounded-[31px] bg-[#0A0C12]">
                {/* Подсветка за курсором */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: "radial-gradient(460px circle at var(--mx,50%) var(--my,50%), var(--tone-glow), transparent 60%)" }}
                />
                {/* Акцентная линия сверху */}
                <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 z-30 h-px bg-gradient-to-r ${t.line} opacity-0 transition-opacity duration-700 group-hover:opacity-100`}
                />

                <div className="relative z-10 flex flex-1 flex-col">{children}</div>

                {/* Зерно */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 opacity-[0.05] mix-blend-overlay"
                    style={{ backgroundImage: GRAIN }}
                />
            </div>
        </div>
    );
}

/* ───────── Нижняя часть карточки: заголовок + содержимое ───────── */
function CardBody({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div className="mt-auto space-y-5 p-7 pt-2 sm:p-9 sm:pt-2">
            <h3 className="text-[26px] font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-[30px]">{title}</h3>
            {children}
        </div>
    );
}

/* ───────── Кнопка «Подробнее» ───────── */
function MoreButton({ tone, onClick }: { tone: Tone; onClick: () => void }) {
    const t = TONES[tone];
    return (
        <button
            type="button"
            onClick={onClick}
            className={`group/btn inline-flex w-fit cursor-pointer items-center gap-4 rounded-full bg-white/[0.06] py-1.5 pl-6 pr-1.5 text-[14px] font-semibold text-white ring-1 ring-white/[0.12] backdrop-blur-md transition-all duration-300 hover:bg-white/[0.1] hover:ring-white/25 active:scale-[0.98] sm:text-[15px] ${FOCUS}`}
        >
            <span>Подробнее</span>
            <span className={`grid size-9 place-items-center rounded-full text-white transition-transform duration-500 ${EASE} group-hover/btn:rotate-45 ${t.solid}`}>
                <ArrowUpRight size={16} />
            </span>
        </button>
    );
}

/* ───────── Доступная модалка: фокус, Esc, клик по фону, блокировка скролла ───────── */
function Modal({
                   onClose,
                   titleId,
                   tone,
                   footer,
                   children,
               }: {
    onClose: () => void;
    titleId: string;
    tone: Tone;
    footer?: React.ReactNode;
    children: React.ReactNode;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const closeRef = useRef(onClose);
    closeRef.current = onClose;
    const t = TONES[tone];

    useEffect(() => {
        const prevFocus = document.activeElement as HTMLElement | null;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const root = ref.current;
        root?.querySelector<HTMLElement>("[data-autofocus]")?.focus();

        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") return closeRef.current();
            if (e.key !== "Tab" || !root) return;
            const f = root.querySelectorAll<HTMLElement>("a[href],button:not([disabled])");
            if (!f.length) return;
            const first = f[0];
            const last = f[f.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        };
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener("keydown", onKey);
            prevFocus?.focus();
        };
    }, []);

    return (
        <div
            data-lenis-prevent="true"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
            className="wu-fade fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-xl sm:p-6"
        >
            <div
                ref={ref}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className="wu-modal relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[32px] bg-[#0A0D14] text-white ring-1 ring-white/10 shadow-[0_60px_160px_-30px_rgba(0,0,0,0.95)]"
            >
                {/* Акцентная линия, свечение и зерно */}
                <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r ${t.line}`} />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{ backgroundImage: `radial-gradient(900px circle at 0% 0%, ${t.glow}, transparent 60%)` }}
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay"
                    style={{ backgroundImage: GRAIN }}
                />

                <button
                    type="button"
                    data-autofocus
                    onClick={onClose}
                    aria-label="Закрыть"
                    className={`group/close absolute right-4 top-4 z-20 grid size-11 cursor-pointer place-items-center rounded-full bg-white/[0.06] text-neutral-300 ring-1 ring-white/10 transition-all duration-300 hover:bg-white hover:text-[#0A0D14] active:scale-95 sm:right-6 sm:top-6 ${FOCUS}`}
                >
                    <X size={19} className={`transition-transform duration-500 ${EASE} group-hover/close:rotate-90`} />
                </button>

                <div className="relative min-h-0 flex-1 overflow-y-auto px-5 pb-8 pt-8 sm:px-12 sm:pb-12 sm:pt-12">
                    {children}
                </div>

                {footer && (
                    <div className="relative flex shrink-0 items-center justify-end border-t border-white/[0.08] bg-[#0A0D14]/90 px-5 py-5 backdrop-blur sm:px-12 sm:py-6">
                        {footer}
                    </div>
                )}
            </div>
        </div>
    );
}

function ModalHead({ icon: Icon, tone, id, title, sub }: { icon: React.ElementType; tone: Tone; id: string; title: string; sub: string }) {
    const t = TONES[tone];
    return (
        <div className="mb-8 flex flex-col gap-5 pr-14 sm:mb-12 sm:flex-row sm:items-center sm:gap-7">
            <div className={`grid size-16 shrink-0 place-items-center rounded-[20px] ring-1 sm:size-20 sm:rounded-[24px] ${t.chip} ${t.text}`}>
                <Icon size={30} strokeWidth={1.5} />
            </div>
            <div>
                <h3 id={id} className="font-serif text-4xl font-normal italic leading-[1.02] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
                    {title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-neutral-400 sm:text-lg">{sub}</p>
            </div>
        </div>
    );
}

/* ───────── Строка внутри единого блока: слева заголовок, справа описание ───────── */
function Row({ icon: Icon, tone, title, children }: { icon: React.ElementType; tone: Tone; title: string; children: React.ReactNode }) {
    const t = TONES[tone];
    return (
        <div className="grid gap-4 px-5 py-7 transition-colors duration-500 hover:bg-white/[0.02] sm:px-10 sm:py-9 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12">
            <div className="flex items-start gap-4">
                <div className={`grid size-11 shrink-0 place-items-center rounded-[14px] ring-1 ${t.chip} ${t.text}`}>
                    <Icon size={19} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h4 className="pt-1.5 text-[20px] font-semibold leading-snug tracking-[-0.02em] text-white sm:pt-1 sm:text-[22px]">{title}</h4>
            </div>
            <div className="md:pt-2">{children}</div>
        </div>
    );
}

const CLOSE_BTN = `cursor-pointer rounded-full bg-white px-8 py-3.5 text-[15px] font-semibold text-[#0A0D14] transition-all duration-300 hover:bg-neutral-200 active:scale-[0.98] ${FOCUS}`;

export function WhyUs() {
    const [stackOpen, setStackOpen] = useState(false);
    const [guaranteeOpen, setGuaranteeOpen] = useState(false);

    return (
        <div id="why-us" className="relative w-full text-white selection:bg-blue-600 selection:text-white">
            <style>{`
                .wu-scene{perspective:1100px}
                .wu-stack{--gap:30px;position:relative;width:190px;height:190px;transform-style:preserve-3d;transform:rotateX(62deg) rotateZ(-40deg)}
                .group:hover .wu-stack{--gap:62px}
                .wu-layer{position:absolute;inset:0;border-radius:22px;transform:translateZ(calc(var(--i)*var(--gap)));transition:transform .9s cubic-bezier(.16,1,.3,1);
                    background-image:linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px);background-size:24px 24px}
                @keyframes wu-ping{0%{transform:scale(.6);opacity:.7}100%{transform:scale(2.6);opacity:0}}
                @keyframes wu-fade{from{opacity:0}to{opacity:1}}
                @keyframes wu-pop{from{opacity:0;transform:translateY(20px) scale(.97)}to{opacity:1;transform:none}}
                @keyframes wu-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
                .wu-ping{animation:wu-ping 2.8s cubic-bezier(.2,.6,.3,1) infinite}
                .wu-fade{animation:wu-fade .3s ease-out}
                .wu-modal{animation:wu-pop .5s cubic-bezier(.16,1,.3,1)}
                .wu-float{animation:wu-float 6s ease-in-out infinite}
                @media (prefers-reduced-motion:reduce){.wu-layer{transition:none}.wu-ping,.wu-fade,.wu-modal,.wu-float{animation:none}}
            `}</style>

            {/* Фон: свечение и точечная сетка */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/3 h-[700px] w-[1200px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-950/25 blur-[180px]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_70%)]"
            />

            <div className="relative w-full space-y-10 sm:space-y-16">
                {/* ── Заголовок ── */}
                <div className="w-full border-b border-white/[0.08] pb-8 sm:pb-10">
                    <h2 className="font-serif text-[44px] font-normal italic leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-[84px]">
                        <span className="text-white">Why</span>{" "}
                        <span className="inline-block bg-gradient-to-b from-white/70 to-white/20 bg-clip-text pb-[0.06em] pr-[0.08em] text-transparent">
                            Asman Tech
                        </span>
                    </h2>
                </div>

                {/* ── Сетка из 3 карточек ── */}
                <div className="grid w-full grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                    {/* Карточка 1: 24/7 Priority Care */}
                    <Card tone="rose">
                        <div className="relative h-[300px] w-full shrink-0 overflow-hidden bg-[#0A0C12] [mask-image:linear-gradient(to_bottom,black_55%,transparent)] sm:h-[320px]">
                            <Image
                                src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1200&auto=format&fit=crop"
                                alt="Две руки тянутся друг к другу: прямая связь с командой"
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className={`scale-105 object-cover object-center opacity-70 mix-blend-screen contrast-125 transition-transform duration-[1200ms] ${EASE} group-hover:scale-110`}
                                unoptimized
                            />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0C12] via-transparent to-rose-950/25" />

                            {/* Точка контакта с волнами */}
                            <div className="pointer-events-none absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2">
                                <span className="wu-ping absolute -inset-3 rounded-full border border-rose-300/60" />
                                <span className="wu-ping absolute -inset-3 rounded-full border border-rose-300/40 [animation-delay:1.4s]" />
                                <span className="absolute -inset-4 rounded-full bg-rose-500/35 blur-xl" />
                                <span className="relative block size-2 rounded-full bg-white shadow-[0_0_18px_#fff]" />
                            </div>
                        </div>

                        <CardBody title="24/7 Priority Care">
                            <p className="text-[15px] leading-relaxed text-neutral-400 sm:text-base">
                                Прямой закрытый чат со старшими инженерами и основателями без посредников, тикетов и очередей. Мгновенное решение критических задач и поддержка вашего бизнеса 24/7.
                            </p>
                        </CardBody>
                    </Card>

                    {/* Карточка 2: Технологии 2026 */}
                    <Card tone="blue">
                        <div className="relative flex h-[300px] w-full shrink-0 items-center justify-center sm:h-[320px]" aria-hidden="true">
                            <div className="absolute bottom-12 h-10 w-44 rounded-full bg-blue-600/25 blur-2xl" />
                            <div className="wu-scene wu-float">
                                <div className="wu-stack">
                                    <div className="wu-layer border border-white/10 bg-[#0E1018]" style={{ ["--i" as string]: 0 }} />
                                    <div className="wu-layer border border-indigo-300/20 bg-[#14172A]" style={{ ["--i" as string]: 1 }} />
                                    <div
                                        className="wu-layer border border-blue-300/60 bg-gradient-to-br from-blue-600 via-indigo-600 to-blue-500 shadow-[0_0_50px_rgba(59,130,246,0.6)]"
                                        style={{ ["--i" as string]: 2 }}
                                    />
                                </div>
                            </div>
                        </div>

                        <CardBody title="Самые прорывные технологии 2026 года">
                            <MoreButton tone="blue" onClick={() => setStackOpen(true)} />
                        </CardBody>
                    </Card>

                    {/* Карточка 3: Гарантия */}
                    <Card tone="emerald">
                        <div className="relative h-[300px] w-full shrink-0 overflow-hidden bg-[#0A0C12] [mask-image:linear-gradient(to_bottom,black_55%,transparent)] sm:h-[320px]">
                            <Image
                                src="https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=1000&auto=format&fit=crop"
                                alt=""
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className={`object-cover object-center opacity-25 mix-blend-luminosity transition-transform duration-[1200ms] ${EASE} group-hover:scale-105`}
                                unoptimized
                            />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-emerald-950/30 via-transparent to-[#0A0C12]" />

                            <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
                                <span
                                    className={`inline-block bg-gradient-to-b from-emerald-200/80 via-emerald-400/30 to-transparent bg-clip-text pb-[0.06em] pr-[0.08em] font-serif text-[140px] italic leading-none tracking-[-0.05em] text-transparent transition-transform duration-[1200ms] sm:text-[170px] ${EASE} group-hover:scale-105`}
                                >
                                    100%
                                </span>
                            </div>
                        </div>

                        <CardBody title="Гарантия качества либо 100% возврат">
                            <MoreButton tone="emerald" onClick={() => setGuaranteeOpen(true)} />
                        </CardBody>
                    </Card>
                </div>
            </div>

            {/* ── Модалка: стек ── */}
            {stackOpen && (
                <Modal
                    onClose={() => setStackOpen(false)}
                    titleId="wu-stack-title"
                    tone="blue"
                    footer={
                        <button type="button" onClick={() => setStackOpen(false)} className={CLOSE_BTN}>
                            Закрыть
                        </button>
                    }
                >
                    <ModalHead icon={Cpu} tone="blue" id="wu-stack-title" title="Стек технологий 2026" sub="Архитектура высокой надёжности и масштабируемости" />
                    <div className="divide-y divide-white/[0.07] overflow-hidden rounded-[24px] bg-white/[0.02] ring-1 ring-white/[0.08]">
                        {STACK_GROUPS.map((g) => (
                            <Row key={g.title} icon={g.icon} tone={g.tone} title={g.title}>
                                <p className="text-base leading-relaxed text-neutral-300 sm:text-lg">{g.text}</p>
                                <div className="mt-5 flex flex-wrap gap-2">
                                    {g.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="rounded-full bg-white/[0.04] px-3.5 py-1.5 font-mono text-[12.5px] text-neutral-200 ring-1 ring-white/10"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </Row>
                        ))}
                    </div>
                </Modal>
            )}

            {/* ── Модалка: гарантия ── */}
            {guaranteeOpen && (
                <Modal
                    onClose={() => setGuaranteeOpen(false)}
                    titleId="wu-guarantee-title"
                    tone="emerald"
                    footer={
                        <button type="button" onClick={() => setGuaranteeOpen(false)} className={CLOSE_BTN}>
                            Закрыть
                        </button>
                    }
                >
                    <ModalHead icon={Scale} tone="emerald" id="wu-guarantee-title" title="Гарантийный протокол Asman Tech" sub="100% обязательств, зафиксированных юридически в договоре" />
                    <div className="divide-y divide-white/[0.07] overflow-hidden rounded-[24px] bg-white/[0.02] ring-1 ring-white/[0.08]">
                        {TERMS.map((term) => (
                            <Row key={term.title} icon={term.icon} tone={term.tone} title={term.title}>
                                <p className="text-base leading-relaxed text-neutral-300 sm:text-lg">{term.text}</p>
                            </Row>
                        ))}
                    </div>
                </Modal>
            )}
        </div>
    );
}

export default WhyUs;