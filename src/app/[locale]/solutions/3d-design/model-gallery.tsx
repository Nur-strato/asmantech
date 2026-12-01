"use client";

/* Витрина живых 3D-моделей: три карточки в ряд (на планшете — по две, на телефоне — одна под другой).
   Каждая карточка — маленькая студия: цветной свет за моделью, режимы просмотра (текстура / глина / сетка),
   вращение мышью или пальцем. При наведении вращение замирает и появляется панель; курсор ушёл — модель снова крутится.
   Под сценой — «фишка» модели: цвета обивки, разбор на слои или позы робота.
   Модель грузится, когда до неё долистали, и перерисовывается только пока видна. Список моделей — three-models.ts */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { Circle, Grid3x3, Maximize2, Minimize2, Palette, RotateCcw } from "lucide-react";
import { useTr } from "@/i18n/tr";
import { POSES, SWATCHES, THREE_MODELS, type PoseId, type ThreeModel } from "./three-models";
import type { FeatureState, ViewMode } from "./model-canvas";

const ModelCanvas = dynamic(() => import("./model-canvas").then((m) => m.ModelCanvas), { ssr: false });

const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";

const MODES: { id: ViewMode; label: string; icon: typeof Palette }[] = [
    { id: "texture", label: "Текстура", icon: Palette },
    { id: "clay", label: "Глина", icon: Circle },
    { id: "wire", label: "Сетка", icon: Grid3x3 },
];

// Круглая кнопка панели; активная — инверсия
function ToolButton({
    label,
    active = false,
    onClick,
    children,
}: {
    label: string;
    active?: boolean;
    onClick: () => void;
    children: ReactNode;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={label}
            aria-pressed={active}
            title={label}
            className={`grid size-9 cursor-pointer place-items-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 ${
                active ? "bg-neutral-950 text-white" : "text-neutral-700 hover:bg-neutral-950/[0.06] hover:text-neutral-950"
            }`}
        >
            {children}
        </button>
    );
}

// Сегментный переключатель (позы, «целиком / по слоям»)
function Segmented<T extends string>({
    label,
    options,
    value,
    onChange,
}: {
    label: string;
    options: { id: T; label: string }[];
    value: T;
    onChange: (id: T) => void;
}) {
    return (
        <div role="group" aria-label={label} className="flex w-full gap-0.5 rounded-full bg-neutral-100 p-1">
            {options.map((o) => {
                const active = o.id === value;
                return (
                    <button
                        key={o.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onChange(o.id)}
                        className={`h-8 min-w-0 flex-1 cursor-pointer truncate rounded-full px-1 text-[13px] font-medium transition-[background-color,color,box-shadow] duration-300 ${EASE} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 ${
                            active
                                ? "bg-white text-neutral-950 shadow-[0_1px_2px_rgba(0,0,0,0.08),0_4px_12px_-4px_rgba(0,0,0,0.15)]"
                                : "text-neutral-500 hover:text-neutral-900"
                        }`}
                    >
                        {o.label}
                    </button>
                );
            })}
        </div>
    );
}

// Образцы обивки: кружки цвета + название выбранного
function Swatches({ value, onChange }: { value: string; onChange: (id: string) => void }) {
    const tr = useTr();
    const current = SWATCHES.find((s) => s.id === value) ?? SWATCHES[0];
    return (
        <div className="flex h-10 w-full items-center justify-between gap-3 rounded-full bg-neutral-100 py-1 pl-1 pr-4 [container-type:inline-size]">
            <div role="group" aria-label={tr("Цвет обивки")} className="flex items-center gap-1">
                {SWATCHES.map((s) => {
                    const active = s.id === value;
                    return (
                        <button
                            key={s.id}
                            type="button"
                            aria-pressed={active}
                            aria-label={tr(s.label)}
                            title={tr(s.label)}
                            onClick={() => onChange(s.id)}
                            className={`grid size-8 cursor-pointer place-items-center rounded-full transition-[box-shadow,transform] duration-300 ${EASE} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 ${
                                active ? "bg-white shadow-[0_1px_2px_rgba(0,0,0,0.08),0_4px_12px_-4px_rgba(0,0,0,0.2)]" : "hover:scale-110"
                            }`}
                        >
                            <span
                                aria-hidden="true"
                                className="size-[18px] rounded-full shadow-[inset_0_-3px_6px_rgba(0,0,0,0.18)] ring-1 ring-neutral-950/15"
                                style={{ backgroundColor: s.dot }}
                            />
                        </button>
                    );
                })}
            </div>
            {/* название — только если хватает места (узкие карточки на планшете) */}
            <span className="hidden truncate text-[13px] font-medium text-neutral-950 [@container(min-width:19rem)]:block">{tr(current.label)}</span>
        </div>
    );
}

