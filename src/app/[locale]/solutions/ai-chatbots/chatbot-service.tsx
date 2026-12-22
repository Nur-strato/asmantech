"use client";

/* ============================================================
   НАПРАВЛЕНИЯ AI-ЧАТБОТОВ
   Данные пяти направлений и общий шаблон их страниц:
   /solutions/ai-chatbots/<id>  (роуты — ai-chatbots/<id>/page.tsx)
   ============================================================ */

import React from "react";
import { Check } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useTr } from "@/i18n/tr";
import { PromoStack } from "@/components/ui/promo-price";
import { ChatKeyframes, ChatWindow, ChannelTile, type ChannelId, type Msg } from "./chat-ui";
import {
    FOCUS,
    useInView,
    Reveal,
    SectionHeader,
    ServiceHero,
    ProcessSteps,
    Faq,
    LeadForm,
    type Step,
    type FaqItem,
} from "../seo-opt/shared";
import { AiPricing } from "./ai-models";

/** Базовый адрес раздела */
export const AI_BASE = "/solutions/ai-chatbots";

export type AiService = {
    /** часть адреса: /solutions/ai-chatbots/<id> */
    id: string;
    channel: ChannelId;
    num: string;
    title: string;
    /** заголовок в hero, если нужен перенос длинного слова на телефоне */
    heroTitle?: string;
    description: string;
    /** разовая стоимость разработки и запуска */
    price: string;
    /** ежемесячные тарифы, сом в месяц */
    plans: { standard: string; pro: string };
    /** вместо тарифов Standard/Pro — выбор AI-платформы (ChatGPT, Gemini, Claude, DeepSeek), см. ai-models.tsx */
    aiModels?: boolean;
    format: string;
    includes: string[];
    chatTitle: string;
    chat: Msg[];
    faq: FaqItem[];
    glow: string;
};

