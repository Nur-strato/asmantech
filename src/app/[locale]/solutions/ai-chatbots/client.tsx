"use client";

import { Link } from "@/i18n/navigation";
import { ArrowUpRight, Check, Clock, Repeat, TrendingUp } from "lucide-react";
import { useTr } from "@/i18n/tr";
import { PromoNewPrice, PromoOldPrice, PromoTag } from "@/components/ui/promo-price";
import { ChatWindow, ChatKeyframes, type ChannelId, type Msg } from "./chat-ui";
import { AI_BASE, AI_SERVICES } from "./chatbot-service";
import { AiConfigurator } from "./ai-configurator";
import {
    EASE,
    gridLines,
    useInView,
    Reveal,
    SectionHeader,
    ChannelLogo,
    AllInOneVisual,
    AdvantageCard,
    GuaranteeSection,
    FinalCta,
    type DirectionId,
    type Advantage,
    type VisualProps,
} from "./ai-shared";

// ============================================================
// ДАННЫЕ
// ============================================================
/* Адреса страниц услуг: /solutions/ai-chatbots/<slug>. Цены и тарифы — из AI_SERVICES */
/* All-in-One ищется по id "all-in-one": когда его добавят в AI_SERVICES, цена и адрес подтянутся сами */

const serviceOf = (id: DirectionId) => AI_SERVICES.find((x) => x.id === id || x.channel === id);
const hrefOf = (id: DirectionId) => `${AI_BASE}/${serviceOf(id)?.id ?? id}`;

interface DemoChat {
    channel: ChannelId;
    title: string;
    messages: Msg[];
}

interface ChatbotDirection {
    num: string;
    id: DirectionId;
    title: string;
    description: string;
    kind: string;
    glow: string;
    chat?: DemoChat; // у All-in-One чата нет — у него своя схема
    includes: string[];
    price?: { development: string; standard: string }; // если задана — важнее цены из AI_SERVICES
}

const DIRECTIONS: ChatbotDirection[] = [
    {
        num: "01",
        id: "whatsapp",
        title: "Для WhatsApp",
        description: "Отвечает клиентам в WhatsApp, принимает заказы и записывает на услуги.",
        kind: "AI-чатбот",
        glow: "bg-[#25D366]/30",
        chat: {
            channel: "whatsapp",
            title: "Ваша компания",
            messages: [
                { from: "user", text: "Есть доставка по городу?" },
                { from: "bot", text: "Да! Оформить заказ прямо здесь?" },
            ],
        },
        includes: [
            "Подключение через официальный WhatsApp Business API.",
            "Ответы на вопросы клиентов.",
            "Приём заказов.",
            "Запись на услуги.",
            "Передача диалога менеджеру.",
            "Интеграция с CRM.",
        ],
    },
    {
        num: "02",
        id: "instagram",
        title: "Для Instagram",
        description: "Отвечает в Direct и помогает не терять клиентов из соцсети.",
        kind: "AI-чатбот",
        glow: "bg-[#D62976]/30",
        chat: {
            channel: "instagram",
            title: "yourbrand",
            messages: [
                { from: "user", text: "Это платье есть в размере M?" },
                { from: "bot", text: "Да, есть! Оставьте номер — менеджер оформит заказ." },
            ],
        },
        includes: [
            "Ответы в Direct.",
            "Подбор товаров и услуг.",
            "Сбор заявок и контактов.",
            "Передача диалога менеджеру.",
            "Интеграция с CRM.",
            "Аналитика диалогов.",
        ],
    },
    {
        num: "03",
        id: "site",
        title: "Для сайта",
        description: "Онлайн-консультант на сайте: отвечает на вопросы, помогает выбрать услугу и принимает заявки.",
        kind: "AI-чатбот",
        glow: "bg-sky-500/35",
        chat: {
            channel: "site",
            title: "Консультант",
            messages: [
                { from: "user", text: "Сколько стоит разработка сайта?" },
                { from: "bot", text: "Зависит от задачи. Подскажите, какой сайт нужен?", buttons: ["Визитка", "Магазин", "Сложный"] },
            ],
        },
        includes: [
            "Виджет чата на любом сайте.",
            "Ответы по базе знаний о компании.",
            "Помощь в выборе услуги или товара.",
            "Приём заявок и сбор контактов.",
            "Передача диалога менеджеру.",
            "Интеграция с CRM.",
            "Общение на нескольких языках.",
        ],
    },
    {
        num: "04",
        id: "corporate",
        title: "Корпоративный AI-ассистент",
        description: "Внутренний помощник для сотрудников: ответы по базе знаний, документам и регламентам компании.",
        kind: "AI-ассистент",
        glow: "bg-[#B07A45]/40",
        chat: {
            channel: "corporate",
            title: "AI-ассистент",
            messages: [
                { from: "user", text: "Как оформить отпуск?" },
                { from: "bot", text: "Подайте заявление за 14 дней через HR-систему. Источник: «Регламент отпусков», п. 3." },
            ],
        },
        includes: [
            "Загрузка базы знаний компании.",
            "Поиск по документам и регламентам.",
            "Ответы со ссылкой на источник.",
            "Доступ только для команды.",
            "Обновление знаний ассистента.",
        ],
    },
    {
        num: "05",
        id: "all-in-one",
        title: "AI All-in-One",
        description: "Единый AI-ассистент для сайта, WhatsApp и Instagram.",
        kind: "AI-ассистент",
        glow: "bg-emerald-400/30",
        // Разработка и подключение — 59 000 сом; Standard — 9 900 сом/мес.; Pro — 19 900 сом/мес.
        price: { development: "59 000 сом", standard: "9 900" },
        includes: [
            "Один ассистент на сайте, в WhatsApp и Instagram.",
            "Единая база знаний для всех каналов.",
            "Все диалоги и заявки в одном месте.",
            "Передача диалога менеджеру.",
            "Интеграция с CRM.",
            "Аналитика по всем каналам.",
        ],
    },
];

