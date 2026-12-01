"use client";

import React, { useState } from "react";
import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Database, Inbox, Plus, UserRound } from "lucide-react";
import { useTr } from "@/i18n/tr";
import { FaqJsonLd } from "@/components/seo/json-ld";
import type { ChannelId } from "../chat-ui";
import { AI_BASE } from "../chatbot-service";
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
    type Advantage,
    type VisualProps,
} from "../ai-shared";

/* ============================================================
   AI ALL-IN-ONE — страница услуги: /solutions/ai-chatbots/all
   ============================================================ */

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/70 focus-visible:ring-offset-2";

// ============================================================
// ДАННЫЕ
// ============================================================
const DEVELOPMENT_PRICE = "59 000";

/* Ежемесячные тарифы. features — чем отличается тариф: когда заполните, список появится в карточке */
const PLANS: { name: string; price: string; features: string[] }[] = [
    { name: "Standard", price: "9 900", features: [] },
    { name: "Pro", price: "19 900", features: [] },
];

const CHANNELS: { id: ChannelId; label: string }[] = [
    { id: "whatsapp", label: "WhatsApp" },
    { id: "instagram", label: "Instagram" },
    { id: "site", label: "Сайт" },
];

const INCLUDES = [
    "Подключение сайта, WhatsApp и Instagram.",
    "WhatsApp — через официальный WhatsApp Business API.",
    "Единая база знаний о компании, услугах и ценах.",
    "Ответы на вопросы клиентов в свободной форме.",
    "Приём заявок и заказов, запись на услуги.",
    "Передача диалога менеджеру.",
    "Интеграция с CRM.",
    "Тестирование на реальных вопросах перед запуском.",
];

const STEPS = [
    { title: "Обсуждение", text: "Определяем задачи ассистента и сценарии для каждого канала." },
    { title: "База знаний", text: "Собираем информацию о компании, услугах, ценах и частых вопросах клиентов." },
    { title: "Разработка", text: "Создаём ассистента, настраиваем сценарии и интеграции." },
    { title: "Тестирование", text: "Проверяем ответы на реальных вопросах и дорабатываем сценарии." },
    { title: "Запуск", text: "Подключаем сайт, WhatsApp и Instagram и запускаем ассистента." },
    { title: "Сопровождение", text: "Следим за работой ассистента и обновляем его знания." },
];

const FAQ = [
    {
        q: "Чем All-in-One отличается от отдельных чатботов?",
        a: "Это один ассистент с единой базой знаний, который работает сразу на сайте, в WhatsApp и Instagram. Информацию обновляете один раз, а диалоги и заявки из всех каналов собираются в одном месте.",
    },
    {
        q: "Бот будет отвечать как человек?",
        a: "Ассистент работает на современных AI-моделях: понимает вопросы в свободной форме и отвечает естественным языком, опираясь на информацию о вашей компании.",
    },
    {
        q: "Что если бот не знает ответа?",
        a: "Ассистент передаёт диалог менеджеру или собирает контакты клиента, чтобы с ним связались.",
    },
    {
        q: "Сколько времени занимает разработка?",
        a: "Зависит от сценариев и интеграций. Точный срок назовём после обсуждения задачи.",
    },
    {
        q: "Сколько стоит и нужно ли платить каждый месяц?",
        a: "Разработка и подключение оплачиваются один раз — 59 000 сом. Дальше — ежемесячный тариф на выбор: Standard за 9 900 сом или Pro за 19 900 сом в месяц.",
    },
    {
        q: "Как обновлять информацию, которую знает бот?",
        a: "Обновляем базу знаний по вашему запросу — например, когда меняются цены или появляются новые услуги. Изменения сразу действуют во всех каналах.",
    },
    {
        q: "Есть ли гарантия на работу?",
        a: "Да. Гарантия качества или 100% возврат средств.",
    },
];

