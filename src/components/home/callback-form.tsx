"use client";

import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent, type KeyboardEvent } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, Check, ChevronDown, Loader2 } from "lucide-react";

// # — место под цифру. Длина номера = количество #.
const COUNTRIES = [
    { id: "kg", code: "+996", flag: "🇰🇬", mask: "(###) ###-###" },
    { id: "kz", code: "+7", flag: "🇰🇿", mask: "(###) ###-##-##" },
    { id: "uz", code: "+998", flag: "🇺🇿", mask: "(##) ###-##-##" },
    { id: "ru", code: "+7", flag: "🇷🇺", mask: "(###) ###-##-##" },
    { id: "us", code: "+1", flag: "🇺🇸", mask: "(###) ###-####" },
    { id: "by", code: "+375", flag: "🇧🇾", mask: "(##) ###-##-##" },
    { id: "am", code: "+374", flag: "🇦🇲", mask: "(##) ##-##-##" },
] as const;

type Country = (typeof COUNTRIES)[number];
type Status = "idle" | "sending" | "sent" | "error";

// Звонки по Кыргызстану — обычные, во все остальные страны — через WhatsApp
const HOME_COUNTRY = "kg";

const digitsIn = (mask: string) => mask.split("#").length - 1;

function applyMask(mask: string, digits: string) {
    let out = "";
    let i = 0;
    for (const ch of mask) {
        if (i >= digits.length) break;
        if (ch === "#") out += digits[i++];
        else out += ch;
    }
    return out;
}

// Официальный знак WhatsApp (Simple Icons, CC0)
function WhatsAppIcon({ className = "" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
    );
}

/* Выбор страны: свой список вместо системного (системный серый и не поддаётся стилям).
   Белое окно с чёрной рамкой в любой теме; строка под курсором — светло-серая. Клавиатура: ↑ ↓ Enter Esc, Tab закрывает. */
function CountryPicker({ value, onChange }: { value: Country; onChange: (c: Country) => void }) {
    const t = useTranslations("Landing.callback");
    const tc = useTranslations("Landing.countries");
    const id = useId();
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(0);
    const rootRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const listRef = useRef<HTMLUListElement>(null);

    const selectedIndex = COUNTRIES.findIndex((c) => c.id === value.id);

    const openList = () => {
        setActive(selectedIndex);
        setOpen(true);
    };

    const close = (focusButton = true) => {
        setOpen(false);
        if (focusButton) buttonRef.current?.focus();
    };

    const pick = (i: number) => {
        onChange(COUNTRIES[i]);
        setOpen(false);
    };

    // Фокус в список при открытии, закрытие по клику снаружи
    useEffect(() => {
        if (!open) return;
        listRef.current?.focus();
        const onDown = (e: MouseEvent) => {
            if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
        };
        document.addEventListener("mousedown", onDown);
        return () => document.removeEventListener("mousedown", onDown);
    }, [open]);

    const onButtonKey = (e: KeyboardEvent<HTMLButtonElement>) => {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            openList();
        }
    };

    const onListKey = (e: KeyboardEvent<HTMLUListElement>) => {
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setActive((i) => (i + 1) % COUNTRIES.length);
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive((i) => (i - 1 + COUNTRIES.length) % COUNTRIES.length);
        } else if (e.key === "Home") {
            e.preventDefault();
            setActive(0);
        } else if (e.key === "End") {
            e.preventDefault();
            setActive(COUNTRIES.length - 1);
        } else if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            pick(active);
        } else if (e.key === "Escape") {
            e.preventDefault();
            close();
        } else if (e.key === "Tab") {
            setOpen(false);
        }
    };

    return (
        <div ref={rootRef} className="relative h-full shrink-0">
            <button
                ref={buttonRef}
                type="button"
                onClick={() => (open ? close() : openList())}
                onKeyDown={onButtonKey}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-controls={`${id}-list`}
                aria-label={`${t("countryLabel")}: ${tc(value.id)} ${value.code}`}
                className={`flex h-full cursor-pointer items-center gap-1.5 rounded-full pl-4 pr-3 text-[15px] font-semibold tabular-nums text-home-fg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-fg ${
                    open ? "bg-home-line/[0.12]" : "bg-home-line/[0.06] hover:bg-home-line/[0.1]"
                }`}
            >
                <span aria-hidden="true">{value.flag}</span>
                {value.code}
                <ChevronDown
                    size={15}
                    aria-hidden="true"
                    className={`text-home-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                />
            </button>

            {open && (
                <ul
                    ref={listRef}
                    id={`${id}-list`}
                    role="listbox"
                    tabIndex={-1}
                    aria-label={t("countryLabel")}
                    aria-activedescendant={`${id}-opt-${active}`}
                    onKeyDown={onListKey}
                    className="absolute left-0 top-[calc(100%+10px)] z-50 w-[260px] overflow-hidden rounded-2xl bg-white p-1.5 text-neutral-950 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] ring-[1.5px] ring-neutral-950 outline-none"
                >
                    {COUNTRIES.map((c, i) => {
                        const selected = c.id === value.id;
                        const highlighted = i === active;
                        return (
                            <li
                                key={c.id}
                                id={`${id}-opt-${i}`}
                                role="option"
                                aria-selected={selected}
                                onMouseEnter={() => setActive(i)}
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={() => pick(i)}
                                className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] text-neutral-950 transition-colors ${
                                    highlighted ? "bg-neutral-100" : ""
                                } ${selected ? "font-semibold" : ""}`}
                            >
                                <span aria-hidden="true" className="text-[17px] leading-none">
                                    {c.flag}
                                </span>
                                <span className="flex-1 truncate">{tc(c.id)}</span>
                                <span className="tabular-nums text-neutral-500">{c.code}</span>
                                <Check
                                    size={15}
                                    strokeWidth={2.6}
                                    aria-hidden="true"
                                    className={selected ? "opacity-100" : "opacity-0"}
                                />
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}

