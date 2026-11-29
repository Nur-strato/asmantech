"use client";

/* ============================================================
   МОКАПЫ ДЛЯ РАЗДЕЛА AUDITS
   Карточки направлений, первые экраны страниц услуг, блоки результата.
   Все мокапы «оживают», когда active = true (элемент в зоне видимости).
   ============================================================ */

import React from "react";
import { ArrowRight, Bug, Check, Flame, RefreshCw, ShieldCheck, TriangleAlert, Wrench, FileText, type LucideIcon } from "lucide-react";
import { useTr } from "@/i18n/tr";
import { EASE, useCountUp } from "../seo-opt/shared";

export type VisualProps = { active: boolean };

/** Белая карточка на тёмном фоне */
const CARD = "rounded-[18px] bg-white p-4 text-neutral-900 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.8)] ring-1 ring-black/5";

/** Появление элемента мокапа с задержкой */
export const appear = (active: boolean, delay: number, from = "translate-y-2") => ({
    className: `transition-all duration-500 ${EASE} motion-reduce:transition-none ${active ? "translate-x-0 translate-y-0 opacity-100" : `${from} opacity-0`}`,
    style: { transitionDelay: active ? `${delay}ms` : "0ms" } as React.CSSProperties,
});

// ============================================================
// ОЦЕНКА 0–100: зелёный — хорошо, жёлтый — есть что улучшить, красный — критично
// ============================================================
type Tone = "good" | "warn" | "bad";
const scoreTone = (v: number): Tone => (v >= 80 ? "good" : v >= 60 ? "warn" : "bad");
const TONE: Record<Tone, { bar: string; text: string; stroke: string }> = {
    good: { bar: "bg-emerald-500", text: "text-emerald-600", stroke: "#10B981" },
    warn: { bar: "bg-amber-400", text: "text-amber-600", stroke: "#F59E0B" },
    bad: { bar: "bg-rose-500", text: "text-rose-600", stroke: "#F43F5E" },
};

export function ScoreRing({ value, active, size = 88 }: { value: number; active: boolean; size?: number }) {
    const shown = useCountUp(value, active, 1600);
    const r = 40;
    const c = 2 * Math.PI * r;
    const tone = TONE[scoreTone(shown)];

    return (
        <span className="relative inline-grid shrink-0 place-items-center" style={{ width: size, height: size }}>
            <svg viewBox="0 0 100 100" width={size} height={size} className="-rotate-90" aria-hidden="true">
                <circle cx="50" cy="50" r={r} fill="none" stroke="currentColor" strokeWidth="9" className="text-neutral-100" />
                <circle cx="50" cy="50" r={r} fill="none" stroke={tone.stroke} strokeWidth="9" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - shown / 100)} />
            </svg>
            <span className={`absolute font-bold tabular-nums tracking-tight ${tone.text}`} style={{ fontSize: Math.round(size * 0.3) }}>
                {shown}
            </span>
        </span>
    );
}