// ============================================================
// 01 — НАПРАВЛЕНИЯ: 5 КАРТОЧЕК (2 + 2 + флагман All-in-One на всю ширину)
// ============================================================

// Цена: разработка + ежемесячный тариф (из AI_SERVICES)
function Price({ d, dark = false }: { d: ChatbotDirection; dark?: boolean }) {
    const tr = useTr();
    const svc = serviceOf(d.id);
    const price = d.price ?? (svc && { development: svc.price, standard: svc.plans.standard });
    if (!price) return <span />;
    return (
        <dl>
            <dt className={`font-mono text-[10px] font-semibold uppercase tracking-widest ${dark ? "text-neutral-500" : "text-neutral-400"}`}>{tr("Цена")}</dt>
            {/* Разработка: старая цена зачёркнута → «−50% до 31 декабря» → новая цена; тариф в месяц — без скидки */}
            <dd className="mt-1">
                <PromoOldPrice price={tr(price.development)} />
            </dd>
            <dd className="mt-2">
                <PromoTag link={false} />
            </dd>
            <dd className={`mt-1.5 text-[17px] font-semibold tracking-tight sm:text-[19px] ${dark ? "text-white" : "text-neutral-950"}`}>
                <PromoNewPrice price={tr(price.development)} className="text-[22px] tracking-[-0.03em] sm:text-[24px]" />{" "}
                <span className={`whitespace-nowrap ${dark ? "text-neutral-400" : "text-neutral-500"}`}>
                    + {tr("от")} {price.standard} {tr("сом/мес.")}
                </span>
            </dd>
        </dl>
    );
}

