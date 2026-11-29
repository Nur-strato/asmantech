"use client";

/* ============================================================
   UI ЧАТОВ ДЛЯ СТРАНИЦ AI-ЧАТБОТОВ
   Каналы, плитки-иконки, окно чата с «живой» перепиской.
   ============================================================ */

import React, { useEffect, useRef, useState } from "react";
import { Globe, MessageCircle, Send, Camera, Building2, Bot, Paperclip, type LucideIcon } from "lucide-react";
import { useTr } from "@/i18n/tr";
import { prefersReducedMotion } from "../seo-opt/shared";

/* ------------------------------------------------------------
   Типы
   ------------------------------------------------------------ */
export type ChannelId = "site" | "whatsapp" | "telegram" | "instagram" | "corporate";

export type Msg = { from: "user" | "bot"; text: string; buttons?: string[] };

type Channel = {
    label: string;
    icon: LucideIcon;
    /** фон плитки-иконки */
    tile: string;
    /** фон области переписки */
    body: string;
    /** пузырь клиента */
    user: string;
    /** пузырь бота */
    bot: string;
    /** кнопки под ответом бота */
    button: string;
};

/* ------------------------------------------------------------
   Каналы
   ------------------------------------------------------------ */
export const CHANNELS: Record<ChannelId, Channel> = {
    site: {
        label: "Сайт",
        icon: Globe,
        tile: "bg-[#058447] text-white",
        body: "bg-neutral-50",
        user: "bg-neutral-950 text-white",
        bot: "bg-white text-neutral-900 ring-1 ring-neutral-200/80",
        button: "bg-white text-[#058447] ring-1 ring-[#058447]/30",
    },
    whatsapp: {
        label: "WhatsApp",
        icon: MessageCircle,
        tile: "bg-[#25D366] text-white",
        body: "bg-[#EFEAE2]",
        user: "bg-[#D9FDD3] text-neutral-900",
        bot: "bg-white text-neutral-900",
        button: "bg-white text-[#008069] ring-1 ring-[#008069]/25",
    },
    telegram: {
        label: "Telegram",
        icon: Send,
        tile: "bg-[#229ED9] text-white",
        body: "bg-[#DCE8F2]",
        user: "bg-[#2AABEE] text-white",
        bot: "bg-white text-neutral-900",
        button: "bg-white/80 text-[#168ACD] ring-1 ring-[#168ACD]/25",
    },
    instagram: {
        label: "Instagram",
        icon: Camera,
        tile: "bg-[linear-gradient(45deg,#F58529_0%,#DD2A7B_50%,#8134AF_100%)] text-white",
        body: "bg-white",
        user: "bg-[linear-gradient(135deg,#8134AF,#DD2A7B)] text-white",
        bot: "bg-neutral-100 text-neutral-900",
        button: "bg-white text-[#C13584] ring-1 ring-[#C13584]/25",
    },
    corporate: {
        label: "Для команды",
        icon: Building2,
        tile: "bg-purple-600 text-white",
        body: "bg-neutral-50",
        user: "bg-purple-600 text-white",
        bot: "bg-white text-neutral-900 ring-1 ring-neutral-200/80",
        button: "bg-white text-purple-700 ring-1 ring-purple-300",
    },
};

/* ------------------------------------------------------------
   Плитка канала
   ------------------------------------------------------------ */
export function ChannelTile({ id, size = 36 }: { id: ChannelId; size?: number }) {
    const c = CHANNELS[id];
    const Icon = c.icon;
    return (
        <span
            aria-hidden="true"
            className={`inline-flex shrink-0 items-center justify-center ${c.tile}`}
            style={{ width: size, height: size, borderRadius: Math.round(size * 0.32) }}
        >
            <Icon size={Math.round(size * 0.5)} strokeWidth={2} />
        </span>
    );
}

/* ------------------------------------------------------------
   Анимации (подключить один раз на странице)
   ------------------------------------------------------------ */
export function ChatKeyframes() {
    return (
        <style>{`
@keyframes chat-in { from { opacity: 0; transform: translateY(6px) scale(.98); } to { opacity: 1; transform: none; } }
@keyframes chat-dot { 0%, 80%, 100% { opacity: .3; transform: translateY(0); } 40% { opacity: 1; transform: translateY(-3px); } }
@media (prefers-reduced-motion: reduce) { .chat-anim { animation: none !important; } }
`}</style>
    );
}

/* ------------------------------------------------------------
   Пошаговое появление сообщений
   count — сколько сообщений; run — запускать ли (обычно «в зоне видимости»);
   resetKey — сменился → переписка начинается заново;
   froms — кто пишет каждое сообщение (перед ответом бота показывается «печатает…»).
   По умолчанию считается, что клиент и бот пишут по очереди, начиная с клиента.
   ------------------------------------------------------------ */