// ============================================================
// РАМКА БРАУЗЕРА ДЛЯ КАРТОЧЕК (как на странице SEO — низ обрезан краем карточки)
// ============================================================
export function CardFrame({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
    return (
        <div className="w-full overflow-hidden rounded-t-[14px] border-2 border-b-0 border-[#2A2A2A] bg-[#1A1A1A] shadow-2xl">
            <div className="flex items-center gap-1.5 px-3 py-2">
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <span className="ml-2 flex-1 truncate rounded-md bg-white/[0.06] px-2 py-0.5 font-mono text-[8.5px] text-neutral-400">yoursite.com</span>
            </div>
            <div className={dark ? "bg-[#0A0D14] text-white" : "bg-white text-neutral-900"}>{children}</div>
        </div>
    );
}

// ============================================================
// ДАННЫЕ МОКАПОВ
// ============================================================

// Код с замечаниями
type CodeLine = { tokens: [string, string][]; note?: { text: string; tone: "bad" | "warn" } };

const K = "text-[#FF7AB2]"; // ключевые слова
const F = "text-[#67B7A4]"; // функции
const P = "text-neutral-300"; // остальное

const CODE_LINES: CodeLine[] = [
    { tokens: [["async function ", K], ["loadOrders", F], ["(id) {", P]] },
    { tokens: [["  const ", K], ["res = ", P], ["await ", K], ["fetch", F], ["(api + id)", P]], note: { text: "Нет обработки ошибок", tone: "bad" } },
    { tokens: [["  const ", K], ["data = ", P], ["await ", K], ["res.", P], ["json", F], ["()", P]] },
    { tokens: [["  // копия из cart.ts", "text-neutral-500"]], note: { text: "Дублирование кода", tone: "warn" } },
    { tokens: [["  return ", K], ["data.items.", P], ["map", F], ["(calc)", P]] },
    { tokens: [["}", P]] },
];

// Уровни критичности
type Level = "Critical" | "High" | "Medium" | "OK";
const LEVEL: Record<Level, string> = {
    Critical: "bg-rose-100 text-rose-700",
    High: "bg-orange-100 text-orange-700",
    Medium: "bg-amber-100 text-amber-700",
    OK: "bg-emerald-100 text-emerald-700",
};

const SCAN_ROWS: { label: string; level: Level }[] = [
    { label: "SQL Injection", level: "Critical" },
    { label: "XSS", level: "High" },
    { label: "Уязвимые пакеты (CVE)", level: "Medium" },
    { label: "CSRF-защита", level: "OK" },
];

// Метрики скорости до и после
const METRICS = [
    { name: "LCP", before: "4,8 с", after: "1,1 с" },
    { name: "INP", before: "420 мс", after: "90 мс" },
    { name: "CLS", before: "0,31", after: "0,02" },
];

// ============================================================
// КАРТОЧКИ НАПРАВЛЕНИЙ (главная страница раздела)
// ============================================================

// 01 — Code Audit: код-ревью
export function CodeMockup({ active }: VisualProps) {
    const tr = useTr();
    const quality = useCountUp(71, active, 1400);

    return (
        <CardFrame dark>
            <div className="space-y-2.5 p-3.5">
                <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-tight">Code review</span>
                    <span className="rounded-full bg-amber-400/15 px-2 py-0.5 text-[8px] font-semibold text-amber-200">{tr("2 замечания")}</span>
                </div>

                <div className="rounded-md bg-white/[0.04] px-1.5 py-2 font-mono text-[8.5px] leading-[1.75] ring-1 ring-white/10">
                    {CODE_LINES.slice(0, 5).map((ln, i) => {
                        const a = appear(active, 150 + i * 100, "-translate-x-1");
                        const flag = ln.note?.tone;
                        return (
                            <div
                                key={i}
                                className={`flex gap-2 rounded px-1 ${flag === "bad" ? "bg-rose-500/15" : flag === "warn" ? "bg-amber-400/15" : ""} ${a.className}`}
                                style={a.style}
                            >
                                <span className="w-2.5 shrink-0 text-right text-neutral-600">{i + 1}</span>
                                <span className="truncate whitespace-pre">
                                    {ln.tokens.map(([t, c], j) => (
                                        <span key={j} className={c}>
                                            {tr(t)}
                                        </span>
                                    ))}
                                </span>
                            </div>
                        );
                    })}
                </div>

                <div className="flex items-center gap-2 pb-1">
                    <span className="w-[74px] shrink-0 text-[8px] text-neutral-400">{tr("Качество кода")}</span>
                    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                        <span
                            className={`block h-full origin-left rounded-full bg-amber-400 transition-transform duration-1000 ${EASE} motion-reduce:transition-none`}
                            style={{ width: "71%", transform: active ? "scaleX(1)" : "scaleX(0)", transitionDelay: active ? "500ms" : "0ms" }}
                        />
                    </span>
                    <span className="w-5 text-right text-[9px] font-bold tabular-nums text-amber-300">{quality}</span>
                </div>
            </div>
        </CardFrame>
    );
}

// 02 — Security Audit: сканирование уязвимостей
export function SecurityMockup({ active }: VisualProps) {
    const tr = useTr();
    return (
        <CardFrame>
            <div className="space-y-2.5 p-3.5">
                <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-tight">Security scan</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[8px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                        <span className="h-1 w-1 rounded-full bg-emerald-500" />
                        OWASP Top 10
                    </span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-neutral-100">
                    <div
                        className={`h-full origin-left rounded-full bg-emerald-500 transition-transform duration-[1600ms] ${EASE} motion-reduce:transition-none`}
                        style={{ transform: active ? "scaleX(1)" : "scaleX(0)" }}
                    />
                </div>
                <ul className="space-y-1.5 pb-1">
                    {SCAN_ROWS.map((r, i) => {
                        const a = appear(active, 250 + i * 200);
                        const ok = r.level === "OK";
                        return (
                            <li key={r.label} className={a.className} style={a.style}>
                                <div className="flex items-center gap-2 rounded-md bg-neutral-50 px-2 py-1.5 ring-1 ring-neutral-100">
                                    <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${ok ? "bg-emerald-500" : r.level === "Critical" ? "bg-red-500" : "bg-amber-400"}`} />
                                    <span className="min-w-0 flex-1 truncate text-[9px] font-medium text-neutral-700">{tr(r.label)}</span>
                                    <span className={`rounded-full px-1.5 py-0.5 text-[7.5px] font-bold ${LEVEL[r.level]}`}>{r.level}</span>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </CardFrame>
    );
}

// 03 — Performance Audit: PageSpeed до и после
export function PerformanceMockup({ active }: VisualProps) {
    const tr = useTr();
    return (
        <CardFrame>
            <div className="space-y-2.5 p-3.5">
                <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-tight">PageSpeed</span>
                    <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[8px] font-semibold text-neutral-500">{tr("до → после")}</span>
                </div>
                <div className="grid grid-cols-5 items-center gap-3 pb-1">
                    <div className="col-span-2 grid place-items-center">
                        <ScoreRing value={97} active={active} size={74} />
                    </div>
                    <ul className="col-span-3 space-y-1.5">
                        {METRICS.map((m, i) => {
                            const a = appear(active, 900 + i * 160, "translate-x-1");
                            return (
                                <li key={m.name} className="flex items-center gap-1.5 rounded-md bg-neutral-50 px-2 py-1 ring-1 ring-neutral-100">
                                    <span className="w-6 font-mono text-[8px] font-bold text-neutral-500">{m.name}</span>
                                    <span className="flex-1 text-[8.5px] tabular-nums text-neutral-400 line-through">{tr(m.before)}</span>
                                    <span className={`text-[9px] font-bold tabular-nums text-emerald-600 ${a.className}`} style={a.style}>
                                        {tr(m.after)}
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                </div>
                <div className="flex items-center justify-between border-t border-neutral-100 pb-1 pt-2">
                    <span className="text-[8.5px] text-neutral-500">Core Web Vitals</span>
                    <span className="inline-flex items-center gap-1 text-[9px] font-bold text-emerald-600">
                        <Check size={9} strokeWidth={3.5} aria-hidden="true" />
                        {tr("Зелёная зона")}
                    </span>
                </div>
            </div>
        </CardFrame>
    );
}

// 04 — UI/UX Audit: экран с тепловой картой и замечаниями
const HEAT_MINI = [
    { left: 6, top: 76, size: 70, delay: 200 },
    { left: 84, top: 76, size: 70, delay: 350 },
    { left: 14, top: -6, size: 48, delay: 500 },
];
const PINS_MINI = [
    { n: 1, left: 118, top: 4, delay: 700 },
    { n: 2, left: 52, top: 52, delay: 900, hot: true },
    { n: 3, left: 196, top: 88, delay: 1100 },
];

export function UxMockup({ active }: VisualProps) {
    const tr = useTr();
    return (
        <CardFrame>
            <div className="space-y-2 p-3.5">
                <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-tight">{tr("Карта кликов")}</span>
                    <span className="rounded-full bg-violet-50 px-2 py-0.5 text-[8px] font-semibold text-violet-700 ring-1 ring-violet-200">{tr("3 замечания")}</span>
                </div>
                <div className="relative h-[124px] rounded-md bg-neutral-50 px-3 pt-2.5 ring-1 ring-neutral-100">
                    <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-[3px] bg-neutral-900" />
                        <span className="h-1 w-6 rounded-full bg-neutral-200" />
                        <span className="h-1 w-6 rounded-full bg-neutral-200" />
                        <span className="h-1 w-6 rounded-full bg-neutral-200" />
                    </div>
                    <div className="mt-2.5 space-y-1">
                        <span className="block h-2 w-3/4 rounded-full bg-neutral-800" />
                        <span className="block h-1 w-1/2 rounded-full bg-neutral-200" />
                    </div>
                    <span className="mt-2 inline-flex rounded-full bg-neutral-200/70 px-2 py-0.5 text-[7px] font-semibold text-neutral-400">{tr("Купить")}</span>
                    <div className="mt-2 grid grid-cols-3 gap-1">
                        {["from-amber-200 to-orange-300", "from-sky-200 to-indigo-300", "from-rose-200 to-pink-300"].map((t) => (
                            <span key={t} className={`h-7 rounded-md bg-gradient-to-br ${t}`} />
                        ))}
                    </div>

                    {HEAT_MINI.map((h, i) => (
                        <span
                            key={i}
                            aria-hidden
                            className={`pointer-events-none absolute rounded-full transition-opacity duration-700 motion-reduce:transition-none ${active ? "opacity-100" : "opacity-0"}`}
                            style={{
                                left: h.left,
                                top: h.top,
                                width: h.size,
                                height: h.size,
                                background: "radial-gradient(circle, rgba(244,63,94,0.45) 0%, rgba(251,191,36,0.3) 42%, transparent 70%)",
                                transitionDelay: active ? `${h.delay}ms` : "0ms",
                            }}
                        />
                    ))}
                    {PINS_MINI.map((p) => {
                        const a = appear(active, p.delay, "scale-75");
                        return (
                            <span key={p.n} className={`absolute ${a.className}`} style={{ ...a.style, left: p.left, top: p.top }}>
                                {p.hot && <span aria-hidden className="absolute inset-0 rounded-full bg-violet-500/60 motion-safe:animate-ping" />}
                                <span className="relative grid h-4 w-4 place-items-center rounded-full bg-violet-600 text-[8px] font-bold text-white ring-2 ring-white">{p.n}</span>
                            </span>
                        );
                    })}
                </div>
            </div>
        </CardFrame>
    );
}

// ============================================================
// ПЕРВЫЙ ЭКРАН СТРАНИЦ УСЛУГ (крупные мокапы на тёмном фоне)
// ============================================================

// Code Audit: код-ревью с комментариями
export function CodeVisual({ active }: VisualProps) {
    const tr = useTr();
    let note = 0;

    return (
        <div className="w-[300px] max-w-full overflow-hidden rounded-[14px] bg-[#1F1F24] text-left shadow-[0_30px_60px_-24px_rgba(0,0,0,0.8)] ring-1 ring-white/10">
            <div className="flex items-center gap-1.5 border-b border-white/10 px-3.5 py-2.5">
                {["bg-[#FF5F57]", "bg-[#FEBC2E]", "bg-[#28C840]"].map((c) => (
                    <span key={c} className={`h-2.5 w-2.5 rounded-full ${c}`} />
                ))}
                <span className="ml-2 font-mono text-[10px] text-neutral-500">orders.ts</span>
                <span className="ml-auto rounded-full bg-white/[0.06] px-2 py-0.5 text-[9.5px] font-semibold text-neutral-400">{tr("2 замечания")}</span>
            </div>
            <div className="px-2.5 py-3 font-mono text-[10px] leading-[1.75]">
                {CODE_LINES.map((ln, i) => {
                    const line = appear(active, 150 + i * 110, "-translate-x-1.5");
                    const n = ln.note ? appear(active, 950 + note++ * 300, "-translate-y-1") : null;
                    return (
                        <div key={i} className={line.className} style={line.style}>
                            <div className={`flex gap-2 rounded px-1 ${ln.note ? (ln.note.tone === "bad" ? "bg-rose-500/10" : "bg-amber-400/10") : ""}`}>
                                <span className="w-3 shrink-0 select-none text-right text-neutral-600">{i + 1}</span>
                                <span className="whitespace-pre">
                                    {ln.tokens.map(([t, c], j) => (
                                        <span key={j} className={c}>
                                            {tr(t)}
                                        </span>
                                    ))}
                                </span>
                            </div>
                            {ln.note && n && (
                                <div className={`mb-1 ml-6 mt-1 ${n.className}`} style={n.style}>
                                    <span
                                        className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-sans text-[9.5px] font-semibold ${
                                            ln.note.tone === "bad" ? "bg-rose-500/15 text-rose-300" : "bg-amber-400/15 text-amber-200"
                                        }`}
                                    >
                                        <TriangleAlert size={10} aria-hidden="true" />
                                        {tr(ln.note.text)}
                                    </span>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

// Security Audit: сканирование уязвимостей
export function SecurityVisual({ active }: VisualProps) {
    const tr = useTr();
    const progress = useCountUp(100, active, 1600);

    return (
        <div className={`w-[290px] max-w-full ${CARD}`}>
            <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-emerald-500 text-white">
                    <ShieldCheck size={15} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                    <div className="text-[12.5px] font-bold leading-tight">Security scan</div>
                    <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-neutral-400">OWASP Top 10</div>
                </div>
                <span className="font-mono text-[10.5px] font-semibold tabular-nums text-neutral-500">{progress}%</span>
            </div>
            <div className="mt-3 h-1 overflow-hidden rounded-full bg-neutral-100">
                <div
                    className={`h-full origin-left rounded-full bg-emerald-500 transition-transform duration-[1600ms] ${EASE} motion-reduce:transition-none`}
                    style={{ transform: active ? "scaleX(1)" : "scaleX(0)" }}
                />
            </div>
            <ul className="mt-2 divide-y divide-neutral-100">
                {SCAN_ROWS.map((r, i) => {
                    const a = appear(active, 300 + i * 220);
                    const ok = r.level === "OK";
                    return (
                        <li key={r.label} className={a.className} style={a.style}>
                            <div className="flex items-center gap-2 py-2">
                                <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${ok ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-500"}`}>
                                    {ok ? <Check size={11} strokeWidth={3} aria-hidden="true" /> : <Bug size={11} aria-hidden="true" />}
                                </span>
                                <span className="min-w-0 flex-1 truncate text-[11.5px] font-medium">{tr(r.label)}</span>
                                <span className={`rounded-full px-2 py-0.5 text-[9.5px] font-bold ${LEVEL[r.level]}`}>{r.level}</span>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

// Performance Audit: PageSpeed до и после
export function PerformanceVisual({ active }: VisualProps) {
    const tr = useTr();
    return (
        <div className={`w-[290px] max-w-full ${CARD}`}>
            <div className="flex items-center gap-4">
                <ScoreRing value={97} active={active} size={76} />
                <div className="min-w-0 flex-1">
                    <div className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-neutral-400">PageSpeed</div>
                    <div className="mt-0.5 text-[14px] font-bold leading-tight">Performance</div>
                    <div className="mt-1 text-[10.5px] leading-snug text-neutral-500">{tr("Core Web Vitals в зелёной зоне")}</div>
                </div>
            </div>
            <ul className="mt-3.5 space-y-1.5">
                {METRICS.map((m, i) => {
                    const a = appear(active, 900 + i * 180, "translate-x-1.5");
                    return (
                        <li key={m.name} className="flex items-center gap-2 rounded-lg bg-neutral-50 px-2.5 py-1.5 ring-1 ring-neutral-100">
                            <span className="w-8 font-mono text-[10px] font-bold text-neutral-500">{m.name}</span>
                            <span className="flex-1 text-[11px] tabular-nums text-neutral-400 line-through">{tr(m.before)}</span>
                            <ArrowRight size={11} className="text-neutral-300" aria-hidden="true" />
                            <span className={`w-12 text-right text-[11.5px] font-bold tabular-nums text-emerald-600 ${a.className}`} style={a.style}>
                                {tr(m.after)}
                            </span>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

// UI/UX Audit: экран с тепловой картой и замечаниями
// Клики пользователей: карточки товаров и меню — «горячо», кнопка «Купить» — «холодно»
const HEAT = [
    { left: 17, top: 101, size: 80, delay: 200 },
    { left: 105, top: 101, size: 80, delay: 350 },
    { left: 32, top: -4, size: 56, delay: 500 },
];
const PINS = [
    { n: 1, left: 150, top: 6, delay: 700 },
    { n: 2, left: 64, top: 80, delay: 900, hot: true },
    { n: 3, left: 238, top: 112, delay: 1100 },
];

export function UxVisual({ active }: VisualProps) {
    const tr = useTr();
    const callout = appear(active, 1350, "translate-y-1.5");

    return (
        <div className="relative w-[290px] max-w-full pb-4">
            <div className="overflow-hidden rounded-[16px] bg-white shadow-[0_30px_60px_-24px_rgba(0,0,0,0.8)] ring-1 ring-black/5">
                <div className="flex items-center gap-1.5 border-b border-neutral-100 px-3 py-2">
                    {[0, 1, 2].map((i) => (
                        <span key={i} className="h-2 w-2 rounded-full bg-neutral-200" />
                    ))}
                    <span className="ml-2 h-3.5 flex-1 rounded-full bg-neutral-100" />
                </div>

                <div className="relative h-[176px] px-4 pt-3">
                    <div className="flex items-center gap-2">
                        <span className="h-3 w-3 rounded-[4px] bg-neutral-900" />
                        <span className="h-1.5 w-8 rounded-full bg-neutral-200" />
                        <span className="h-1.5 w-8 rounded-full bg-neutral-200" />
                        <span className="h-1.5 w-8 rounded-full bg-neutral-200" />
                    </div>
                    <div className="mt-4 space-y-1.5">
                        <span className="block h-2.5 w-3/4 rounded-full bg-neutral-800" />
                        <span className="block h-2.5 w-1/2 rounded-full bg-neutral-800" />
                        <span className="block h-1.5 w-2/3 rounded-full bg-neutral-200" />
                    </div>
                    <span className="mt-3 inline-flex rounded-full bg-neutral-100 px-3 py-1 text-[9px] font-semibold text-neutral-300">{tr("Купить")}</span>
                    <div className="mt-3 grid grid-cols-3 gap-1.5">
                        {["from-amber-200 to-orange-300", "from-sky-200 to-indigo-300", "from-rose-200 to-pink-300"].map((t) => (
                            <span key={t} className={`h-9 rounded-lg bg-gradient-to-br ${t}`} />
                        ))}
                    </div>

                    {HEAT.map((h, i) => (
                        <span
                            key={i}
                            aria-hidden
                            className={`pointer-events-none absolute rounded-full transition-opacity duration-700 motion-reduce:transition-none ${active ? "opacity-100" : "opacity-0"}`}
                            style={{
                                left: h.left,
                                top: h.top,
                                width: h.size,
                                height: h.size,
                                background: "radial-gradient(circle, rgba(244,63,94,0.5) 0%, rgba(251,191,36,0.32) 42%, transparent 70%)",
                                transitionDelay: active ? `${h.delay}ms` : "0ms",
                            }}
                        />
                    ))}
                    {PINS.map((p) => {
                        const a = appear(active, p.delay, "scale-75");
                        return (
                            <span key={p.n} className={`absolute ${a.className}`} style={{ ...a.style, left: p.left, top: p.top }}>
                                {p.hot && <span aria-hidden className="absolute inset-0 rounded-full bg-violet-500/60 motion-safe:animate-ping" />}
                                <span className="relative grid h-5 w-5 place-items-center rounded-full bg-violet-600 text-[10px] font-bold text-white shadow-[0_4px_10px_-2px_rgba(0,0,0,0.4)] ring-2 ring-white">
                                    {p.n}
                                </span>
                            </span>
                        );
                    })}
                </div>
            </div>

            <div className={`absolute bottom-0 left-10 ${callout.className}`} style={callout.style}>
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3 py-2 text-[10.5px] font-semibold text-white shadow-[0_14px_30px_-10px_rgba(0,0,0,0.6)]">
                    <span className="grid h-4 w-4 place-items-center rounded-full bg-white text-[9px] font-bold text-violet-700">2</span>
                    {tr("Кнопку «Купить» не замечают")}
                </span>
            </div>
        </div>
    );
}

// ============================================================
// РЕЗУЛЬТАТ И ОТЧЁТНОСТЬ (главная страница раздела)
// ============================================================

// Время на исправление ошибки: аудит → тестирование → продакшен
const COST: { stage: string; note: string; h: number; bar: string; icon: LucideIcon }[] = [
    { stage: "Аудит", note: "часы", h: 18, bar: "bg-emerald-400", icon: Check },
    { stage: "Тестирование", note: "дни", h: 46, bar: "bg-amber-400", icon: Wrench },
    { stage: "Продакшен", note: "недели", h: 100, bar: "bg-rose-500", icon: Flame },
];

export function CostVisual({ active }: VisualProps) {
    const tr = useTr();
    return (
        <div className="w-full max-w-[440px]">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-neutral-500">{tr("Время на исправление ошибки")}</div>
            <div className="mt-5 grid h-[200px] grid-cols-3 items-end gap-3 border-b border-white/15 sm:h-[220px] sm:gap-5">
                {COST.map((c, i) => {
                    const Icon = c.icon;
                    const chip = appear(active, 700 + i * 250);
                    return (
                        <div key={c.stage} className="flex h-full flex-col items-center justify-end gap-2">
                            <span
                                className={`inline-flex items-center gap-1 rounded-full bg-white/[0.06] px-2.5 py-1 text-[11px] font-semibold text-neutral-200 ring-1 ring-white/10 ${chip.className}`}
                                style={chip.style}
                            >
                                <Icon size={11} aria-hidden="true" />
                                {tr(c.note)}
                            </span>
                            <span
                                className={`w-full origin-bottom rounded-t-[12px] transition-transform duration-1000 ${EASE} motion-reduce:transition-none ${c.bar}`}
                                style={{
                                    height: `calc((100% - 34px) * ${c.h / 100})`,
                                    transform: active ? "scaleY(1)" : "scaleY(0)",
                                    transitionDelay: active ? `${200 + i * 250}ms` : "0ms",
                                }}
                            />
                        </div>
                    );
                })}
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3 text-center text-[12px] font-semibold text-neutral-400 sm:gap-5 sm:text-[13px]">
                {COST.map((c) => (
                    <span key={c.stage}>{tr(c.stage)}</span>
                ))}
            </div>
        </div>
    );
}

// Отчёт: находки по критичности и план исправлений
const SEVERITY = [
    { label: "Critical", n: 2, bar: "bg-rose-500", chip: "bg-rose-100 text-rose-700" },
    { label: "High", n: 5, bar: "bg-orange-400", chip: "bg-orange-100 text-orange-700" },
    { label: "Medium", n: 9, bar: "bg-amber-300", chip: "bg-amber-100 text-amber-700" },
    { label: "Low", n: 8, bar: "bg-neutral-300", chip: "bg-neutral-100 text-neutral-600" },
];
const SEVERITY_TOTAL = SEVERITY.reduce((s, x) => s + x.n, 0);

export function PriorityReportVisual({ active }: VisualProps) {
    const tr = useTr();
    const found = useCountUp(SEVERITY_TOTAL, active, 1200);

    return (
        <div className="relative h-[210px] w-[270px] sm:w-[300px]">
            {/* листы позади */}
            <div className="absolute inset-x-6 top-0 h-[190px] rotate-[-5deg] rounded-[14px] bg-white ring-1 ring-neutral-200 transition-transform duration-700 group-hover:rotate-[-8deg]" />
            <div className="absolute inset-x-3 top-1 h-[190px] rotate-[3deg] rounded-[14px] bg-white ring-1 ring-neutral-200 transition-transform duration-700 group-hover:rotate-[6deg]" />

            <div className="absolute inset-x-0 top-3 rounded-[14px] bg-white p-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.3)] ring-1 ring-neutral-200">
                <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-[12px] font-bold tracking-tight">
                        <FileText size={14} className="text-[#058447]" aria-hidden="true" />
                        {tr("Отчёт об аудите")}
                    </span>
                    <span className="rounded bg-neutral-950 px-1.5 py-0.5 font-mono text-[8.5px] font-bold text-white">PDF</span>
                </div>

                <div className="mt-3 flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-neutral-700">{tr("Найдено проблем")}</span>
                    <span className="font-bold tabular-nums">{found}</span>
                </div>
                <div className="mt-1.5 flex h-2 gap-0.5 overflow-hidden rounded-full">
                    {SEVERITY.map((s, i) => (
                        <span
                            key={s.label}
                            className={`h-full origin-left transition-transform duration-700 ${EASE} motion-reduce:transition-none ${s.bar}`}
                            style={{
                                width: `${(s.n / SEVERITY_TOTAL) * 100}%`,
                                transform: active ? "scaleX(1)" : "scaleX(0)",
                                transitionDelay: active ? `${200 + i * 150}ms` : "0ms",
                            }}
                        />
                    ))}
                </div>
                <div className="mt-2 flex flex-wrap gap-1">
                    {SEVERITY.map((s) => (
                        <span key={s.label} className={`rounded-full px-1.5 py-0.5 text-[8.5px] font-bold ${s.chip}`}>
                            {s.label} · {s.n}
                        </span>
                    ))}
                </div>

                <ul className="mt-3 space-y-1.5 border-t border-neutral-100 pt-3">
                    {[
                        { text: "Закрыть SQL-инъекцию", p: "P1" },
                        { text: "Добавить обработку ошибок", p: "P2" },
                    ].map((f, i) => {
                        const a = appear(active, 700 + i * 200);
                        return (
                            <li key={f.p} className={`flex items-center gap-2 ${a.className}`} style={a.style}>
                                <span className="rounded bg-neutral-950 px-1 py-0.5 font-mono text-[8px] font-bold text-white">{f.p}</span>
                                <span className="truncate text-[10.5px] font-medium text-neutral-700">{tr(f.text)}</span>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
}

// Повторная проверка: было → стало
const RECHECK = [
    { label: "Critical", before: 2, after: 0 },
    { label: "High", before: 5, after: 0 },
    { label: "Medium", before: 9, after: 1 },
];

export function RecheckVisual({ active }: VisualProps) {
    const tr = useTr();
    return (
        <div className="w-[270px] rounded-[18px] bg-white p-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)] ring-1 ring-neutral-200 sm:w-[300px]">
            <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[12px] font-bold tracking-tight">
                    <RefreshCw size={13} className="text-[#058447]" aria-hidden="true" />
                    {tr("Повторная проверка")}
                </span>
                <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[9.5px] font-semibold text-neutral-500">{tr("было → стало")}</span>
            </div>

            <ul className="mt-3 space-y-1.5">
                {RECHECK.map((r, i) => {
                    const a = appear(active, 400 + i * 220, "translate-x-1.5");
                    return (
                        <li key={r.label} className="flex items-center gap-2 rounded-lg bg-neutral-50 px-2.5 py-2 ring-1 ring-neutral-100">
                            <span className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${LEVEL[r.label as Level] ?? ""}`}>{r.label}</span>
                            <span className="flex-1 text-right text-[11px] tabular-nums text-neutral-400 line-through">{r.before}</span>
                            <ArrowRight size={11} className="text-neutral-300" aria-hidden="true" />
                            <span className={`w-5 text-right text-[12px] font-bold tabular-nums text-emerald-600 ${a.className}`} style={a.style}>
                                {r.after}
                            </span>
                        </li>
                    );
                })}
            </ul>

            {(() => {
                const a = appear(active, 1200);
                return (
                    <div className={`mt-3 flex items-center gap-2 rounded-lg bg-emerald-50 px-2.5 py-2 ring-1 ring-emerald-100 ${a.className}`} style={a.style}>
                        <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-500 text-white">
                            <Check size={11} strokeWidth={3.5} aria-hidden="true" />
                        </span>
                        <span className="text-[11px] font-semibold text-emerald-800">{tr("Критичных проблем нет")}</span>
                    </div>
                );
            })()}
        </div>
    );
}