export const AI_SERVICES: AiService[] = [
    {
        id: "website",
        channel: "site",
        num: "01",
        title: "AI-чатбот для сайта",
        description: "Онлайн-консультант на сайте для бизнеса в Бишкеке: отвечает на вопросы, помогает выбрать услугу и принимает заявки.",
        price: "19 000 сом",
        plans: { standard: "4 900", pro: "8 900" },
        aiModels: true,
        format: "Виджет на сайте",
        includes: [
            "Виджет чата на любом сайте",
            "Ответы по базе знаний о компании",
            "Помощь в выборе услуги или товара",
            "Приём заявок и контактов",
            "Передача диалога менеджеру",
            "Интеграция с CRM",
        ],
        chatTitle: "Консультант",
        chat: [
            { from: "user", text: "Сколько стоит разработка сайта?" },
            { from: "bot", text: "Зависит от задачи. Подскажите, какой сайт нужен?", buttons: ["Визитка", "Магазин", "Сложный"] },
            { from: "user", text: "Магазин" },
            { from: "bot", text: "Отлично! Оставьте телефон — менеджер рассчитает стоимость." },
        ],
        faq: [
            { q: "Подойдёт ли бот для моего сайта?", a: "Да. Виджет подключается к сайту на любой платформе — достаточно добавить небольшой код." },
        ],
        glow: "bg-emerald-500/30",
    },
    {
        id: "whatsapp",
        channel: "whatsapp",
        num: "02",
        title: "AI-чатбот для WhatsApp",
        description: "Отвечает клиентам в WhatsApp, принимает заказы и записывает на услуги. Подключаем в Бишкеке и по всему Кыргызстану.",
        price: "29 000 сом",
        plans: { standard: "4 900", pro: "8 900" },
        aiModels: true,
        format: "WhatsApp Business API",
        includes: [
            "Подключение официального WhatsApp Business API",
            "Ответы на частые вопросы",
            "Приём заказов",
            "Запись на услуги",
            "Передача диалога менеджеру",
            "Интеграция с CRM",
        ],
        chatTitle: "Ваша компания",
        chat: [
            { from: "user", text: "Есть доставка по городу?" },
            { from: "bot", text: "Да! Оформить заказ прямо здесь?", buttons: ["Оформить", "Условия"] },
            { from: "user", text: "Оформить" },
            { from: "bot", text: "Напишите адрес и удобное время доставки." },
        ],
        faq: [
            {
                q: "Нужен ли отдельный номер для бота?",
                a: "Бот работает через официальный WhatsApp Business API. Поможем подключить номер и пройти проверку.",
            },
        ],
        glow: "bg-[#25D366]/30",
    },
    {
        id: "instagram",
        channel: "instagram",
        num: "03",
        title: "AI-чатбот для Instagram",
        description: "Отвечает в Direct и помогает бизнесу в Бишкеке не терять клиентов из соцсети.",
        price: "29 000 сом",
        plans: { standard: "4 900", pro: "8 900" },
        aiModels: true,
        format: "Ответы в Direct",
        includes: [
            "Ответы в Direct",
            "Подбор товаров и услуг",
            "Сбор заявок и контактов",
            "Ответы на частые вопросы",
            "Передача диалога менеджеру",
            "Интеграция с CRM",
        ],
        chatTitle: "yourbrand",
        chat: [
            { from: "user", text: "Это платье есть в размере M?" },
            { from: "bot", text: "Да, есть! Оставьте номер — менеджер оформит заказ." },
            { from: "user", text: "+996 555 •• •• ••" },
            { from: "bot", text: "Спасибо ✓ Менеджер напишет вам в течение 10 минут." },
        ],
        faq: [
            { q: "Нужен ли бизнес-аккаунт Instagram?", a: "Да, бот подключается к профессиональному аккаунту Instagram. Поможем с настройкой." },
        ],
        glow: "bg-[#D62976]/30",
    },
    {
        id: "corporate",
        channel: "corporate",
        num: "04",
        title: "Корпоративный AI-ассистент",
        heroTitle: "Корпоративный AI-ассистент",
        description: "Внутренний помощник для компаний Бишкека: отвечает сотрудникам по базе знаний, документам и регламентам.",
        price: "79 000 сом",
        plans: { standard: "12 900", pro: "19 900" },
        format: "Для команды",
        includes: [
            "Поиск по документам и регламентам",
            "Ответы со ссылкой на источник",
            "Доступ только для команды",
            "Обновление базы знаний",
            "Работа в удобном канале",
            "Аналитика вопросов сотрудников",
        ],
        chatTitle: "AI-ассистент",
        chat: [
            { from: "user", text: "Как оформить отпуск?" },
            { from: "bot", text: "Подайте заявление за 14 дней через HR-систему. Источник: «Регламент отпусков», п. 3." },
            { from: "user", text: "А где бланк?" },
            { from: "bot", text: "Бланк: «Заявление на отпуск». Раздел: Кадровые документы." },
        ],
        faq: [
            { q: "Увидят ли документы посторонние?", a: "Нет. Доступ к ассистенту есть только у сотрудников вашей компании." },
        ],
        glow: "bg-purple-500/40",
    },
];

/* Этапы — общие для всех направлений */
const STEPS: Step[] = [
    { title: "Обсуждение", text: "Определяем задачи бота и сценарии общения." },
    { title: "База знаний", text: "Собираем информацию о компании, услугах и частых вопросах." },
    { title: "Разработка", text: "Создаём бота, настраиваем сценарии и интеграции." },
    { title: "Тестирование", text: "Проверяем ответы на реальных вопросах и дорабатываем." },
    { title: "Запуск", text: "Подключаем бота к каналу и запускаем." },
    { title: "Сопровождение", text: "Следим за работой бота и обновляем его знания." },
];