// «Подробнее» + круглая стрелка
function MoreArrow({ dark = false }: { dark?: boolean }) {
    const tr = useTr();
    return (
        <span className="flex items-center gap-3">
            <span
                className={`hidden text-[14px] font-semibold transition-colors duration-300 sm:inline ${
                    dark ? "text-neutral-400 group-hover:text-white" : "text-neutral-500 group-hover:text-neutral-950"
                }`}
            >
                {tr("Подробнее")}
            </span>
            <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${EASE} group-hover:rotate-45 ${
                    dark
                        ? "border-white/15 text-white group-hover:border-white group-hover:bg-white group-hover:text-neutral-950"
                        : "border-neutral-200 text-neutral-500 group-hover:border-neutral-950 group-hover:bg-neutral-950 group-hover:text-white"
                }`}
            >
                <ArrowUpRight size={18} aria-hidden="true" />
            </span>
        </span>
    );
}

function DirectionCard({ d }: { d: ChatbotDirection }) {
    const tr = useTr();
    const [visualRef, inView] = useInView<HTMLDivElement>(0.4);

    return (
        <Link
            href={hrefOf(d.id)}
            className={`group flex h-full flex-col rounded-[28px] border border-neutral-200/80 bg-white p-2 transition-all duration-500 ${EASE} hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_30px_60px_-25px_rgba(0,0,0,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/70 focus-visible:ring-offset-2 motion-reduce:hover:translate-y-0`}
        >
            {/* Визуал */}
            <div ref={visualRef} className="relative h-[300px] overflow-hidden rounded-[22px] bg-neutral-950">
                <div aria-hidden className="absolute inset-0" style={gridLines("center")} />
                <div
                    aria-hidden
                    className={`absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-[90px] transition-opacity duration-700 group-hover:opacity-100 ${d.glow}`}
                />

                <div className="absolute inset-x-0 top-0 z-20 flex items-center p-4">
                    <ChannelLogo id={d.id} size={40} />
                </div>

                {d.chat && (
                    <div className="absolute inset-x-0 bottom-0 flex justify-center px-6">
                        <div
                            className={`w-full max-w-[340px] translate-y-4 transition-transform duration-700 ${EASE} motion-reduce:transition-none lg:group-hover:translate-y-2`}
                        >
                            <ChatWindow channel={d.chat.channel} title={d.chat.title} messages={d.chat.messages} run={inView} height="h-[170px]" />
                        </div>
                    </div>
                )}
            </div>

            {/* Текст */}
            <div className="flex flex-1 flex-col p-5 sm:p-7">
                <h2 className="text-[26px] font-semibold leading-[1.1] tracking-[-0.035em] text-neutral-950 sm:text-[32px]">{tr(d.title)}</h2>

                <p className="mt-3 max-w-[52ch] text-[16px] leading-relaxed text-neutral-600 sm:text-[17px]">{tr(d.description)}</p>

                <div className="mt-auto pt-6">
                    <div className="flex items-center justify-between gap-4 border-t border-neutral-200/80 pt-5">
                        <Price d={d} />
                        <MoreArrow />
                    </div>
                </div>
            </div>
        </Link>
    );
}

const AIO_FACTS = [
    { value: "3", label: "канала" },
    { value: "1", label: "база знаний" },
    { value: "1", label: "окно диалогов" },
];

function AllInOneCard({ d }: { d: ChatbotDirection }) {
    const tr = useTr();
    const [visualRef, inView] = useInView<HTMLDivElement>(0.35);

    return (
        <Link
            href={hrefOf(d.id)}
            className={`group relative block h-full overflow-hidden rounded-[28px] border border-neutral-200/80 bg-white p-2 text-neutral-950 transition-all duration-500 ${EASE} hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_30px_60px_-25px_rgba(0,0,0,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/70 focus-visible:ring-offset-2 motion-reduce:hover:translate-y-0`}
        >
            {/* мягкое свечение за текстом */}

            <div className="relative grid gap-2 lg:grid-cols-12">
                {/* Текст */}
                <div className="flex flex-col p-5 sm:p-8 lg:col-span-5 lg:p-10">
                    <div className="flex items-center">
                        <ChannelLogo id={d.id} size={36} ring="ring-white" />
                    </div>

                    <div className="mt-10 lg:mt-auto lg:pt-16">
                        <h2 className="text-[36px] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-[48px] lg:text-[52px]">
                            AI{" "}
                            <span className="bg-gradient-to-r from-[#16A34A] via-[#0D9488] to-[#DB2777] bg-clip-text text-transparent">All-in-One</span>
                        </h2>
                        <p className="mt-4 max-w-[40ch] text-[16px] leading-relaxed text-neutral-600 sm:text-[17px]">{tr(d.description)}</p>

                        <dl className="mt-8 grid grid-cols-3 divide-x divide-neutral-200 rounded-2xl bg-neutral-50 ring-1 ring-neutral-200/80">
                            {AIO_FACTS.map((f) => (
                                <div key={f.label} className="flex flex-col-reverse px-3 py-3.5 sm:px-4">
                                    <dt className="mt-1.5 text-[11.5px] leading-snug text-neutral-500 sm:text-[12.5px]">{tr(f.label)}</dt>
                                    <dd className="text-[24px] font-semibold leading-none tracking-tight tabular-nums sm:text-[28px]">{f.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    <div className="mt-8 flex items-center justify-between gap-4 border-t border-neutral-200/80 pt-5 lg:mt-10">
                        <Price d={d} />
                        <MoreArrow />
                    </div>
                </div>

                {/* Визуал: сцена масштабируется под ширину; на телефоне и планшете — сверху, как у остальных карточек */}
                <div
                    ref={visualRef}
                    className="relative order-first flex h-[200px] items-center justify-center overflow-hidden rounded-[22px] bg-neutral-950 min-[420px]:h-[230px] sm:h-[320px] md:h-[380px] lg:order-last lg:col-span-7 lg:h-auto lg:min-h-[420px]"
                >
                    <div aria-hidden className="absolute inset-0" style={gridLines("center")} />
                    <div aria-hidden className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-[#25D366]/20 blur-[100px]" />
                    <div aria-hidden className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-[#D6249F]/20 blur-[100px]" />
                    <div
                        aria-hidden
                        className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/25 opacity-70 blur-[110px] transition-opacity duration-700 group-hover:opacity-100"
                    />
                    <div className="relative scale-[0.5] min-[420px]:scale-[0.6] sm:scale-[0.85] md:scale-100 lg:scale-[0.82] xl:scale-100">
                        <AllInOneVisual active={inView} />
                    </div>
                </div>
            </div>
        </Link>
    );
}

function DirectionsCards() {
    return (
        <div className="grid grid-cols-1 items-stretch gap-5 sm:gap-6 md:grid-cols-2">
            {DIRECTIONS.map((d, i) =>
                d.id === "all-in-one" ? (
                    <Reveal key={d.num} className="h-full md:col-span-2">
                        <AllInOneCard d={d} />
                    </Reveal>
                ) : (
                    <Reveal key={d.num} delay={(i % 2) * 100} className="h-full">
                        <DirectionCard d={d} />
                    </Reveal>
                )
            )}
        </div>
    );
}

// ============================================================
// 02 — ЧТО ВХОДИТ В РАБОТУ
// ============================================================
function IncludesSection() {
    const tr = useTr();

    return (
        <ul className="border-b border-neutral-200">
            {DIRECTIONS.map((d) => (
                <li key={d.num}>
                    <Reveal>
                        <div className="grid gap-8 border-t border-neutral-200 py-10 sm:py-14 lg:grid-cols-12 lg:gap-12">
                            {/* Слева: направление */}
                            <div className="lg:col-span-4">
                                <div className="flex items-center gap-3">
                                    <span className="font-mono text-[12px] font-semibold tabular-nums text-neutral-400">{d.num}</span>
                                    <span className="h-px w-8 bg-neutral-300" />
                                    <ChannelLogo id={d.id} size={44} ring="ring-white" />
                                </div>
                                <h3 className="mt-6 text-[28px] font-semibold leading-[1.08] tracking-[-0.04em] text-neutral-950 sm:text-[36px]">{tr(d.title)}</h3>
                                <span className="mt-4 inline-flex rounded-full bg-neutral-100 px-3 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                                    {tr(d.kind)}
                                </span>
                                <div className="mt-6">
                                    <Link
                                        href={hrefOf(d.id)}
                                        className="group/more inline-flex items-center gap-2 rounded-full text-[15px] font-semibold text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/70 focus-visible:ring-offset-2"
                                    >
                                        <span className="border-b border-neutral-300 pb-0.5 transition-colors duration-300 group-hover/more:border-neutral-950">
                                            {tr("Подробнее об услуге")}
                                        </span>
                                        <ArrowUpRight
                                            size={16}
                                            className={`transition-transform duration-500 ${EASE} group-hover/more:-translate-y-0.5 group-hover/more:translate-x-0.5`}
                                            aria-hidden="true"
                                        />
                                    </Link>
                                </div>
                            </div>

                            {/* Справа: что входит */}
                            <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:col-span-8 lg:pt-2">
                                {d.includes.map((item) => (
                                    <li key={item} className="flex items-start gap-3 text-[16px] leading-snug text-neutral-700 sm:text-[18px]">
                                        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#E7F8EE] text-[#058447]">
                                            <Check size={13} strokeWidth={3} />
                                        </span>
                                        {tr(item)}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Reveal>
                </li>
            ))}
        </ul>
    );
}

// ============================================================
// 03 — ПРЕИМУЩЕСТВА: визуалы
// ============================================================

// 24/7: ночные вопросы, на которые бот уже ответил
function NightVisual({ active }: VisualProps) {
    const tr = useTr();
    const rows = [
        { time: "02:14", text: "Где вы находитесь?" },
        { time: "23:47", text: "Работаете в воскресенье?" },
        { time: "06:05", text: "Хочу оформить заказ" },
    ];
    return (
        <div className="w-full max-w-[420px] space-y-5">
            <div className="text-center text-[72px] font-semibold leading-none tracking-[-0.06em] text-white sm:text-[96px]">24/7</div>
            <ul className="space-y-2">
                {rows.map((r, i) => (
                    <li
                        key={r.time}
                        className={`flex items-center gap-3 rounded-xl bg-white/[0.05] px-3.5 py-2.5 ring-1 ring-white/10 transition-all duration-700 ${EASE} motion-reduce:transition-none ${
                            active ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                        }`}
                        style={{ transitionDelay: active ? `${200 + i * 160}ms` : "0ms" }}
                    >
                        <span className="font-mono text-[11px] tabular-nums text-neutral-500">{r.time}</span>
                        <span className="flex-1 truncate text-[13px] text-neutral-200">{tr(r.text)}</span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10.5px] font-semibold text-emerald-300">
                            <Check size={10} strokeWidth={3} aria-hidden="true" />
                            {tr("Отвечено")}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

// Рутина: типовые вопросы закрывает бот
function RoutineVisual({ active }: VisualProps) {
    const tr = useTr();
    const qs = ["Сколько стоит?", "Где вы находитесь?", "Есть доставка?", "Как записаться?"];
    return (
        <ul className="w-full max-w-[300px] space-y-2">
            {qs.map((q, i) => (
                <li key={q} className="flex items-center gap-2.5 rounded-xl bg-white px-3 py-2.5 shadow-[0_8px_20px_-12px_rgba(0,0,0,0.2)] ring-1 ring-neutral-200/80">
                    <span className="flex-1 text-[13px] font-medium text-neutral-800">{tr(q)}</span>
                    <span
                        className={`inline-flex items-center gap-1 rounded-full bg-[#E7F8EE] px-2 py-0.5 text-[10.5px] font-semibold text-[#058447] transition-all duration-500 ${EASE} motion-reduce:transition-none ${
                            active ? "scale-100 opacity-100" : "scale-75 opacity-0"
                        }`}
                        style={{ transitionDelay: active ? `${250 + i * 180}ms` : "0ms" }}
                    >
                        <Check size={10} strokeWidth={3} aria-hidden="true" />
                        {tr("бот")}
                    </span>
                </li>
            ))}
        </ul>
    );
}

// Заявки: карточка лида, собранного ботом
function LeadsVisual({ active }: VisualProps) {
    const tr = useTr();
    const fields = [
        { label: "Имя", value: "Айгерим" },
        { label: "Телефон", value: "+996 555 •• •• ••" },
        { label: "Запрос", value: "Запись на консультацию" },
    ];
    return (
        <div className="w-full max-w-[340px] rounded-[18px] bg-white p-4 text-neutral-900 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)] ring-1 ring-neutral-200">
            <div className="flex items-center justify-between">
                <span className="text-[12px] font-bold tracking-tight">{tr("Новая заявка")}</span>
                <span className="font-mono text-[10px] text-neutral-400">23:12</span>
            </div>
            <dl className="mt-3 space-y-2">
                {fields.map((f, i) => (
                    <div
                        key={f.label}
                        className={`flex items-center justify-between gap-3 rounded-lg bg-neutral-50 px-3 py-2 ring-1 ring-neutral-100 transition-all duration-500 ${EASE} motion-reduce:transition-none ${
                            active ? "translate-x-0 opacity-100" : "translate-x-2 opacity-0"
                        }`}
                        style={{ transitionDelay: active ? `${200 + i * 150}ms` : "0ms" }}
                    >
                        <dt className="text-[11px] text-neutral-500">{tr(f.label)}</dt>
                        <dd className="truncate text-[12px] font-semibold">{tr(f.value)}</dd>
                    </div>
                ))}
            </dl>
            <div
                className={`mt-3 flex items-center gap-2 rounded-lg bg-[#E7F8EE] px-3 py-2 text-[12px] font-semibold text-[#058447] transition-opacity duration-500 motion-reduce:transition-none ${
                    active ? "opacity-100" : "opacity-0"
                }`}
                style={{ transitionDelay: active ? "800ms" : "0ms" }}
            >
                <Check size={14} strokeWidth={3} aria-hidden="true" />
                {tr("Передано в CRM")}
            </div>
        </div>
    );
}

// ============================================================
// 03 — ПРЕИМУЩЕСТВА: карточки
// ============================================================
const ADVANTAGES: Advantage[] = [
    {
        icon: Clock,
        title: "Ответы 24/7",
        text: "Бот отвечает клиентам за секунды — ночью, в выходные и праздники. Никому не нужно ждать менеджера.",
        Visual: NightVisual,
        span: "lg:col-span-12",
        dark: true,
    },
    {
        icon: Repeat,
        title: "Меньше рутины",
        text: "Типовые вопросы закрывает бот, а команда занимается важным.",
        Visual: RoutineVisual,
        span: "lg:col-span-6",
        dark: false,
    },
    {
        icon: TrendingUp,
        title: "Больше заявок",
        text: "Бот собирает контакты и передаёт заявки в CRM — даже вне рабочего времени.",
        Visual: LeadsVisual,
        span: "lg:col-span-6",
        dark: false,
    },
];

function AdvantageBlocks() {
    return (
        <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12">
            {ADVANTAGES.map((item, i) => (
                <Reveal key={item.title} delay={i === 2 ? 100 : 0} className={item.span}>
                    <AdvantageCard item={item} />
                </Reveal>
            ))}
        </div>
    );
}

// ============================================================
// СТРАНИЦА
// ============================================================
export default function AiChatbotsPage() {
    const tr = useTr();

    return (
        <main className="mx-auto max-w-[1544px] space-y-28 overflow-x-clip bg-white px-5 pb-32 pt-28 font-sans text-neutral-900 sm:space-y-40 sm:px-10">
            <ChatKeyframes />

            {/* 01 / НАПРАВЛЕНИЯ */}
            <section className="space-y-14 sm:space-y-20">
                <SectionHeader num="01" label="Наши направления" as="h1">
                    {tr("AI-чатботы в Бишкеке")} <span className="block text-neutral-300">{tr("для каждого канала")}</span>
                </SectionHeader>

                <DirectionsCards />

                <Reveal>
                    <AiConfigurator />
                </Reveal>
            </section>

            {/* 02 / ЧТО ВХОДИТ В РАБОТУ */}
            <section className="space-y-14 sm:space-y-16">
                <Reveal>
                    <SectionHeader num="02" label="Что входит в работу">
                        {tr("Понятный объём работ")} <span className="block text-neutral-300">{tr("в каждом решении")}</span>
                    </SectionHeader>
                </Reveal>
                <IncludesSection />
            </section>

            {/* 03 / ПРЕИМУЩЕСТВА */}
            <section className="space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="03" label="Преимущества AI-автоматизации">
                        {tr("Бот работает,")} <span className="block text-neutral-300">{tr("пока вы отдыхаете")}</span>
                    </SectionHeader>
                </Reveal>
                <AdvantageBlocks />
            </section>

            {/* 04 / ГАРАНТИИ */}
            <GuaranteeSection num="04" />

            {/* ФИНАЛЬНЫЙ CTA */}
            <FinalCta
                title="Обсудим AI-чатбота для вашего бизнеса"
                text="Расскажите о задаче — предложим решение, каналы и рассчитаем стоимость."
            />
        </main>
    );
}