export function CallbackForm() {
    const t = useTranslations("Landing.callback");
    const [country, setCountry] = useState<Country>(COUNTRIES[0]);
    const [digits, setDigits] = useState("");
    const [status, setStatus] = useState<Status>("idle");
    const [error, setError] = useState<string | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const need = digitsIn(country.mask);
    const international = country.id !== HOME_COUNTRY;

    const onPhone = (e: ChangeEvent<HTMLInputElement>) => {
        setDigits(e.target.value.replace(/\D/g, "").slice(0, need));
        if (error) setError(null);
    };

    const onCountry = (next: Country) => {
        setCountry(next);
        setDigits("");
        setError(null);
        inputRef.current?.focus();
    };

    const onSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (digits.length < need) {
            setError(t("errorPhone"));
            inputRef.current?.focus();
            return;
        }
        setStatus("sending");
        setError(null);
        try {
            const res = await fetch("/api/leads", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    serviceId: "other",
                    serviceName: t("leadService"),
                    clientName: t("leadClient"),
                    countryCode: country.code,
                    phoneNumber: applyMask(country.mask, digits),
                    contactPreference: "call",
                }),
            });
            const data = await res.json().catch(() => null);
            if (!res.ok || !data?.success) throw new Error("send");
            setStatus("sent");
            setDigits("");
        } catch {
            setStatus("error");
            setError(t("errorSend"));
        }
    };

    if (status === "sent") {
        return (
            <div role="status" className="flex min-h-[58px] items-center gap-3 rounded-full border border-home-accent/25 bg-home-accent/10 px-5 text-[16px] font-medium text-home-accent">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-home-accent text-home-bg">
                    <Check size={17} strokeWidth={2.6} aria-hidden="true" />
                </span>
                {t("success")}
            </div>
        );
    }

    return (
        <form onSubmit={onSubmit} noValidate className="w-full">
            <div
                className={`flex h-[60px] items-center rounded-full border bg-home-raised/70 p-1.5 backdrop-blur-md transition-[border-color,box-shadow] focus-within:border-home-line/40 focus-within:shadow-[0_0_0_4px_rgb(var(--h-line)/0.06)] ${
                    error ? "border-danger" : "border-home-line/15"
                }`}
            >
                <CountryPicker value={country} onChange={onCountry} />

                <label className="h-full min-w-0 flex-1">
                    <span className="sr-only">{t("phoneLabel")}</span>
                    <input
                        ref={inputRef}
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel-national"
                        value={applyMask(country.mask, digits)}
                        onChange={onPhone}
                        placeholder={country.mask.replace(/#/g, "0")}
                        aria-invalid={Boolean(error)}
                        aria-describedby={[international && "callback-note", error && "callback-error"].filter(Boolean).join(" ") || undefined}
                        className="h-full w-full bg-transparent px-3 text-[16px] font-medium tabular-nums text-home-fg outline-none placeholder:text-home-subtle sm:px-4"
                    />
                </label>

                <button
                    type="submit"
                    disabled={status === "sending"}
                    aria-label={t("submit")}
                    className="group inline-flex aspect-square h-full shrink-0 items-center justify-center rounded-full bg-home-btn text-[15px] font-semibold text-home-btn-fg transition-opacity hover:opacity-90 disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-home-fg"
                >
                    <span className="sr-only">{status === "sending" ? t("sending") : t("submit")}</span>
                    {status === "sending" ? (
                        <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                    ) : (
                        <ArrowRight size={18} strokeWidth={2.2} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
                    )}
                </button>
            </div>

            {error && (
                <p id="callback-error" aria-live="polite" className="mt-2.5 pl-5 text-[14px] text-danger">
                    {error}
                </p>
            )}

            {/* Только для зарубежного номера: звоним через WhatsApp */}
            {international && (
                <p id="callback-note" aria-live="polite" className="mt-3 flex items-center gap-2 pl-5 text-[13px] font-medium leading-snug text-home-fg">
                    <WhatsAppIcon className="size-4 shrink-0 text-[#25D366]" />
                    {t("whatsappNote")}
                </p>
            )}
        </form>
    );
}