/* Общие вопросы — добавляются после вопросов направления */
const FAQ_COMMON: FaqItem[] = [
    {
        q: "Сколько времени занимает разработка?",
        a: "Зависит от задачи: простой бот запускается быстрее, бот с интеграциями — дольше. Точный срок назовём после обсуждения.",
    },
    { q: "Что если бот не знает ответа?", a: "Бот передаёт диалог менеджеру или собирает контакты клиента, чтобы с ним связались." },
    {
        q: "Нужно ли платить за работу бота каждый месяц?",
        a: "Да. Кроме разработки, есть ежемесячный тариф на выбор — Standard или Pro.",
    },
    { q: "Есть ли гарантия на работу?", a: "Да. Гарантия качества или 100% возврат средств." },
];

/* ============================================================
   ШАБЛОН СТРАНИЦЫ НАПРАВЛЕНИЯ
   ============================================================ */
function HeroChat({ s }: { s: AiService }) {
    const [ref, inView] = useInView<HTMLDivElement>(0.3);
    return (
        <div ref={ref}>
            <ChatWindow channel={s.channel} title={s.chatTitle} messages={s.chat} run={inView} height="h-[280px]" />
        </div>
    );
}

function Plans({ s }: { s: AiService }) {
    const tr = useTr();
    const plans = [
        { name: "Standard", amount: s.plans.standard, dark: false },
        { name: "Pro", amount: s.plans.pro, dark: true },
    ];

    // WhatsApp, Instagram, сайт: разово + ежемесячно AI-платформа
    if (s.aiModels) return <AiPricing development={s.price} />;

    return (
        <div className="space-y-5 sm:space-y-6">
            {/* Разработка — разово */}
            <div className="flex flex-col gap-4 rounded-[28px] border border-neutral-200/80 p-7 sm:flex-row sm:items-end sm:justify-between sm:p-10">
                <div>
                    <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">{tr("Разработка и запуск")}</span>
                    <p className="mt-2 max-w-[44ch] text-[15px] leading-relaxed text-neutral-500 sm:text-base">{tr("Оплачивается один раз.")}</p>
                </div>
                <PromoStack price={tr(s.price)} align="end" newClassName="text-[40px] leading-none tracking-[-0.05em] sm:text-[56px]" />
            </div>

            {/* Тарифы — ежемесячно */}
            <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
                {plans.map((p) => (
                    <div
                        key={p.name}
                        className={`relative flex min-h-[240px] flex-col justify-between gap-12 overflow-hidden rounded-[28px] p-7 sm:p-10 ${
                            p.dark ? "bg-neutral-950 text-white" : "border border-neutral-200/80 bg-neutral-50/70 text-neutral-950"
                        }`}
                    >
                        {p.dark && <div aria-hidden className={`absolute -right-20 -top-20 h-64 w-64 rounded-full blur-[100px] ${s.glow}`} />}
                        <div className="relative flex items-center justify-between gap-4">
                            <span className="font-mono text-[13px] font-bold uppercase tracking-[0.18em]">{p.name}</span>
                            <span
                                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                                    p.dark ? "bg-white/10 text-neutral-300" : "bg-white text-neutral-500 ring-1 ring-neutral-200"
                                }`}
                            >
                                {tr("Ежемесячно")}
                            </span>
                        </div>
                        <div className="relative flex items-baseline gap-3">
                            <span className="text-[52px] font-semibold leading-none tracking-[-0.055em] tabular-nums sm:text-[72px]">{p.amount}</span>
                            <span className={`text-[17px] font-medium sm:text-[19px] ${p.dark ? "text-neutral-400" : "text-neutral-500"}`}>{tr("сом / мес.")}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function ChatbotServicePage({ id }: { id: string }) {
    const tr = useTr();
    const s = AI_SERVICES.find((x) => x.id === id) ?? AI_SERVICES[0];

    return (
        <main className="mx-auto max-w-[1544px] space-y-28 overflow-x-clip bg-white px-5 pb-32 pt-28 font-sans text-neutral-900 sm:space-y-40 sm:px-10">
            <ChatKeyframes />

            {/* HERO */}
            <ServiceHero
                eyebrow="AI-чатботы"
                num={s.num}
                title={s.heroTitle ?? s.title}
                description={s.description}
                price={s.price}
                priceNote="Разработка и запуск"
                facts={[
                    { label: "Формат", value: s.format },
                    s.aiModels
                        ? { label: "AI-платформа", value: "ChatGPT, Gemini, Claude, Grok, Asman AI" }
                        : { label: "В месяц", value: `${tr("от")} ${s.plans.standard} ${tr("сом")}`, note: "Тарифы Standard и Pro" },
                ]}
                primaryCta={{ label: "Обсудить проект", href: "#request" }}
                secondaryCta={{ label: "Что входит", href: "#includes" }}
                visual={<HeroChat s={s} />}
                glow={s.glow}
            />

            {/* 01 / ЧТО ВХОДИТ */}
            <section id="includes" className="scroll-mt-28 space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="01" label="Что входит в услугу" title="Бот под ключ" muted="от идеи до запуска" />
                </Reveal>
                <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-[28px] bg-neutral-200/80 ring-1 ring-neutral-200/80 sm:grid-cols-2 lg:grid-cols-3">
                    {s.includes.map((item, i) => (
                        <li key={item} className="flex flex-col justify-between gap-10 bg-white p-6 sm:p-8">
                            <div className="flex items-center justify-between">
                                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E7F8EE] text-[#058447]">
                                    <Check size={19} strokeWidth={2.5} aria-hidden="true" />
                                </span>
                                <span className="font-mono text-[12px] font-semibold tabular-nums text-neutral-300">{String(i + 1).padStart(2, "0")}</span>
                            </div>
                            <h3 className="text-[19px] font-semibold leading-snug tracking-[-0.02em] text-neutral-950 sm:text-[21px]">{tr(item)}</h3>
                        </li>
                    ))}
                </ul>
            </section>

            {/* 02 / ТАРИФЫ */}
            <section id="plans" className="scroll-mt-28 space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="02" label="Стоимость" title="Разработка" muted={s.aiModels ? "и AI-платформа на месяц" : "и тариф на месяц"} />
                </Reveal>
                <Reveal>
                    <Plans s={s} />
                </Reveal>
            </section>

            {/* 03 / ЭТАПЫ */}
            <ProcessSteps num="03" label="Этапы разработки" title="От идеи" muted="до запуска бота" steps={STEPS} />

            {/* 04 / ДРУГИЕ КАНАЛЫ */}
            <section className="space-y-10">
                <Reveal>
                    <SectionHeader num="04" label="Другие направления" title="Один бот —" muted="все каналы" />
                </Reveal>
                <ul className="flex flex-wrap gap-2">
                    {AI_SERVICES.filter((x) => x.id !== s.id).map((x) => (
                        <li key={x.id}>
                            <Link
                                href={`${AI_BASE}/${x.id}`}
                                className={`inline-flex items-center gap-2 rounded-full bg-white py-1 pl-1 pr-3.5 text-[14px] font-medium text-neutral-800 ring-1 ring-neutral-200 transition-colors duration-300 hover:bg-neutral-50 hover:text-neutral-950 hover:ring-neutral-300 ${FOCUS}`}
                            >
                                <ChannelTile id={x.channel} size={28} />
                                {tr(x.title)}
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>

            {/* 05 / FAQ */}
            <section className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
                <Reveal className="lg:col-span-4">
                    <div className="lg:sticky lg:top-28">
                        <SectionHeader num="05" label="FAQ" title="Частые вопросы" />
                    </div>
                </Reveal>
                <Reveal className="lg:col-span-8">
                    <Faq items={[...s.faq, ...FAQ_COMMON]} />
                </Reveal>
            </section>

            {/* 06 / ЗАЯВКА */}
            <Reveal>
                <LeadForm
                    id="request"
                    service="ai-chatbots"
                    serviceTitle={s.title}
                    title={`${tr("Обсудим")}: ${tr(s.title)}`}
                    text="Расскажите о задаче — предложим решение и рассчитаем стоимость."
                    points={["Гарантия качества или 100% возврат средств", "Бот под ключ: от сценариев до запуска"]}
                />
            </Reveal>
        </main>
    );
}