function ModelCard({ model, index }: { model: ThreeModel; index: number }) {
    const tr = useTr();
    const stageRef = useRef<HTMLDivElement>(null);
    const [mounted, setMounted] = useState(false); // сцена создана (один раз, при подлёте к экрану)
    const [onScreen, setOnScreen] = useState(false); // карточка видна — рисуем кадры
    const [ready, setReady] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [canHover, setCanHover] = useState(true); // мышь (наведение) или сенсорный экран
    const [reducedMotion, setReducedMotion] = useState(false);
    const [mode, setMode] = useState<ViewMode>("texture");
    const [resetSignal, setResetSignal] = useState(0);
    const [fullscreen, setFullscreen] = useState(false);
    // «Фишки» моделей
    const [swatch, setSwatch] = useState(SWATCHES[0].id);
    const [exploded, setExploded] = useState(false);
    const [pose, setPose] = useState<PoseId>("stand");

    useEffect(() => {
        const el = stageRef.current;
        if (!el) return;
        const io = new IntersectionObserver(
            ([entry]) => {
                setOnScreen(entry.isIntersecting);
                if (entry.isIntersecting) setMounted(true);
            },
            { rootMargin: "200px 0px" }
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    useEffect(() => {
        setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
        setCanHover(window.matchMedia("(hover: hover)").matches);
        const onChange = () => setFullscreen(document.fullscreenElement === stageRef.current);
        document.addEventListener("fullscreenchange", onChange);
        return () => document.removeEventListener("fullscreenchange", onChange);
    }, []);

    const onReady = useCallback(() => setReady(true), []);

    const toggleFullscreen = () => {
        const el = stageRef.current;
        if (!el) return;
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        else el.requestFullscreen?.().catch(() => {});
    };

    // Панель видна при наведении, на сенсорных экранах и в полноэкранном режиме
    const showTools = ready && (hovered || !canHover || fullscreen);
    // Вращение: само по себе, но замирает, пока человек рассматривает модель
    const autoRotate = !reducedMotion && !hovered && !fullscreen;

    const tintStyle = { "--tint": model.tint } as CSSProperties;

    const feature: FeatureState =
        model.feature === "paint"
            ? { kind: "paint", color: SWATCHES.find((s) => s.id === swatch)?.color ?? null }
            : model.feature === "explode"
              ? { kind: "explode", exploded }
              : { kind: "poses", pose };

    // Фишка видна только на текстуре — переключаемся на неё сами
    const showTexture = () => setMode("texture");

    return (
        <article
            style={tintStyle}
            onPointerEnter={() => setHovered(true)}
            onPointerLeave={() => setHovered(false)}
            className={`group flex h-full flex-col rounded-[28px] border border-neutral-200/80 bg-white p-2 transition-[transform,box-shadow,border-color] duration-500 ${EASE} hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.25)] motion-reduce:hover:translate-y-0`}
        >
            <div
                ref={stageRef}
                className={`relative cursor-grab overflow-hidden bg-[radial-gradient(120%_90%_at_50%_10%,rgb(var(--n-50)),rgb(var(--n-200)))] active:cursor-grabbing ${
                    fullscreen ? "h-screen w-screen rounded-none" : "aspect-square rounded-[22px]"
                }`}
            >
                {/* Цветной студийный свет за моделью */}
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-[58%] h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(var(--tint)/0.32),transparent)] blur-2xl transition-opacity duration-700 group-hover:opacity-100"
                    style={{ opacity: ready ? 0.9 : 0.4 }}
                />

                {mounted ? (
                    <ModelCanvas
                        url={model.file}
                        loadingLabel={tr("Загружаем модель")}
                        autoRotate={autoRotate}
                        mode={mode}
                        feature={feature}
                        motion={!reducedMotion}
                        resetSignal={resetSignal}
                        onReady={onReady}
                        active={onScreen || fullscreen}
                    />
                ) : (
                    <div className="grid h-full place-items-center font-mono text-[11px] uppercase tracking-widest text-neutral-400">3D</div>
                )}

                {/* Полноэкранный режим — в углу, появляется вместе с панелью */}
                <div
                    className={`absolute right-3 top-3 transition-[opacity,transform] duration-500 ${EASE} ${
                        showTools ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"
                    }`}
                >
                    <div className="rounded-full bg-white/85 p-0.5 ring-1 ring-neutral-200/80 backdrop-blur">
                        <ToolButton label={fullscreen ? tr("Выйти из полноэкранного режима") : tr("На весь экран")} onClick={toggleFullscreen}>
                            {fullscreen ? <Minimize2 size={15} aria-hidden="true" /> : <Maximize2 size={15} aria-hidden="true" />}
                        </ToolButton>
                    </div>
                </div>

                {/* Панель: режимы просмотра + сброс вида */}
                <div
                    role="toolbar"
                    aria-label={tr("Режим просмотра")}
                    className={`absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-0.5 rounded-full bg-white/85 p-1 shadow-[0_12px_30px_-12px_rgba(0,0,0,0.35)] ring-1 ring-neutral-200/80 backdrop-blur transition-[opacity,transform] duration-500 ${EASE} ${
                        showTools ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
                    }`}
                >
                    {MODES.map(({ id, label, icon: Icon }) => (
                        <ToolButton key={id} label={tr(label)} active={mode === id} onClick={() => setMode(id)}>
                            <Icon size={15} aria-hidden="true" />
                        </ToolButton>
                    ))}
                    <span aria-hidden="true" className="mx-0.5 h-5 w-px bg-neutral-200" />
                    <ToolButton
                        label={tr("Сбросить вид")}
                        onClick={() => {
                            setResetSignal((n) => n + 1);
                            setMode("texture");
                            setSwatch(SWATCHES[0].id);
                            setExploded(false);
                            setPose("stand");
                        }}
                    >
                        <RotateCcw size={15} aria-hidden="true" />
                    </ToolButton>
                </div>
            </div>

            {/* Фишка модели — всегда на виду, чтобы её сразу попробовали */}
            <div className="px-1 pt-2">
                {model.feature === "paint" && (
                    <Swatches
                        value={swatch}
                        onChange={(id) => {
                            setSwatch(id);
                            showTexture();
                        }}
                    />
                )}
                {model.feature === "explode" && (
                    <Segmented
                        label={tr("Разбор на слои")}
                        options={[
                            { id: "whole", label: tr("Целиком") },
                            { id: "layers", label: tr("По слоям") },
                        ]}
                        value={exploded ? "layers" : "whole"}
                        onChange={(id) => setExploded(id === "layers")}
                    />
                )}
                {model.feature === "poses" && (
                    <Segmented
                        label={tr("Поза")}
                        options={POSES.map((p) => ({ id: p.id, label: tr(p.label) }))}
                        value={pose}
                        onChange={setPose}
                    />
                )}
            </div>

            <div className="flex items-baseline justify-between gap-3 px-3 pb-2 pt-3">
                <h3 className="flex items-baseline gap-3 text-[18px] font-semibold tracking-[-0.02em] text-neutral-950 sm:text-[20px]">
                    <span className="font-mono text-[11px] font-medium tabular-nums text-neutral-400">{String(index + 1).padStart(2, "0")}</span>
                    {tr(model.title)}
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 transition-colors duration-300 group-hover:text-neutral-600">
                    {tr(MODES.find((m) => m.id === mode)!.label)}
                </span>
            </div>
        </article>
    );
}

export function ModelGallery() {
    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {THREE_MODELS.map((m, i) => (
                <ModelCard key={m.id} model={m} index={i} />
            ))}
        </div>
    );
}
