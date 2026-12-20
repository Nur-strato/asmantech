"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { CallbackForm } from "./callback-form";
import { Reveal } from "./reveal";
import { CONTAINER, DARK_CARD, DarkCardBackdrop, ListTitle, PanelHead, PrimaryButton, SHEET } from "./ui";

const CHANNELS = [
    { key: "phone", value: "+996 755 275 270", href: "tel:+996755275270", copy: "+996755275270" },
    { key: "whatsapp", value: "+996 755 275 270", href: "https://wa.me/996755275270", copy: "+996755275270" },
    { key: "telegram", value: "@AsmanTech", href: "https://t.me/AsmanTech", copy: "@AsmanTech" },
    { key: "email", value: "hello@asmantech.com", href: "mailto:hello@asmantech.com", copy: "hello@asmantech.com" },
] as const;

// Слева — заголовок и список каналов (как перечень на «Акциях»), справа — тёмная карточка с формой звонка
export function ContactCta() {
    const t = useTranslations("Landing.contact");
    const [copied, setCopied] = useState<string | null>(null);

    const copy = async (key: string, value: string) => {
        try {
            await navigator.clipboard.writeText(value);
            setCopied(key);
            setTimeout(() => setCopied((c) => (c === key ? null : c)), 1800);
        } catch {
            /* буфер обмена недоступен — ссылка рядом всё равно работает */
        }
    };

    return (
        <section id="contact" className={`${CONTAINER} scroll-mt-28`}>
            <div className={SHEET}>
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-7">
                        <Reveal>
                            <PanelHead
                                title={
                                    <>
                                        {t("title1")} {t("title2")}
                                    </>
                                }
                                desc={t("lead")}
                            />
                            <div className="mt-8">
                                <PrimaryButton href="/contacts">{t("cta")}</PrimaryButton>
                            </div>
                        </Reveal>

                        <div className="mt-10 sm:mt-12">
                            <ListTitle>{t("channelsTitle")}</ListTitle>
                            <ul>
                                {CHANNELS.map((c, i) => (
                                    <li key={c.key} className="group flex items-center gap-4 border-b border-home-line/10 py-4 sm:py-5">
                                        <span className="w-7 shrink-0 font-mono text-[11px] tabular-nums text-home-subtle">
                                            {String(i + 1).padStart(2, "0")}
                                        </span>{" "}
                                        <span className="w-24 shrink-0 text-[15px] text-home-muted sm:w-32">{t(`channels.${c.key}`)}</span>{" "}
                                        <a
                                            href={c.href}
                                            target={c.href.startsWith("http") ? "_blank" : undefined}
                                            rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                            className="flex min-w-0 flex-1 items-center gap-2 rounded-md text-[17px] font-semibold tracking-[-0.02em] text-home-fg transition-colors hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-brand/70 sm:text-[20px]"
                                        >
                                            <span className="truncate">{c.value}</span>
                                            <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 opacity-40 transition-transform group-hover:rotate-45" />
                                        </a>
                                        <button
                                            type="button"
                                            onClick={() => copy(c.key, c.copy)}
                                            aria-label={`${t("copy")}: ${c.value}`}
                                            className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-home-subtle ring-1 ring-home-line/10 transition-colors hover:text-home-fg hover:ring-home-line/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-brand/70"
                                        >
                                            {copied === c.key ? (
                                                <Check size={15} strokeWidth={2.6} className="text-home-accent" aria-hidden="true" />
                                            ) : (
                                                <Copy size={14} aria-hidden="true" />
                                            )}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                            <p aria-live="polite" className="sr-only">
                                {copied ? t("copied") : ""}
                            </p>
                        </div>
                    </div>

                    {/* Тёмная карточка с формой — как выделенная вкладка «Акций» */}
                    <div className="lg:col-span-5">
                        <Reveal delay={120} className="relative z-20 lg:sticky lg:top-28">
                            <div className={`home-dark-scope ${DARK_CARD} !overflow-visible px-6 pb-7 pt-6 sm:px-8 sm:pb-8`}>
                                <DarkCardBackdrop />
                                <div className="relative">
                                    <span className="inline-block rounded-full bg-black/35 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-white/90 ring-1 ring-white/15 backdrop-blur-md">
                                        {t("callbackBadge")}
                                    </span>
                                    <h3 className="mt-10 text-[34px] font-semibold leading-[0.98] tracking-[-0.05em] text-white sm:mt-14 sm:text-[42px]">
                                        {t("callbackHeading")}
                                    </h3>
                                    <div className="mt-8 border-t border-white/[0.08] pt-6">
                                        <CallbackForm />
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
}