export function useChatProgress(count: number, run: boolean, resetKey?: string | number, froms?: Msg["from"][]) {
    const [shown, setShown] = useState(0);
    const [typing, setTyping] = useState(false);
    const done = useRef(false);
    const fromsKey = froms?.join(",") ?? "";

    // новый сценарий — начинаем сначала
    useEffect(() => {
        done.current = false;
        setShown(0);
        setTyping(false);
    }, [resetKey]);

    useEffect(() => {
        if (!run || done.current) return;
        if (prefersReducedMotion()) {
            done.current = true;
            setShown(count);
            setTyping(false);
            return;
        }

        const list = fromsKey ? (fromsKey.split(",") as Msg["from"][]) : null;
        const timers: ReturnType<typeof setTimeout>[] = [];
        let t = 350;
        setShown(0);
        setTyping(false);

        for (let i = 0; i < count; i++) {
            const bot = list ? list[i] === "bot" : i % 2 === 1;
            if (bot) {
                timers.push(setTimeout(() => setTyping(true), t));
                t += 1000;
            }
            timers.push(
                setTimeout(() => {
                    setTyping(false);
                    setShown(i + 1);
                    if (i === count - 1) done.current = true;
                }, t),
            );
            t += bot ? 900 : 650;
        }
        return () => timers.forEach(clearTimeout);
    }, [run, count, resetKey, fromsKey]);

    return { shown, typing };
}

/* ------------------------------------------------------------
   Сообщение
   ------------------------------------------------------------ */
export function Bubble({ m, tone = "site" }: { m: Msg; tone?: ChannelId }) {
    const tr = useTr();
    const c = CHANNELS[tone];
    const mine = m.from === "user";

    return (
        <div className={`chat-anim flex flex-col gap-1.5 animate-[chat-in_0.35s_ease-out_both] ${mine ? "items-end" : "items-start"}`}>
            <div
                className={`max-w-[85%] whitespace-pre-line rounded-[16px] px-3 py-2 text-[13px] leading-snug shadow-[0_1px_1px_rgba(0,0,0,0.06)] ${
                    mine ? `rounded-br-[6px] ${c.user}` : `rounded-bl-[6px] ${c.bot}`
                }`}
            >
                {tr(m.text)}
            </div>
            {!mine && m.buttons && m.buttons.length > 0 && (
                <div className="flex max-w-[90%] flex-wrap gap-1.5">
                    {m.buttons.map((b) => (
                        <span key={b} className={`rounded-full px-2.5 py-1 text-[11.5px] font-semibold ${c.button}`}>
                            {tr(b)}
                        </span>
                    ))}
                </div>
            )}
        </div>
    );
}

/* ------------------------------------------------------------
   «Печатает…»
   ------------------------------------------------------------ */
export function Typing() {
    const tr = useTr();
    return (
        <div className="chat-anim flex animate-[chat-in_0.25s_ease-out_both] items-start" role="status" aria-label={tr("Бот печатает")}>
            <span className="inline-flex items-center gap-1 rounded-[16px] rounded-bl-[6px] bg-white px-3 py-2.5 ring-1 ring-neutral-200/80">
                {[0, 1, 2].map((i) => (
                    <span
                        key={i}
                        className="chat-anim h-1.5 w-1.5 rounded-full bg-neutral-400 animate-[chat-dot_1s_ease-in-out_infinite]"
                        style={{ animationDelay: `${i * 0.15}s` }}
                    />
                ))}
            </span>
        </div>
    );
}

/* ------------------------------------------------------------
   Окно чата
   ------------------------------------------------------------ */
export function ChatWindow({
                               channel,
                               title,
                               subtitle = "онлайн",
                               messages,
                               run,
                               resetKey,
                               height = "h-[240px]",
                           }: {
    channel: ChannelId;
    title: string;
    subtitle?: string;
    messages: Msg[];
    run: boolean;
    resetKey?: string | number;
    /** высота области переписки, класс Tailwind */
    height?: string;
}) {
    const tr = useTr();
    const c = CHANNELS[channel];
    const { shown, typing } = useChatProgress(
        messages.length,
        run,
        resetKey,
        messages.map((m) => m.from),
    );

    return (
        <div className="w-full overflow-hidden rounded-[20px] bg-white text-left shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] ring-1 ring-black/5">
            {/* Шапка */}
            <div className="flex items-center gap-3 border-b border-neutral-100 px-4 py-3">
                <span className="relative">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-950 text-white">
                        <Bot size={17} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span className="absolute -bottom-0.5 -right-0.5 rounded-[7px] ring-2 ring-white">
                        <ChannelTile id={channel} size={16} />
                    </span>
                </span>
                <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13.5px] font-semibold leading-tight text-neutral-950">{tr(title)}</span>
                    <span className="mt-0.5 flex items-center gap-1.5 text-[11.5px] text-neutral-500">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        {tr(subtitle)}
                    </span>
                </span>
                <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[10px] font-semibold text-neutral-500">{tr(c.label)}</span>
            </div>

            {/* Переписка: новые сообщения снизу, старые уходят вверх */}
            <div className={`flex flex-col justify-end gap-2 overflow-hidden px-3.5 py-3 ${height} ${c.body}`} aria-live="polite">
                {messages.slice(0, shown).map((m, i) => (
                    <Bubble key={`${resetKey ?? ""}-${i}`} m={m} tone={channel} />
                ))}
                {typing && <Typing />}
            </div>

            {/* Поле ввода (декоративное) */}
            <div aria-hidden="true" className="flex items-center gap-2 border-t border-neutral-100 px-3 py-2.5">
                <Paperclip size={15} className="text-neutral-400" />
                <span className="flex-1 truncate rounded-full bg-neutral-100 px-3 py-1.5 text-[12px] text-neutral-400">{tr("Сообщение…")}</span>
                <span className={`flex h-7 w-7 items-center justify-center rounded-full ${c.tile}`}>
                    <Send size={13} strokeWidth={2.25} />
                </span>
            </div>
        </div>
    );
}