// ============================================================
// HERO
// ============================================================
function Hero() {
    const tr = useTr();
    const [visualRef, inView] = useInView<HTMLDivElement>(0.3);

    return (
        <section className="space-y-10 sm:space-y-12">
            <Reveal>
                <Link
                    href={AI_BASE}
                    className={`group inline-flex items-center gap-2 rounded-full text-[14px] font-semibold text-neutral-500 transition-colors duration-300 hover:text-neutral-950 ${FOCUS}`}
                >
                    <ArrowLeft size={16} className={`transition-transform duration-500 ${EASE} group-hover:-translate-x-0.5`} aria-hidden="true" />
                    {tr("AI-чатботы")}
                </Link>
            </Reveal>

            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
                {/* Текст */}
                <Reveal className="flex flex-col justify-center lg:col-span-5">
                    <ChannelLogo id="all-in-one" size={40} ring="ring-white" />

                    <h1 className="mt-8 text-[52px] font-semibold leading-[0.95] tracking-[-0.055em] text-neutral-950 sm:text-[80px] lg:text-[72px] xl:text-[88px]">
                        AI{" "}
                        <span className="block bg-gradient-to-r from-[#16A34A] via-[#0D9488] to-[#DB2777] bg-clip-text pb-2 text-transparent">All-in-One</span>
                    </h1>

                    <p className="mt-5 max-w-[34ch] text-[19px] leading-[1.5] text-neutral-500 sm:text-[22px]">
                        {tr("Единый AI-ассистент для сайта, WhatsApp и Instagram.")}
                    </p>

                    <ul className="mt-7 flex flex-wrap gap-2">
                        {CHANNELS.map((c) => (
                            <li
                                key={c.id}
                                className="inline-flex items-center gap-2 rounded-full bg-white py-1 pl-1 pr-3.5 text-[14px] font-medium text-neutral-800 ring-1 ring-neutral-200"
                            >
                                <ChannelLogo id={c.id} size={26} />
                                {tr(c.label)}
                            </li>
                        ))}
                    </ul>

                    <dl className="mt-9 flex flex-wrap gap-x-10 gap-y-4 border-t border-neutral-200 pt-6">
                        <div>
                            <dt className="font-mono text-[10px] font-semibold uppercase tracking-widest text-neutral-400">{tr("Разработка и подключение")}</dt>
                            <dd className="mt-1 text-[20px] font-semibold tracking-tight text-neutral-950 sm:text-[22px]">
                                {DEVELOPMENT_PRICE} {tr("сом")}
                            </dd>
                        </div>
                        <div>
                            <dt className="font-mono text-[10px] font-semibold uppercase tracking-widest text-neutral-400">{tr("Тариф")}</dt>
                            <dd className="mt-1 text-[20px] font-semibold tracking-tight text-neutral-950 sm:text-[22px]">
                                {tr("от")} {PLANS[0].price} {tr("сом/мес.")}
                            </dd>
                        </div>
                    </dl>

                    <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                        <Link
                            href="/contacts"
                            className={`group inline-flex items-center justify-between gap-5 rounded-full bg-neutral-950 py-2 pl-7 pr-2 text-[15px] font-semibold tracking-tight text-white transition-all duration-300 hover:bg-neutral-800 active:scale-[0.98] sm:justify-center ${FOCUS}`}
                        >
                            <span>{tr("Обсудить проект")}</span>
                            <span
                                className={`flex h-11 w-11 items-center justify-center rounded-full bg-white text-neutral-950 transition-transform duration-500 ${EASE} group-hover:rotate-45`}
                            >
                                <ArrowUpRight size={18} aria-hidden="true" />
                            </span>
                        </Link>
                        <a
                            href="#pricing"
                            className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-[15px] font-semibold text-neutral-700 ring-1 ring-neutral-200 transition-colors duration-300 hover:bg-neutral-50 hover:text-neutral-950 ${FOCUS}`}
                        >
                            {tr("Тарифы")}
                            <ArrowRight size={16} className={`transition-transform duration-500 ${EASE} group-hover:translate-x-1`} aria-hidden="true" />
                        </a>
                    </div>
                </Reveal>

                {/* Схема: 3 канала → 1 AI → 1 окно диалогов */}
                <Reveal delay={120} className="lg:col-span-7">
                    <div
                        ref={visualRef}
                        className="relative flex h-[220px] items-center justify-center overflow-hidden rounded-[28px] bg-neutral-950 min-[420px]:h-[250px] sm:h-[340px] md:h-[400px] lg:h-full lg:min-h-[560px]"
                    >
                        <div aria-hidden className="absolute inset-0" style={gridLines("center")} />
                        <div aria-hidden className="absolute -left-16 -top-16 h-72 w-72 rounded-full bg-[#25D366]/20 blur-[110px]" />
                        <div aria-hidden className="absolute -bottom-16 -left-16 h-72 w-72 rounded-full bg-[#D6249F]/20 blur-[110px]" />
                        <div aria-hidden className="absolute -right-16 top-1/3 h-72 w-72 rounded-full bg-sky-500/15 blur-[110px]" />
                        <div aria-hidden className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/20 blur-[120px]" />
                        <div className="relative scale-[0.5] min-[420px]:scale-[0.6] sm:scale-[0.88] md:scale-100 lg:scale-[0.82] xl:scale-100 2xl:scale-[1.1]">
                            <AllInOneVisual active={inView} />
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}

// ============================================================
// 01 — ПРЕИМУЩЕСТВА: визуалы
// ============================================================

// Одна база знаний → обновление сразу во всех каналах
function KnowledgeVisual({ active }: VisualProps) {
    const tr = useTr();
    const rows = ["Услуги и цены", "Доставка и оплата", "График работы", "Частые вопросы"];

    return (
        <div className="flex w-full max-w-[560px] flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-5">
            <div className="w-full max-w-[250px] rounded-[16px] bg-white p-3.5 text-neutral-900 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
                <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-[12px] font-bold tracking-tight">
                        <Database size={14} className="text-[#058447]" aria-hidden="true" />
                        {tr("База знаний")}
                    </span>
                    <span
                        className={`rounded-full bg-[#E7F8EE] px-2 py-0.5 text-[9.5px] font-semibold text-[#058447] transition-opacity duration-500 motion-reduce:transition-none ${
                            active ? "opacity-100" : "opacity-0"
                        }`}
                        style={{ transitionDelay: active ? "400ms" : "0ms" }}
                    >
                        {tr("Обновлено")}
                    </span>
                </div>
                <ul className="mt-3 space-y-1.5">
                    {rows.map((r, i) => (
                        <li
                            key={r}
                            className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-[11.5px] font-medium transition-colors duration-500 motion-reduce:transition-none ${
                                i === 0 && active ? "bg-[#E7F8EE] text-[#058447] ring-1 ring-emerald-200" : "bg-neutral-50 text-neutral-700 ring-1 ring-neutral-100"
                            }`}
                            style={{ transitionDelay: active && i === 0 ? "300ms" : "0ms" }}
                        >
                            <span className={`h-1.5 w-1.5 rounded-full ${i === 0 ? "bg-emerald-500" : "bg-neutral-300"}`} />
                            {tr(r)}
                        </li>
                    ))}
                </ul>
            </div>

            <ArrowRight size={20} className="shrink-0 rotate-90 text-neutral-500 sm:rotate-0" aria-hidden="true" />

            <ul className="w-full max-w-[230px] space-y-2">
                {CHANNELS.map((c, i) => (
                    <li key={c.id} className="flex items-center gap-2.5 rounded-2xl bg-white/[0.06] py-1.5 pl-1.5 pr-3 ring-1 ring-white/10">
                        <ChannelLogo id={c.id} size={30} />
                        <span className="flex-1 text-[13px] font-semibold text-white">{tr(c.label)}</span>
                        <span
                            className={`grid h-5 w-5 place-items-center rounded-full bg-emerald-400 text-neutral-950 transition-all duration-500 ${EASE} motion-reduce:transition-none ${
                                active ? "scale-100 opacity-100" : "scale-50 opacity-0"
                            }`}
                            style={{ transitionDelay: active ? `${700 + i * 180}ms` : "0ms" }}
                        >
                            <Check size={11} strokeWidth={3.5} aria-hidden="true" />
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

// Все диалоги в одном окне
const INBOX = [
    { id: "whatsapp" as ChannelId, name: "Айгерим", text: "Есть доставка по городу?", time: "12:04" },
    { id: "instagram" as ChannelId, name: "Тимур", text: "Есть в наличии размер M?", time: "12:01" },
    { id: "site" as ChannelId, name: "Алина", text: "Можно записаться на завтра?", time: "11:58" },
];

function InboxVisual({ active }: VisualProps) {
    const tr = useTr();
    const tabs = ["Все", "WhatsApp", "Instagram", "Сайт"];

    return (
        <div className="w-full max-w-[340px] rounded-[18px] bg-white p-3.5 text-neutral-900 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)] ring-1 ring-neutral-200">
            <div className="flex items-center gap-1.5 text-[12px] font-bold tracking-tight">
                <Inbox size={14} className="text-[#058447]" aria-hidden="true" />
                {tr("Все диалоги")}
            </div>
            <div className="mt-3 flex gap-1">
                {tabs.map((t, i) => (
                    <span
                        key={t}
                        className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${i === 0 ? "bg-neutral-950 text-white" : "bg-neutral-100 text-neutral-500"}`}
                    >
                        {tr(t)}
                    </span>
                ))}
            </div>
            <ul className="mt-3 space-y-1.5">
                {INBOX.map((m, i) => (
                    <li
                        key={m.id}
                        className={`flex items-center gap-2.5 rounded-xl bg-neutral-50 px-2.5 py-2 ring-1 ring-neutral-100 transition-all duration-500 ${EASE} motion-reduce:transition-none ${
                            active ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                        }`}
                        style={{ transitionDelay: active ? `${200 + i * 160}ms` : "0ms" }}
                    >
                        <ChannelLogo id={m.id} size={28} />
                        <span className="min-w-0 flex-1">
                            <span className="block text-[11.5px] font-bold">{m.name}</span>
                            <span className="block truncate text-[11px] text-neutral-500">{tr(m.text)}</span>
                        </span>
                        <span className="self-start font-mono text-[9.5px] tabular-nums text-neutral-400">{m.time}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

// Передача менеджеру
function HandoffVisual({ active }: VisualProps) {
    const tr = useTr();
    const appear = (delay: number) => ({
        className: `transition-all duration-500 ${EASE} motion-reduce:transition-none ${active ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`,
        style: { transitionDelay: active ? `${delay}ms` : "0ms" },
    });

    return (
        <div className="w-full max-w-[320px] rounded-[18px] bg-white p-3.5 text-neutral-900 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)] ring-1 ring-neutral-200">
            <div className="flex items-center gap-2 border-b border-neutral-100 pb-2.5">
                <ChannelLogo id="whatsapp" size={24} />
                <span className="text-[12px] font-bold tracking-tight">{tr("Диалог с клиентом")}</span>
            </div>
            <div className="mt-3 flex flex-col gap-2">
                <div {...appear(200)}>
                    <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-neutral-950 px-3 py-2 text-[11.5px] text-white">
                        {tr("Нужен индивидуальный расчёт для оптового заказа")}
                    </p>
                </div>
                <div {...appear(650)}>
                    <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-neutral-100 px-3 py-2 text-[11.5px] text-neutral-800">
                        {tr("Передаю ваш вопрос менеджеру — он свяжется с вами.")}
                    </p>
                </div>
                <div {...appear(1100)} className={`${appear(1100).className} flex justify-center pt-1`}>
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#E7F8EE] py-1 pl-1 pr-3 text-[11px] font-semibold text-[#058447]">
                        <span className="grid h-5 w-5 place-items-center rounded-full bg-[#058447] text-white">
                            <UserRound size={11} strokeWidth={2.5} aria-hidden="true" />
                        </span>
                        {tr("Диалог передан менеджеру")}
                    </span>
                </div>
            </div>
        </div>
    );
}

const ADVANTAGES: Advantage[] = [
    {
        icon: Database,
        title: "Одна база знаний",
        text: "Обновляете информацию один раз — ассистент сразу отвечает по-новому на сайте, в WhatsApp и Instagram.",
        Visual: KnowledgeVisual,
        span: "lg:col-span-12",
        dark: true,
    },
    {
        icon: Inbox,
        title: "Все диалоги в одном окне",
        text: "Сообщения из всех каналов собираются в одном месте — легко отслеживать каждую заявку.",
        Visual: InboxVisual,
        span: "lg:col-span-6",
        dark: false,
    },
    {
        icon: UserRound,
        title: "Передача менеджеру",
        text: "Сложный вопрос — ассистент передаёт диалог живому сотруднику.",
        Visual: HandoffVisual,
        span: "lg:col-span-6",
        dark: false,
    },
];

// ============================================================
// 02 — ЧТО ВХОДИТ В РАБОТУ
// ============================================================
function Includes() {
    const tr = useTr();
    return (
        <div className="border-y border-neutral-200">
            <Reveal>
                <div className="grid gap-8 py-10 sm:py-14 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-4">
                        <ChannelLogo id="all-in-one" size={44} ring="ring-white" />
                        <h3 className="mt-6 text-[28px] font-semibold leading-[1.08] tracking-[-0.04em] text-neutral-950 sm:text-[36px]">
                            {tr("Разработка и подключение")}
                        </h3>
                        <span className="mt-4 inline-flex rounded-full bg-neutral-100 px-3 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                            {tr("Разовая работа")}
                        </span>
                        <div className="mt-6 text-[28px] font-semibold tracking-[-0.03em] text-neutral-950 sm:text-[32px]">
                            {DEVELOPMENT_PRICE} <span className="text-neutral-400">{tr("сом")}</span>
                        </div>
                    </div>

                    <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:col-span-8 lg:pt-2">
                        {INCLUDES.map((item) => (
                            <li key={item} className="flex items-start gap-3 text-[16px] leading-snug text-neutral-700 sm:text-[18px]">
                                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#E7F8EE] text-[#058447]">
                                    <Check size={13} strokeWidth={3} aria-hidden="true" />
                                </span>
                                {tr(item)}
                            </li>
                        ))}
                    </ul>
                </div>
            </Reveal>
        </div>
    );
}

// ============================================================
// 03 — СТОИМОСТЬ
// ============================================================
function Pricing() {
    const tr = useTr();

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-3">
                {/* Разработка — разовый платёж */}
                <Reveal className="h-full">
                    <article className="relative flex h-full flex-col overflow-hidden rounded-[28px] bg-neutral-950 p-7 text-white sm:p-9">
                        <div aria-hidden className="absolute inset-0" style={gridLines("top right")} />
                        <div aria-hidden className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-500/25 blur-[100px]" />

                        <div className="relative flex items-center justify-between">
                            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-neutral-400">{tr("Разово")}</span>
                            <ChannelLogo id="all-in-one" size={26} />
                        </div>
                        <h3 className="relative mt-10 text-[24px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[28px]">{tr("Разработка и подключение")}</h3>
                        <p className="relative mt-2 max-w-[34ch] text-[15px] leading-relaxed text-neutral-400">
                            {tr("Настройка ассистента, единая база знаний и подключение трёх каналов.")}
                        </p>
                        <div className="relative mt-auto pt-10">
                            <span className="text-[44px] font-semibold leading-none tracking-[-0.045em] tabular-nums sm:text-[52px]">{DEVELOPMENT_PRICE}</span>
                            <span className="ml-2 text-[18px] font-medium text-neutral-400">{tr("сом")}</span>
                        </div>
                    </article>
                </Reveal>

                {/* Ежемесячные тарифы */}
                {PLANS.map((p, i) => (
                    <Reveal key={p.name} delay={(i + 1) * 100} className="h-full">
                        <Link
                            href="/contacts"
                            className={`group flex h-full flex-col rounded-[28px] border border-neutral-200/80 bg-white p-7 transition-all duration-500 ${EASE} hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_30px_60px_-25px_rgba(0,0,0,0.25)] motion-reduce:hover:translate-y-0 sm:p-9 ${FOCUS}`}
                        >
                            <div className="flex items-center justify-between">
                                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-neutral-400">{tr("Ежемесячно")}</span>
                                <span
                                    className={`flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 transition-all duration-500 ${EASE} group-hover:rotate-45 group-hover:border-neutral-950 group-hover:bg-neutral-950 group-hover:text-white`}
                                >
                                    <ArrowUpRight size={17} aria-hidden="true" />
                                </span>
                            </div>
                            <h3 className="mt-8 text-[24px] font-semibold leading-[1.1] tracking-[-0.03em] text-neutral-950 sm:text-[28px]">{p.name}</h3>

                            {p.features.length > 0 ? (
                                <ul className="mt-4 space-y-2.5">
                                    {p.features.map((f) => (
                                        <li key={f} className="flex items-start gap-2.5 text-[15px] leading-snug text-neutral-700">
                                            <Check size={16} strokeWidth={2.75} className="mt-0.5 shrink-0 text-[#058447]" aria-hidden="true" />
                                            {tr(f)}
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="mt-2 max-w-[34ch] text-[15px] leading-relaxed text-neutral-500">{tr("Ежемесячная оплата работы ассистента во всех каналах.")}</p>
                            )}

                            <div className="mt-auto pt-10">
                                <span className="text-[44px] font-semibold leading-none tracking-[-0.045em] tabular-nums text-neutral-950 sm:text-[52px]">{p.price}</span>
                                <span className="ml-2 text-[18px] font-medium text-neutral-400">{tr("сом / месяц")}</span>
                            </div>
                        </Link>
                    </Reveal>
                ))}
            </div>

            <Reveal>
                <p className="flex items-start gap-2.5 text-[15px] leading-relaxed text-neutral-500 sm:text-[16px]">
                    <Plus size={18} className="mt-0.5 shrink-0 text-neutral-400" aria-hidden="true" />
                    {tr("Разработка оплачивается один раз, затем — ежемесячный тариф на выбор: Standard или Pro. Поможем выбрать тариф под ваши задачи.")}
                </p>
            </Reveal>
        </div>
    );
}

// ============================================================
// 04 — ЭТАПЫ ЗАПУСКА
// ============================================================
function Steps() {
    const tr = useTr();
    return (
        <Reveal>
            <ol className="grid grid-cols-1 gap-px overflow-hidden rounded-[28px] bg-neutral-200/80 ring-1 ring-neutral-200/80 sm:grid-cols-2 lg:grid-cols-3">
                {STEPS.map((s, i) => (
                    <li key={s.title} className="group bg-white p-6 transition-colors duration-500 hover:bg-neutral-50 sm:p-8">
                        <span className="inline-flex h-10 min-w-10 items-center justify-center rounded-full border border-neutral-200 px-3 font-mono text-[13px] font-semibold tabular-nums text-neutral-950 transition-colors duration-500 group-hover:border-neutral-950 group-hover:bg-neutral-950 group-hover:text-white">
                            {String(i + 1).padStart(2, "0")}
                        </span>
                        <h3 className="mt-10 text-[20px] font-semibold leading-tight tracking-[-0.025em] text-neutral-950 sm:text-[22px]">{tr(s.title)}</h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-neutral-500">{tr(s.text)}</p>
                    </li>
                ))}
            </ol>
        </Reveal>
    );
}

// ============================================================
// 05 — FAQ
// ============================================================
function Faq() {
    const tr = useTr();
    const [open, setOpen] = useState<number | null>(0);
    const translatedFaq = FAQ.map((item) => ({ q: tr(item.q), a: tr(item.a) }));

    return (
        <>
            <FaqJsonLd items={translatedFaq} />
            <ul className="border-b border-neutral-200">
            {FAQ.map((item, i) => {
                const isOpen = open === i;
                const id = `aio-faq-${i}`;
                return (
                    <li key={item.q} className="border-t border-neutral-200">
                        <button
                            type="button"
                            onClick={() => setOpen(isOpen ? null : i)}
                            aria-expanded={isOpen}
                            aria-controls={id}
                            className={`group flex w-full items-start justify-between gap-6 rounded-xl py-6 text-left sm:py-7 ${FOCUS}`}
                        >
                            <span className="text-[18px] font-semibold leading-snug tracking-[-0.02em] text-neutral-950 sm:text-[22px]">{tr(item.q)}</span>
                            <span
                                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${EASE} ${
                                    isOpen ? "rotate-45 border-neutral-950 bg-neutral-950 text-white" : "border-neutral-200 text-neutral-500 group-hover:border-neutral-400 group-hover:text-neutral-950"
                                }`}
                            >
                                <Plus size={16} aria-hidden="true" />
                            </span>
                        </button>
                        <div
                            id={id}
                            className={`grid transition-[grid-template-rows] duration-500 ${EASE} motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                        >
                            <div className="overflow-hidden">
                                <p className="max-w-[64ch] pb-7 pr-12 text-[16px] leading-relaxed text-neutral-600 sm:text-[17px]">{tr(item.a)}</p>
                            </div>
                        </div>
                    </li>
                );
            })}
            </ul>
        </>
    );
}

// ============================================================
// СТРАНИЦА
// ============================================================
export default function AiAllInOnePage() {
    const tr = useTr();

    return (
        <main className="mx-auto max-w-[1544px] space-y-28 overflow-x-clip bg-white px-5 pb-32 pt-28 font-sans text-neutral-900 sm:space-y-40 sm:px-10">
            {/* HERO */}
            <Hero />

            {/* 01 / ПРЕИМУЩЕСТВА */}
            <section className="space-y-14 sm:space-y-20">
                <Reveal>
                    <SectionHeader num="01" label="Почему All-in-One">
                        {tr("Один ассистент")} <span className="block text-neutral-300">{tr("вместо трёх")}</span>
                    </SectionHeader>
                </Reveal>
                <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12">
                    {ADVANTAGES.map((item, i) => (
                        <Reveal key={item.title} delay={i === 2 ? 100 : 0} className={item.span}>
                            <AdvantageCard item={item} />
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* 02 / ЧТО ВХОДИТ В РАБОТУ */}
            <section className="space-y-14 sm:space-y-16">
                <Reveal>
                    <SectionHeader num="02" label="Что входит в работу">
                        {tr("Всё для запуска")} <span className="block text-neutral-300">{tr("в трёх каналах")}</span>
                    </SectionHeader>
                </Reveal>
                <Includes />
            </section>

            {/* 03 / СТОИМОСТЬ */}
            <section id="pricing" className="scroll-mt-28 space-y-14 sm:space-y-16">
                <Reveal>
                    <SectionHeader num="03" label="Стоимость">
                        {tr("Разработка")} <span className="block text-neutral-300">{tr("и ежемесячный тариф")}</span>
                    </SectionHeader>
                </Reveal>
                <Pricing />
            </section>

            {/* 04 / ЭТАПЫ */}
            <section className="space-y-14 sm:space-y-16">
                <Reveal>
                    <SectionHeader num="04" label="Этапы запуска">
                        {tr("От идеи")} <span className="block text-neutral-300">{tr("до запуска ассистента")}</span>
                    </SectionHeader>
                </Reveal>
                <Steps />
            </section>

            {/* 05 / FAQ */}
            <section className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
                <Reveal className="lg:col-span-4">
                    <div className="lg:sticky lg:top-28">
                        <SectionHeader num="05" label="FAQ">
                            {tr("Частые")} <span className="block text-neutral-300">{tr("вопросы")}</span>
                        </SectionHeader>
                    </div>
                </Reveal>
                <Reveal className="lg:col-span-8">
                    <Faq />
                </Reveal>
            </section>

            {/* 06 / ГАРАНТИИ */}
            <GuaranteeSection num="06" />

            {/* ФИНАЛЬНЫЙ CTA */}
            <FinalCta
                title="Запустим AI All-in-One для вашего бизнеса"
                text="Расскажите о задаче — подключим сайт, WhatsApp и Instagram к одному ассистенту."
            />
        </main>
    );
}
