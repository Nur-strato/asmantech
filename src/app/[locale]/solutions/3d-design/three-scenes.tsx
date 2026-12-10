"use client";

/* ============================================================
   НАСТОЯЩИЕ 3D-СЦЕНЫ (WebGL) ДЛЯ 3D INTERACTIVE: карточки услуг и первые экраны
   · Вращаются мышью или пальцем (горизонтальный свайп; вертикальный листает страницу)
   · Колесо мыши не перехватывается — страница прокручивается как обычно
   · Рисуются, только пока сцена на экране
   Загружаются лениво через three-scenes-lazy.tsx
   ============================================================ */

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, OrbitControls, PerspectiveCamera, RenderTexture, RoundedBox, Sparkles } from "@react-three/drei";
import { Hand, Moon, Sun } from "lucide-react";
import { useTr } from "@/i18n/tr";
import { prefersReducedMotion } from "../seo-opt/shared";

export type SceneProps = { active: boolean };

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80";

function useReducedMotion() {
    const [reduced, setReduced] = useState(false);
    useEffect(() => setReduced(prefersReducedMotion()), []);
    return reduced;
}

// ============================================================
// ОБЩЕЕ: холст, управление, подсказки
// ============================================================
function SceneCanvas({
    active,
    position,
    fov,
    shadows = false,
    children,
}: {
    active: boolean;
    position: [number, number, number];
    fov: number;
    shadows?: boolean;
    children: React.ReactNode;
}) {
    // Сцена, ушедшая за край экрана, перестаёт рисоваться — не греет видеокарту и не тратит батарею
    const box = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(true);
    useEffect(() => {
        const el = box.current;
        if (!el) return;
        const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "120px" });
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <div ref={box} className="h-full w-full">
            <Canvas
                dpr={[1, 1.75]}
                shadows={shadows ? "percentage" : false}
                frameloop={active && visible ? "always" : "never"}
                camera={{ position, fov, near: 0.1, far: 100 }}
                gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
                fallback={<div className="grid h-full place-items-center text-[13px] text-neutral-500">WebGL</div>}
            >
                {children}
            </Canvas>
        </div>
    );
}

function Controls({ speed, minPolar, maxPolar, target = [0, 0, 0] }: { speed: number; minPolar: number; maxPolar: number; target?: [number, number, number] }) {
    const reduced = useReducedMotion();
    return (
        <OrbitControls
            makeDefault
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.08}
            rotateSpeed={0.8}
            autoRotate={!reduced}
            autoRotateSpeed={speed}
            minPolarAngle={minPolar}
            maxPolarAngle={maxPolar}
            target={target}
        />
    );
}

/** На узком холсте (телефон, колонка первого экрана) камера «отъезжает», чтобы модель целиком помещалась по ширине */
function FitWidth({ aspect }: { aspect: number }) {
    const camera = useThree((st) => st.camera);
    const size = useThree((st) => st.size);
    useEffect(() => {
        if (!(camera instanceof THREE.PerspectiveCamera) || !size.height) return;
        camera.zoom = Math.min(1, size.width / size.height / aspect);
        camera.updateProjectionMatrix();
    }, [camera, size, aspect]);
    return null;
}

/** Обёртка сцены: заполняет карточку; на телефоне вертикальный свайп листает страницу */
function SceneFrame({ label, children }: { label: string; children: React.ReactNode }) {
    const tr = useTr();
    return (
        <div role="img" aria-label={tr(label)} className="absolute inset-0 cursor-grab active:cursor-grabbing [&_canvas]:![touch-action:pan-y]">
            {children}
        </div>
    );
}

function Overlay({ children }: { children: React.ReactNode }) {
    return <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-2 p-3.5 sm:p-4">{children}</div>;
}

function DragHint() {
    const tr = useTr();
    return (
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white/10 px-2.5 py-1.5 text-[11px] font-semibold text-neutral-200 ring-1 ring-white/15 backdrop-blur">
            <Hand size={12} aria-hidden="true" />
            {tr("Покрутите модель")}
        </span>
    );
}

// ============================================================
// 01 — РАЗРАБОТКА 3D-САЙТОВ: ноутбук, на экране которого «живёт» 3D-сайт
// · Ноутбук открывает крышку, когда карточка появляется на экране
// · На экране — запись прогулки по сайту: курсор ходит по меню, нажимает, страницы сменяются:
//   Главная (ракета) → Каталог (3D-модели в карточках) → Товар (робот, цвет, «В корзину») → Авто (спорткар, фары) → снова Главная
// · Из портала на экране 3D-объект вылетает наружу, в реальное пространство перед ноутбуком
// · Ноутбук можно повернуть; клик по экрану или кнопки внизу — переход на нужную страницу
// ============================================================
const SCREEN_W = 1024;
const SCREEN_H = 640;
const LOOP = 16;

type PageId = "home" | "catalog" | "product" | "auto";
const PAGES: { id: PageId; start: number; tab: string }[] = [
    { id: "home", start: 0, tab: "Главная" },
    { id: "catalog", start: 4, tab: "Каталог" },
    { id: "product", start: 8, tab: "Товар" },
    { id: "auto", start: 12, tab: "Авто" },
];

// Курсор: точки маршрута (время, x, y) в пикселях экрана сайта
const CURSOR: [number, number, number][] = [
    [0, 760, 470], [1.6, 700, 400], [3.3, 466, 52],
    [4.8, 466, 52], [6.9, 520, 250],
    [8.4, 520, 250], [9.0, 112, 380], [9.6, 112, 380], [10.0, 128, 456], [10.5, 128, 456], [11.3, 588, 52],
    [12.4, 588, 52], [13.2, 206, 410], [14.2, 206, 410], [15.2, 92, 52], [16, 92, 52],
];
const CLICKS = [3.6, 7.6, 9.2, 10.2, 11.6, 13.4, 15.6];

const C_VIOLET = "#8b5cf6";
const C_CYAN = "#22d3ee";
const C_PINK = "#f472b6";
const C_AMBER = "#f59e0b";
const C_INDIGO = "#818cf8";

type SiteState = { page: PageId; pageT: number; accent: string; portal: boolean; shape: number; cart: number; night: boolean; t: number };

function pageAt(t: number) {
    let cur = PAGES[0];
    for (const pg of PAGES) if (t >= pg.start) cur = pg;
    return cur;
}

/** Всё, что видно на экране в момент t: страница, акцент, портал, корзина */
function siteState(t: number): SiteState {
    const pg = pageAt(t);
    const pageT = t - pg.start;
    let accent = C_VIOLET;
    if (pg.id === "product") accent = t >= 9.2 ? C_PINK : C_CYAN;
    if (pg.id === "auto") accent = t >= 13.4 ? C_INDIGO : C_AMBER;
    const portal = pg.id !== "catalog" && pageT > 0.35;
    const shape = pg.id === "product" ? 1 : pg.id === "auto" ? 2 : 0;
    return { page: pg.id, pageT, accent, portal, shape, cart: t >= 10.2 ? 1 : 0, night: pg.id === "auto" && t >= 13.4, t };
}

const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

function cursorAt(t: number): [number, number] {
    for (let i = 0; i < CURSOR.length - 1; i++) {
        const [t0, x0, y0] = CURSOR[i];
        const [t1, x1, y1] = CURSOR[i + 1];
        if (t >= t0 && t <= t1) {
            const k = ease(clamp01((t - t0) / Math.max(0.001, t1 - t0)));
            return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k];
        }
    }
    return [CURSOR[0][1], CURSOR[0][2]];
}

type ScreenLabels = Record<
    | "home" | "catalog" | "auto" | "contacts" | "title1" | "title2" | "sub" | "cta" | "cta2" | "catalogTitle" | "catalogSub"
    | "productSub" | "toCart" | "ar" | "added" | "configEyebrow" | "configTitle1" | "configTitle2" | "configSub" | "day" | "night" | "som",
    string
>;

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
}

const NAV_X = [340, 450, 560, 670];

/** Рисует кадр сайта: меню, страницу, курсор. 3D-портал виден сквозь прозрачный фон справа */
function drawSite(canvas: HTMLCanvasElement, st: SiteState, L: ScreenLabels, fonts: { sans: string; mono: string }, showCursor: boolean) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const W = SCREEN_W;
    const H = SCREEN_H;
    const { sans, mono } = fonts;
    const ls = (v: string) => {
        if ("letterSpacing" in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = v;
    };
    const pill = (x: number, y: number, w: number, h: number, fill: string | null, stroke?: string) => {
        roundRect(ctx, x, y, w, h, h / 2);
        if (fill) {
            ctx.fillStyle = fill;
            ctx.fill();
        }
        if (stroke) {
            ctx.strokeStyle = stroke;
            ctx.lineWidth = 1.5;
            ctx.stroke();
        }
    };

    ctx.clearRect(0, 0, W, H);
    ctx.textBaseline = "middle";
    ls("0px");

    // ——— Меню ———
    const g = ctx.createLinearGradient(56, 40, 76, 60);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(1, st.accent);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(66, 52, 10, 0, Math.PI * 2);
    ctx.fill();
    ls("1px");
    ctx.fillStyle = "#fff";
    ctx.font = `700 24px ${sans}`;
    ctx.fillText("NOVA", 86, 53);
    ls("0px");
    const nav: [string, PageId][] = [
        [L.home, "home"],
        [L.catalog, "catalog"],
        [L.auto, "auto"],
        [L.contacts, "home"],
    ];
    ctx.font = `500 16px ${sans}`;
    nav.forEach(([label, id], i) => {
        const active = i < 3 && (st.page === id || (id === "catalog" && st.page === "product"));
        ctx.fillStyle = active ? "#fff" : "rgba(255,255,255,0.5)";
        ctx.fillText(label, NAV_X[i], 53);
        if (active) {
            ctx.fillStyle = st.accent;
            ctx.fillRect(NAV_X[i], 72, ctx.measureText(label).width, 2);
        }
    });
    // Корзина
    pill(W - 120, 32, 64, 40, "rgba(255,255,255,0.08)", "rgba(255,255,255,0.12)");
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    roundRect(ctx, W - 106, 44, 16, 14, 3);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(W - 98, 44, 5, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.font = `600 15px ${sans}`;
    ctx.fillText(String(st.cart), W - 80, 53);
    if (st.cart && st.t < 10.6) {
        ctx.fillStyle = st.accent;
        ctx.beginPath();
        ctx.arc(W - 66, 38, 5 + (10.6 - st.t) * 8, 0, Math.PI * 2);
        ctx.globalAlpha = clamp01((10.6 - st.t) * 2.5);
        ctx.fill();
        ctx.globalAlpha = 1;
    }
    ctx.fillStyle = "rgba(255,255,255,0.07)";
    ctx.fillRect(56, 96, W - 112, 1);

    // ——— Полоса загрузки между нажатием и новой страницей ———
    const next = PAGES.find((pg) => pg.start > st.t)?.start ?? LOOP;
    if (next - st.t < 0.42) {
        ctx.fillStyle = st.accent;
        ctx.fillRect(0, 0, W * (1 - (next - st.t) / 0.42), 3);
    }

    // ——— Страница (въезжает при переходе) ———
    const enter = ease(clamp01(st.pageT / 0.55));
    ctx.save();
    ctx.globalAlpha = enter;
    ctx.translate((1 - enter) * 48, 0);

    if (st.page === "home") {
        ls("3px");
        ctx.font = `600 14px ${mono}`;
        ctx.fillStyle = st.accent;
        ctx.fillText("NOVA · 3D STORE", 56, 196);
        ls("-1.5px");
        ctx.font = `700 58px ${sans}`;
        ctx.fillStyle = "#fff";
        ctx.fillText(L.title1, 52, 262);
        ctx.fillText(L.title2, 52, 326);
        ls("0px");
        ctx.font = `400 19px ${sans}`;
        ctx.fillStyle = "rgba(255,255,255,0.55)";
        ctx.fillText(L.sub, 56, 388);
        ctx.font = `600 17px ${sans}`;
        const cta = `${L.cta}  →`;
        const cw = ctx.measureText(cta).width + 52;
        pill(56, 428, cw, 52, "#fff");
        ctx.fillStyle = "#0a0a0a";
        ctx.fillText(cta, 82, 455);
        const c2w = ctx.measureText(L.cta2).width + 52;
        pill(56 + cw + 12, 428, c2w, 52, null, "rgba(255,255,255,0.22)");
        ctx.fillStyle = "rgba(255,255,255,0.85)";
        ctx.fillText(L.cta2, 56 + cw + 38, 455);
    }

    if (st.page === "catalog") {
        const scroll = catalogScroll(st.t);
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 98, W, H - 98);
        ctx.clip();
        ctx.translate(0, -scroll);
        ls("-1px");
        ctx.font = `700 42px ${sans}`;
        ctx.fillStyle = "#fff";
        ctx.fillText(L.catalogTitle, 52, 156);
        ls("0px");
        ctx.font = `400 17px ${sans}`;
        ctx.fillStyle = "rgba(255,255,255,0.5)";
        ctx.fillText(L.catalogSub, 56, 196);
        CATALOG.forEach(({ name, color: col, price }, i) => {
            const x = 56 + (i % 3) * 312;
            const y = 226 + Math.floor(i / 3) * 352;
            const hover = i === 1 && st.t >= 6.9;
            roundRect(ctx, x, y, 292, 330, 22);
            ctx.fillStyle = hover ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.035)";
            ctx.fill();
            ctx.strokeStyle = hover ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.08)";
            ctx.lineWidth = 1.5;
            ctx.stroke();
            // Мягкий цветной отсвет под 3D-моделью (сама модель — настоящая, в 3D-сцене экрана)
            const rg = ctx.createRadialGradient(x + 146, y + 175, 2, x + 146, y + 175, 110);
            rg.addColorStop(0, col);
            rg.addColorStop(1, "rgba(0,0,0,0)");
            ctx.globalAlpha = 0.35;
            ctx.fillStyle = rg;
            ctx.fillRect(x + 20, y + 110, 252, 120);
            ctx.globalAlpha = 1;
            ctx.font = `600 20px ${sans}`;
            ctx.fillStyle = "#fff";
            ctx.fillText(name, x + 22, y + 252);
            ctx.font = `500 16px ${sans}`;
            ctx.fillStyle = "rgba(255,255,255,0.55)";
            ctx.fillText(`${price} ${L.som}`, x + 22, y + 288);
            ls("2px");
            ctx.font = `600 11px ${mono}`;
            pill(x + 200, y + 274, 72, 28, "rgba(255,255,255,0.08)");
            ctx.fillStyle = "rgba(255,255,255,0.8)";
            ctx.fillText("3D·AR", x + 211, y + 289);
            ls("0px");
        });
        ctx.restore();
    }

    if (st.page === "product") {
        ctx.font = `500 14px ${sans}`;
        ctx.fillStyle = "rgba(255,255,255,0.45)";
        ctx.fillText(`${L.catalog}  /  Robo X1`, 56, 150);
        ls("-1.5px");
        ctx.font = `700 60px ${sans}`;
        ctx.fillStyle = "#fff";
        ctx.fillText("Robo X1", 52, 214);
        ls("0px");
        ctx.font = `400 18px ${sans}`;
        ctx.fillStyle = "rgba(255,255,255,0.55)";
        ctx.fillText(L.productSub, 56, 266);
        ctx.font = `700 30px ${sans}`;
        ctx.fillStyle = "#fff";
        ctx.fillText(`12 900 ${L.som}`, 56, 320);
        [C_CYAN, C_PINK, C_AMBER].forEach((c, i) => {
            const cx = 72 + i * 40;
            ctx.fillStyle = c;
            ctx.beginPath();
            ctx.arc(cx, 380, 13, 0, Math.PI * 2);
            ctx.fill();
            if (c === st.accent) {
                ctx.strokeStyle = "#fff";
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(cx, 380, 18, 0, Math.PI * 2);
                ctx.stroke();
            }
        });
        ctx.font = `600 17px ${sans}`;
        const bw = ctx.measureText(L.toCart).width + 52;
        const pressed = st.t >= 10.2 && st.t < 10.4;
        pill(56, 430, bw, 52, pressed ? "rgba(255,255,255,0.8)" : "#fff");
        ctx.fillStyle = "#0a0a0a";
        ctx.fillText(L.toCart, 82, 457);
        const aw = ctx.measureText(L.ar).width + 52;
        pill(56 + bw + 12, 430, aw, 52, null, "rgba(255,255,255,0.22)");
        ctx.fillStyle = "rgba(255,255,255,0.85)";
        ctx.fillText(L.ar, 56 + bw + 38, 457);
        // Уведомление «Добавлено в корзину»
        const toast = clamp01(Math.min((st.t - 10.3) / 0.25, (11.5 - st.t) / 0.3));
        if (toast > 0) {
            ctx.globalAlpha = enter * toast;
            ctx.font = `600 15px ${sans}`;
            const tw = ctx.measureText(`✓  ${L.added}`).width + 40;
            pill(W - 56 - tw, 112 + (1 - toast) * -10, tw, 44, "#fff");
            ctx.fillStyle = "#0a0a0a";
            ctx.fillText(`✓  ${L.added}`, W - 56 - tw + 20, 134 + (1 - toast) * -10);
            ctx.globalAlpha = enter;
        }
    }

    if (st.page === "auto") {
        ls("3px");
        ctx.font = `600 14px ${mono}`;
        ctx.fillStyle = st.accent;
        ctx.fillText(`GT-01 · ${L.configEyebrow.toUpperCase()}`, 56, 196);
        ls("-1.5px");
        ctx.font = `700 58px ${sans}`;
        ctx.fillStyle = "#fff";
        ctx.fillText(L.configTitle1, 52, 262);
        ctx.fillText(L.configTitle2, 52, 326);
        ls("0px");
        ctx.font = `400 19px ${sans}`;
        ctx.fillStyle = "rgba(255,255,255,0.55)";
        ctx.fillText(L.configSub, 56, 384);
        ctx.font = `600 15px ${sans}`;
        pill(56, 392 + 18, 96, 44, st.night ? null : "#fff", st.night ? "rgba(255,255,255,0.22)" : undefined);
        ctx.fillStyle = st.night ? "rgba(255,255,255,0.8)" : "#0a0a0a";
        ctx.fillText(`☀  ${L.day}`, 74, 432);
        pill(160, 392 + 18, 104, 44, st.night ? "#fff" : null, st.night ? undefined : "rgba(255,255,255,0.22)");
        ctx.fillStyle = st.night ? "#0a0a0a" : "rgba(255,255,255,0.8)";
        ctx.fillText(`☾  ${L.night}`, 178, 432);
    }
    ctx.restore();

    // ——— Курсор и «нажатия» ———
    if (showCursor) {
        const [cx, cy] = cursorAt(st.t);
        for (const c of CLICKS) {
            const k = (st.t - c) / 0.45;
            if (k > 0 && k < 1) {
                ctx.strokeStyle = `rgba(255,255,255,${0.7 * (1 - k)})`;
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(cx, cy, 6 + k * 26, 0, Math.PI * 2);
                ctx.stroke();
            }
        }
        const press = CLICKS.some((c) => st.t >= c && st.t < c + 0.15) ? 0.85 : 1;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(press * 1.15, press * 1.15);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, 22);
        ctx.lineTo(6, 16.5);
        ctx.lineTo(10.5, 26);
        ctx.lineTo(14, 24.5);
        ctx.lineTo(9.6, 15.2);
        ctx.lineTo(17, 15.2);
        ctx.closePath();
        ctx.fillStyle = "#fff";
        ctx.fill();
        ctx.strokeStyle = "#0a0a0a";
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();
    }
}

type Timeline = { t: number };

/** Слой интерфейса сайта: перерисовывается ~30 раз в секунду по таймлайну */
function SiteUiLayer({ timeline, labels, showCursor }: { timeline: React.RefObject<Timeline>; labels: ScreenLabels; showCursor: boolean }) {
    const { canvas, texture } = useMemo(() => {
        const c = document.createElement("canvas");
        c.width = SCREEN_W;
        c.height = SCREEN_H;
        const t = new THREE.CanvasTexture(c);
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 4;
        return { canvas: c, texture: t };
    }, []);
    const fonts = useRef<{ sans: string; mono: string } | null>(null);
    const last = useRef(-1);

    useEffect(() => {
        const read = () => {
            fonts.current = {
                sans: getComputedStyle(document.body).fontFamily || "sans-serif",
                mono: getComputedStyle(document.documentElement).getPropertyValue("--font-mono").trim() || "monospace",
            };
            last.current = -1;
        };
        read();
        document.fonts?.ready.then(read);
    }, []);
    useEffect(() => {
        last.current = -1;
    }, [labels, showCursor]);
    useEffect(() => () => texture.dispose(), [texture]);

    useFrame(() => {
        const t = timeline.current?.t ?? 0;
        if (!fonts.current || Math.abs(t - last.current) < 1 / 30) return;
        last.current = t;
        drawSite(canvas, siteState(t), labels, fonts.current, showCursor);
        texture.needsUpdate = true;
    });

    // Видимая область камеры экрана на z = 0: высота 2·5·tan(20°), ширина ×1.6
    const h = 2 * 5 * Math.tan(THREE.MathUtils.degToRad(20));
    return (
        <mesh renderOrder={10}>
            <planeGeometry args={[h * 1.6, h]} />
            <meshBasicMaterial map={texture} transparent depthWrite={false} depthTest={false} toneMapped={false} />
        </mesh>
    );
}

/** Световое пятно — радиальный градиент */
function useGlowTexture() {
    const texture = useMemo(() => {
        const c = document.createElement("canvas");
        c.width = c.height = 256;
        const ctx = c.getContext("2d");
        if (ctx) {
            const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
            g.addColorStop(0, "rgba(255,255,255,0.9)");
            g.addColorStop(0.45, "rgba(255,255,255,0.25)");
            g.addColorStop(1, "rgba(255,255,255,0)");
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, 256, 256);
        }
        const t = new THREE.CanvasTexture(c);
        t.colorSpace = THREE.SRGBColorSpace;
        return t;
    }, []);
    useEffect(() => () => texture.dispose(), [texture]);
    return texture;
}

// ——— 3D-модели для сайта на экране: ракета, робот, спорткар, самолёт, дрон (собраны из простых форм) ———
const M_WHITE = new THREE.MeshPhysicalMaterial({ color: "#f3f4f6", roughness: 0.28, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.12 });
const M_DARK = new THREE.MeshStandardMaterial({ color: "#1d1e23", roughness: 0.42, metalness: 0.6 });
const M_GLASS = new THREE.MeshPhysicalMaterial({ color: "#0a1226", roughness: 0.05, metalness: 0.3, clearcoat: 1 });
const M_RUBBER = new THREE.MeshStandardMaterial({ color: "#101113", roughness: 0.9 });
const M_CHROME = new THREE.MeshStandardMaterial({ color: "#dfe2e8", roughness: 0.14, metalness: 1 });
const M_RED = new THREE.MeshBasicMaterial({ color: "#ff3b3b", toneMapped: false });

function usePaint(color: string) {
    const m = useMemo(() => new THREE.MeshPhysicalMaterial({ color, roughness: 0.22, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.06 }), []); // eslint-disable-line react-hooks/exhaustive-deps
    useEffect(() => () => m.dispose(), [m]);
    return m;
}

/** Ракета с живым пламенем */
function RocketModel({ paint }: { paint: THREE.Material }) {
    const flame = useRef<THREE.Group>(null);
    useFrame((st) => {
        if (!flame.current) return;
        const t = st.clock.elapsedTime;
        flame.current.scale.set(1, 0.85 + Math.sin(t * 38) * 0.08 + Math.sin(t * 23) * 0.06, 1);
    });
    return (
        <group rotation={[0.25, 0, -0.55]} position={[0, -0.05, 0]}>
            <mesh material={M_WHITE}>
                <cylinderGeometry args={[0.26, 0.3, 1.0, 40]} />
            </mesh>
            <mesh material={paint} position={[0, 0.72, 0]}>
                <coneGeometry args={[0.26, 0.45, 40]} />
            </mesh>
            <mesh material={paint} position={[0, -0.2, 0]}>
                <cylinderGeometry args={[0.305, 0.305, 0.08, 40]} />
            </mesh>
            <mesh material={M_GLASS} position={[0, 0.2, 0.27]} rotation-x={Math.PI / 2}>
                <cylinderGeometry args={[0.1, 0.1, 0.04, 28]} />
            </mesh>
            <mesh material={M_CHROME} position={[0, 0.2, 0.275]}>
                <torusGeometry args={[0.105, 0.022, 12, 36]} />
            </mesh>
            {[0, 1, 2].map((i) => (
                <group key={i} rotation-y={(i * Math.PI * 2) / 3}>
                    <mesh material={paint} position={[0, -0.42, 0.34]} rotation-x={-0.25}>
                        <boxGeometry args={[0.045, 0.38, 0.26]} />
                    </mesh>
                </group>
            ))}
            <mesh material={M_DARK} position={[0, -0.58, 0]}>
                <cylinderGeometry args={[0.17, 0.23, 0.16, 32]} />
            </mesh>
            <group ref={flame} position={[0, -0.66, 0]}>
                <mesh position={[0, -0.3, 0]} rotation-x={Math.PI}>
                    <coneGeometry args={[0.17, 0.6, 24, 1, true]} />
                    <meshBasicMaterial color="#ff8a2a" transparent opacity={0.85} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
                </mesh>
                <mesh position={[0, -0.18, 0]} rotation-x={Math.PI}>
                    <coneGeometry args={[0.09, 0.34, 20, 1, true]} />
                    <meshBasicMaterial color="#fff3c4" transparent blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
                </mesh>
            </group>
        </group>
    );
}

/** Робот: светящиеся глаза, машет рукой */
function RobotModel({ paint, wave = true }: { paint: THREE.Material; wave?: boolean }) {
    const arm = useRef<THREE.Group>(null);
    const eyes = useMemo(() => new THREE.MeshBasicMaterial({ color: "#c7f9ff", toneMapped: false }), []);
    useEffect(() => () => eyes.dispose(), [eyes]);
    useFrame((st) => {
        const t = st.clock.elapsedTime;
        if (arm.current && wave) arm.current.rotation.z = 2.3 + Math.sin(t * 6) * 0.35;
        // Моргание
        eyes.color.setScalar(Math.sin(t * 1.7) > 0.97 ? 0.15 : 1);
    });
    return (
        <group position={[0, -0.1, 0]}>
            <RoundedBox args={[0.62, 0.48, 0.5]} radius={0.13} smoothness={4} position={[0, 0.55, 0]} material={M_WHITE} />
            <RoundedBox args={[0.5, 0.25, 0.06]} radius={0.06} smoothness={3} position={[0, 0.56, 0.24]} material={M_GLASS} />
            {[-0.11, 0.11].map((x) => (
                <mesh key={x} material={eyes} position={[x, 0.565, 0.275]} scale={[1, 0.7, 0.4]}>
                    <sphereGeometry args={[0.05, 16, 12]} />
                </mesh>
            ))}
            {[-0.34, 0.34].map((x) => (
                <mesh key={x} material={paint} position={[x, 0.55, 0]} rotation-z={Math.PI / 2}>
                    <cylinderGeometry args={[0.08, 0.08, 0.07, 24]} />
                </mesh>
            ))}
            <mesh material={M_DARK} position={[0, 0.86, 0]}>
                <cylinderGeometry args={[0.015, 0.015, 0.16, 8]} />
            </mesh>
            <mesh material={eyes} position={[0, 0.96, 0]}>
                <sphereGeometry args={[0.04, 16, 12]} />
            </mesh>
            <RoundedBox args={[0.56, 0.5, 0.42]} radius={0.12} smoothness={4} position={[0, 0.02, 0]} material={paint} />
            <mesh material={eyes} position={[0, 0.07, 0.212]}>
                <circleGeometry args={[0.06, 24]} />
            </mesh>
            {/* Левая рука висит, правая машет */}
            <group position={[-0.33, 0.18, 0]} rotation-z={-0.25}>
                <mesh material={M_WHITE} position={[0, -0.18, 0]}>
                    <capsuleGeometry args={[0.07, 0.24, 6, 16]} />
                </mesh>
            </group>
            <group ref={arm} position={[0.33, 0.18, 0]} rotation-z={wave ? 2.3 : 0.25}>
                <mesh material={M_WHITE} position={[0, -0.18, 0]}>
                    <capsuleGeometry args={[0.07, 0.24, 6, 16]} />
                </mesh>
            </group>
            {[-0.13, 0.13].map((x) => (
                <RoundedBox key={x} args={[0.17, 0.22, 0.22]} radius={0.05} smoothness={3} position={[x, -0.33, 0]} material={M_DARK} />
            ))}
        </group>
    );
}

/** Спорткар: при «ночи» включаются фары с лучами света */
function CarModel({ paint, lights }: { paint: THREE.Material; lights?: React.RefObject<boolean> }) {
    const head = useMemo(() => new THREE.MeshBasicMaterial({ color: "#6b7280", toneMapped: false }), []);
    const beams = useRef<THREE.Group>(null);
    const wheels = useRef<THREE.Group>(null);
    useEffect(() => () => head.dispose(), [head]);
    useFrame((_, dt) => {
        const on = !!lights?.current;
        head.color.set(on ? "#fff8dc" : "#8b8f99");
        if (beams.current) beams.current.visible = on;
        wheels.current?.children.forEach((w) => (w.rotation.z -= dt * 3));
    });
    return (
        <group rotation-y={-0.5} position={[0, -0.15, 0]}>
            <RoundedBox args={[1.42, 0.24, 0.68]} radius={0.1} smoothness={4} position={[0, 0.2, 0]} material={paint} />
            <RoundedBox args={[0.74, 0.24, 0.58]} radius={0.11} smoothness={4} position={[-0.1, 0.4, 0]} material={M_GLASS} />
            <RoundedBox args={[0.5, 0.04, 0.5]} radius={0.02} smoothness={2} position={[-0.12, 0.525, 0]} material={paint} />
            <mesh material={M_DARK} position={[-0.68, 0.33, 0]}>
                <boxGeometry args={[0.1, 0.03, 0.62]} />
            </mesh>
            <group ref={wheels}>
                {[
                    [0.45, 0.34],
                    [0.45, -0.34],
                    [-0.45, 0.34],
                    [-0.45, -0.34],
                ].map(([x, z]) => (
                    <group key={`${x}${z}`} position={[x, 0.1, z]}>
                        <mesh material={M_RUBBER} rotation-x={Math.PI / 2}>
                            <cylinderGeometry args={[0.15, 0.15, 0.12, 28]} />
                        </mesh>
                        <mesh material={M_CHROME} rotation-x={Math.PI / 2}>
                            <cylinderGeometry args={[0.085, 0.085, 0.125, 6]} />
                        </mesh>
                    </group>
                ))}
            </group>
            {[0.2, -0.2].map((z) => (
                <mesh key={z} material={head} position={[0.71, 0.24, z]}>
                    <boxGeometry args={[0.02, 0.05, 0.16]} />
                </mesh>
            ))}
            {[0.24, -0.24].map((z) => (
                <mesh key={z} material={M_RED} position={[-0.71, 0.25, z]}>
                    <boxGeometry args={[0.02, 0.04, 0.14]} />
                </mesh>
            ))}
            <group ref={beams} visible={false}>
                {[0.2, -0.2].map((z) => (
                    <mesh key={z} position={[1.06, 0.22, z]} rotation-z={Math.PI / 2}>
                        <coneGeometry args={[0.2, 0.7, 24, 1, true]} />
                        <meshBasicMaterial color="#fff6d5" transparent opacity={0.22} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} side={THREE.DoubleSide} />
                    </mesh>
                ))}
            </group>
        </group>
    );
}

/** Реактивный самолёт */
function JetModel({ paint }: { paint: THREE.Material }) {
    return (
        <group rotation={[0.2, -0.7, 0.15]}>
            <mesh material={M_WHITE} rotation-z={Math.PI / 2}>
                <capsuleGeometry args={[0.15, 1.1, 8, 24]} />
            </mesh>
            <mesh material={M_GLASS} position={[0.4, 0.1, 0]} scale={[1.7, 0.7, 0.8]}>
                <sphereGeometry args={[0.12, 24, 16]} />
            </mesh>
            {[1, -1].map((s) => (
                <mesh key={s} material={paint} position={[-0.05, -0.03, 0.42 * s]} rotation-y={0.45 * s}>
                    <boxGeometry args={[0.36, 0.03, 0.86]} />
                </mesh>
            ))}
            {[1, -1].map((s) => (
                <mesh key={s} material={M_DARK} position={[0.02, -0.12, 0.38 * s]} rotation-z={Math.PI / 2}>
                    <cylinderGeometry args={[0.065, 0.065, 0.3, 20]} />
                </mesh>
            ))}
            <mesh material={paint} position={[-0.6, 0.2, 0]} rotation-z={-0.4}>
                <boxGeometry args={[0.3, 0.36, 0.03]} />
            </mesh>
            <mesh material={paint} position={[-0.63, 0.03, 0]}>
                <boxGeometry args={[0.2, 0.025, 0.6]} />
            </mesh>
        </group>
    );
}

/** Квадрокоптер с крутящимися винтами */
function DroneModel({ paint }: { paint: THREE.Material }) {
    const rotors = useRef<THREE.Group>(null);
    useFrame((_, dt) => rotors.current?.children.forEach((r) => (r.rotation.y += dt * 30)));
    const arms = [
        [0.36, 0.36],
        [-0.36, 0.36],
        [0.36, -0.36],
        [-0.36, -0.36],
    ];
    return (
        <group rotation={[0.35, 0.4, 0]}>
            <RoundedBox args={[0.42, 0.14, 0.42]} radius={0.06} smoothness={3} material={paint} />
            <mesh material={M_GLASS} position={[0, 0.07, 0]} scale={[1, 0.55, 1]}>
                <sphereGeometry args={[0.13, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
            </mesh>
            {arms.map(([x, z]) => (
                <mesh key={`${x}${z}`} material={M_DARK} position={[x / 2, 0, z / 2]} rotation-y={Math.atan2(-z, x)}>
                    <boxGeometry args={[0.52, 0.035, 0.06]} />
                </mesh>
            ))}
            <group ref={rotors}>
                {arms.map(([x, z]) => (
                    <group key={`${x}${z}`} position={[x, 0.07, z]}>
                        <mesh material={M_DARK} position={[0, -0.03, 0]}>
                            <cylinderGeometry args={[0.04, 0.04, 0.07, 12]} />
                        </mesh>
                        <mesh material={M_WHITE}>
                            <boxGeometry args={[0.36, 0.008, 0.045]} />
                        </mesh>
                    </group>
                ))}
            </group>
        </group>
    );
}

/** 3D-модели в карточках каталога на экране сайта — стоят точно в окнах-превью и едут вместе с прокруткой */
const CATALOG: { name: string; color: string; price: string; Model: React.ComponentType<{ paint: THREE.Material }> }[] = [
    { name: "Jet", color: C_VIOLET, price: "8 900", Model: JetModel },
    { name: "Robo X1", color: C_CYAN, price: "12 900", Model: ({ paint }) => <RobotModel paint={paint} wave={false} /> },
    { name: "GT-01", color: C_AMBER, price: "9 400", Model: CarModel },
    { name: "Rocket", color: C_PINK, price: "7 900", Model: RocketModel },
    { name: "Drone", color: C_INDIGO, price: "11 200", Model: DroneModel },
    { name: "Robo Mini", color: "#34d399", price: "6 900", Model: ({ paint }) => <RobotModel paint={paint} wave={false} /> },
];

function catalogScroll(t: number) {
    return ease(clamp01((t - 4.6) / 1.2)) * 84;
}

/** Пиксели экрана сайта → координаты сцены экрана на z = 0 */
const SCREEN_VIEW_H = 2 * 5 * Math.tan(THREE.MathUtils.degToRad(20));
function screenToWorld(px: number, py: number): [number, number] {
    return [(px / SCREEN_W - 0.5) * SCREEN_VIEW_H * 1.6, (0.5 - py / SCREEN_H) * SCREEN_VIEW_H];
}

function CatalogItem({ index, timeline }: { index: number; timeline: React.RefObject<Timeline> }) {
    const item = CATALOG[index];
    const paint = usePaint(item.color);
    const ref = useRef<THREE.Group>(null);
    const spin = useRef<THREE.Group>(null);
    const amount = useRef(0);
    useFrame((_, dt) => {
        const g = ref.current;
        if (!g) return;
        const t = timeline.current?.t ?? 0;
        const s = siteState(t);
        amount.current += ((s.page === "catalog" ? 1 : 0) - amount.current) * Math.min(1, dt * 8);
        const hover = index === 1 && t >= 6.9 && s.page === "catalog";
        const enter = ease(clamp01(s.pageT / 0.55));
        const px = 56 + (index % 3) * 312 + 146 + (1 - enter) * 48;
        const py = 226 + Math.floor(index / 3) * 352 + 118 - catalogScroll(t);
        const [x, y] = screenToWorld(px, py);
        g.position.set(x, y, 0.2);
        g.scale.setScalar(Math.max(0.0001, amount.current * (hover ? 0.78 : 0.68)));
        g.visible = amount.current > 0.02;
        if (spin.current) spin.current.rotation.y += dt * (hover ? 1.6 : 0.6);
    });
    const { Model } = item;
    return (
        <group ref={ref}>
            <group ref={spin}>
                <Model paint={paint} />
            </group>
        </group>
    );
}

/** Сцена внутри экрана: сайт и светящийся портал справа — из него 3D-объект выходит наружу */
function SiteScreenScene({ timeline, labels, showCursor }: { timeline: React.RefObject<Timeline>; labels: ScreenLabels; showCursor: boolean }) {
    const portal = useRef<THREE.Group>(null);
    const ring = useRef<THREE.Mesh>(null);
    const ring2 = useRef<THREE.Mesh>(null);
    const glow = useRef<THREE.MeshBasicMaterial>(null);
    const glowMap = useGlowTexture();
    const color = useMemo(() => new THREE.Color(C_VIOLET), []);
    const target = useMemo(() => new THREE.Color(), []);
    const amount = useRef(0);

    useFrame((st, dt) => {
        const s = siteState(timeline.current?.t ?? 0);
        target.set(s.accent);
        color.lerp(target, Math.min(1, dt * 4));
        amount.current += ((s.portal ? 1 : 0) - amount.current) * Math.min(1, dt * 6);
        const a = amount.current;
        if (portal.current) {
            portal.current.visible = a > 0.02;
            portal.current.scale.setScalar(0.6 + a * 0.4);
        }
        if (glow.current) {
            glow.current.color.copy(color);
            glow.current.opacity = a * (0.55 + Math.sin(st.clock.elapsedTime * 2.2) * 0.08);
        }
        for (const [m, dir] of [
            [ring.current, 1],
            [ring2.current, -1],
        ] as const) {
            if (!m) continue;
            m.rotation.z += dt * 0.5 * dir;
            const mat = m.material as THREE.MeshBasicMaterial;
            mat.color.copy(color);
            mat.opacity = a * (dir > 0 ? 1 : 0.6);
        }
    });

    return (
        <>
            <PerspectiveCamera makeDefault manual aspect={SCREEN_W / SCREEN_H} position={[0, 0, 5]} fov={40} />
            <color attach="background" args={["#07070b"]} />
            <ambientLight intensity={0.6} />
            <directionalLight position={[2, 3, 4]} intensity={2.4} />
            <Environment resolution={64}>
                <Lightformer form="rect" intensity={3} position={[0, 3, 3]} scale={[6, 1, 1]} rotation-x={-Math.PI / 3} />
                <Lightformer form="rect" intensity={1.5} position={[-3, 0, 2]} scale={[1, 3, 1]} rotation-y={Math.PI / 2} />
            </Environment>

            {CATALOG.map((_, i) => (
                <CatalogItem key={i} index={i} timeline={timeline} />
            ))}

            <group ref={portal} position={[1.55, 0, 0]}>
                <mesh position={[0, 0, -1.2]}>
                    <planeGeometry args={[4.4, 4.4]} />
                    <meshBasicMaterial ref={glow} map={glowMap} transparent blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
                </mesh>
                <mesh ref={ring} position={[0, 0, -0.5]}>
                    <torusGeometry args={[0.98, 0.012, 16, 160]} />
                    <meshBasicMaterial transparent toneMapped={false} />
                </mesh>
                <mesh ref={ring2} position={[0, 0, -0.55]} rotation-x={0.25}>
                    <torusGeometry args={[1.12, 0.006, 12, 160, Math.PI * 1.4]} />
                    <meshBasicMaterial transparent toneMapped={false} />
                </mesh>
                <Sparkles count={36} scale={[2.4, 2.2, 1]} position={[0, 0, -0.6]} size={3} speed={0.6} color="#ffffff" opacity={0.7} />
            </group>

            <SiteUiLayer timeline={timeline} labels={labels} showCursor={showCursor} />
        </>
    );
}

/** Где на экране портал: x = 1.55 из ширины кадра 5.82 → в координатах экрана ноутбука (ширина 2.8) */
const PORTAL_X = (1.55 / (2 * 5 * Math.tan(THREE.MathUtils.degToRad(20)) * 1.6)) * 2.8;
const SCREEN_Y = 1.03;

/** 3D-объект, вылетающий из экрана. При смене страницы ныряет обратно в портал и выходит новым */
function PopOutObject({ timeline, lidOpen, pointer }: { timeline: React.RefObject<Timeline>; lidOpen: React.RefObject<boolean>; pointer: React.RefObject<THREE.Vector2> }) {
    const reduced = useReducedMotion();
    const holder = useRef<THREE.Group>(null);
    const spin = useRef<THREE.Group>(null);
    const shapes = useRef<(THREE.Group | null)[]>([]);
    const lamp = useRef<THREE.PointLight>(null);
    const paint = usePaint(C_VIOLET);
    const headlights = useRef(false);
    const shown = useRef(0);
    const color = useMemo(() => new THREE.Color(C_VIOLET), []);
    const target = useMemo(() => new THREE.Color(), []);
    const z = useRef(-0.2);
    const scale = useRef(0);
    const wave = useRef<THREE.Mesh>(null);
    const waveT = useRef(9);
    const wasOut = useRef(false);

    useFrame((st, dt) => {
        const h = holder.current;
        if (!h) return;
        const s = siteState(timeline.current?.t ?? 0);
        const diving = shown.current !== s.shape;
        const out = lidOpen.current && s.portal && !diving;
        const k = Math.min(1, dt * (out ? 2.6 : 7));
        z.current += ((out ? 0.95 : -0.18) - z.current) * k;
        scale.current += ((out ? 0.86 : 0.03) - scale.current) * k;
        // Нырнул в портал — меняем форму, потом выходим снова
        if (diving && scale.current < 0.06) shown.current = s.shape;

        // Волна света из портала в момент, когда объект вылетает
        if (out && !wasOut.current) waveT.current = 0;
        wasOut.current = out;
        waveT.current += dt;
        if (wave.current) {
            const w = waveT.current;
            wave.current.visible = w < 1;
            wave.current.scale.setScalar(0.3 + w * 1.5);
            const wm = wave.current.material as THREE.MeshBasicMaterial;
            wm.opacity = Math.max(0, 1 - w) * 0.9;
            wm.color.copy(color);
        }

        const p = pointer.current ?? new THREE.Vector2();
        // Выходя, объект смещается к краю экрана и перекрывает рамку — видно, что он «вырвался» наружу
        const outK = THREE.MathUtils.clamp((z.current + 0.18) / 1.13, 0, 1);
        h.position.set(PORTAL_X + outK * 0.12 + p.x * 0.12, SCREEN_Y - outK * 0.05 + Math.sin(st.clock.elapsedTime * 1.4) * 0.05 + p.y * 0.08, z.current);
        h.scale.setScalar(Math.max(0.0001, scale.current));
        h.visible = scale.current > 0.035;

        if (spin.current) {
            if (!reduced) spin.current.rotation.y += dt * 0.7;
            spin.current.rotation.x = THREE.MathUtils.lerp(spin.current.rotation.x, -p.y * 0.6, Math.min(1, dt * 4));
        }
        target.set(s.accent);
        color.lerp(target, Math.min(1, dt * 4));
        shapes.current.forEach((m, i) => {
            if (m) m.visible = i === shown.current;
        });
        paint.color.copy(color);
        headlights.current = s.night;
        if (lamp.current) {
            lamp.current.color.copy(color);
            lamp.current.intensity = 9 * Math.min(1, scale.current / 0.86);
        }
    });

    return (
        <>
            <mesh ref={wave} position={[PORTAL_X, SCREEN_Y, 0.02]} visible={false}>
                <ringGeometry args={[0.36, 0.4, 96]} />
                <meshBasicMaterial transparent blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} side={THREE.DoubleSide} />
            </mesh>
            <group ref={holder} scale={0}>
                <pointLight ref={lamp} distance={3.5} decay={2} />
                <Sparkles count={22} scale={2.8} size={4} speed={0.7} color="#ffffff" opacity={0.85} />
                <group ref={spin}>
                    <group ref={(g) => void (shapes.current[0] = g)}>
                        <RocketModel paint={paint} />
                    </group>
                    <group ref={(g) => void (shapes.current[1] = g)}>
                        <RobotModel paint={paint} />
                    </group>
                    <group ref={(g) => void (shapes.current[2] = g)} scale={1.15}>
                        <CarModel paint={paint} lights={headlights} />
                    </group>
                </group>
            </group>
        </>
    );
}

/** Клавиатура — рисуется один раз в текстуру */
function useKeyboardTexture() {
    const texture = useMemo(() => {
        const c = document.createElement("canvas");
        c.width = 1024;
        c.height = 384;
        const ctx = c.getContext("2d");
        if (ctx) {
            ctx.clearRect(0, 0, 1024, 384);
            roundRect(ctx, 2, 2, 1020, 380, 18);
            ctx.fillStyle = "rgba(20,22,26,0.35)";
            ctx.fill();
            const rows = [14, 14, 13, 12, 11];
            const pad = 14;
            const kh = (384 - pad * 7) / 6;
            ctx.fillStyle = "#121316";
            rows.forEach((n, r) => {
                const kw = (1024 - pad * (n + 1)) / n;
                for (let i = 0; i < n; i++) {
                    roundRect(ctx, pad + i * (kw + pad), pad + r * (kh + pad), kw, kh, 8);
                    ctx.fill();
                }
            });
            const y = pad + 5 * (kh + pad);
            roundRect(ctx, pad, y, 150, kh, 8);
            ctx.fill();
            roundRect(ctx, 180, y, 664, kh, 8);
            ctx.fill();
            roundRect(ctx, 860, y, 150, kh, 8);
            ctx.fill();
        }
        const t = new THREE.CanvasTexture(c);
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 4;
        return t;
    }, []);
    useEffect(() => () => texture.dispose(), [texture]);
    return texture;
}

const LID_OPEN = -0.26;
const LID_CLOSED = Math.PI / 2 - 0.03;

function Laptop({
    timeline,
    labels,
    onPage,
    onScreenClick,
}: {
    timeline: React.RefObject<Timeline>;
    labels: ScreenLabels;
    onPage: (p: PageId) => void;
    onScreenClick: () => void;
}) {
    const reduced = useReducedMotion();
    const lid = useRef<THREE.Group>(null);
    const body = useRef<THREE.Group>(null);
    const pointer = useRef(new THREE.Vector2());
    const lidOpen = useRef(false);
    const started = useRef<number | null>(null);
    const page = useRef<PageId>("home");
    const keyboard = useKeyboardTexture();
    const glowMap = useGlowTexture();
    const pool = useRef<THREE.MeshBasicMaterial>(null);
    const spill = useRef<THREE.PointLight>(null);
    const accent = useMemo(() => new THREE.Color(C_VIOLET), []);
    const accentTarget = useMemo(() => new THREE.Color(), []);

    useFrame((st, dt) => {
        pointer.current.lerp(st.pointer, Math.min(1, dt * 6));
        const t = st.clock.elapsedTime;
        if (started.current === null) started.current = t;
        if (lid.current) {
            const target = reduced || t - started.current > 0.25 ? LID_OPEN : LID_CLOSED;
            lid.current.rotation.x += (target - lid.current.rotation.x) * Math.min(1, dt * (reduced ? 60 : 2.6));
            lidOpen.current = lid.current.rotation.x < 0.05;
        }
        // Сайт «идёт» только когда крышка открыта; при «уменьшить движение» — стоит на месте
        const tl = timeline.current;
        if (tl && lidOpen.current && !reduced) tl.t = (tl.t + Math.min(dt, 0.1)) % LOOP;
        const pg = pageAt(tl?.t ?? 0).id;
        if (pg !== page.current) {
            page.current = pg;
            onPage(pg);
        }
        if (body.current && !reduced) body.current.rotation.y = Math.sin(t * 0.35) * 0.22;

        // Свет экрана: цветное пятно на столе и подсветка клавиатуры
        accentTarget.set(siteState(tl?.t ?? 0).accent);
        accent.lerp(accentTarget, Math.min(1, dt * 3));
        const on = lid.current ? THREE.MathUtils.clamp((LID_CLOSED - lid.current.rotation.x) / (LID_CLOSED - LID_OPEN), 0, 1) : 0;
        if (pool.current) {
            pool.current.color.copy(accent);
            pool.current.opacity = 0.42 * on;
        }
        if (spill.current) {
            spill.current.color.copy(accent);
            spill.current.intensity = 3.2 * on;
        }
    });

    const alu = <meshStandardMaterial color="#c9ccd3" metalness={0.6} roughness={0.3} envMapIntensity={1.4} />;

    return (
        <group ref={body} position={[0, -0.78, 0.2]}>
            <RoundedBox args={[3.1, 0.1, 2.1]} radius={0.045} smoothness={4} position={[0, 0.05, 0]}>
                {alu}
            </RoundedBox>
            <mesh rotation-x={-Math.PI / 2} position={[0, 0.101, -0.36]}>
                <planeGeometry args={[2.7, 1.0]} />
                <meshStandardMaterial map={keyboard} transparent roughness={0.55} metalness={0.2} />
            </mesh>
            <mesh rotation-x={-Math.PI / 2} position={[0, 0.101, 0.6]}>
                <planeGeometry args={[1.05, 0.62]} />
                <meshStandardMaterial color="#aeb1b8" metalness={0.85} roughness={0.38} />
            </mesh>

            <group ref={lid} position={[0, 0.1, -1.03]} rotation-x={reduced ? LID_OPEN : LID_CLOSED}>
                <RoundedBox args={[3.1, 2.0, 0.07]} radius={0.04} smoothness={4} position={[0, 1.0, -0.035]}>
                    {alu}
                </RoundedBox>
                <mesh position={[0, 1.0, 0.001]}>
                    <planeGeometry args={[3.0, 1.9]} />
                    <meshBasicMaterial color="#030304" />
                </mesh>
                <mesh
                    position={[0, SCREEN_Y, 0.003]}
                    onClick={(e) => {
                        e.stopPropagation();
                        onScreenClick();
                    }}
                >
                    <planeGeometry args={[2.8, 1.75]} />
                    <meshBasicMaterial toneMapped={false}>
                        <RenderTexture attach="map" width={SCREEN_W} height={SCREEN_H} anisotropy={8}>
                            <SiteScreenScene timeline={timeline} labels={labels} showCursor={!reduced} />
                        </RenderTexture>
                    </meshBasicMaterial>
                </mesh>

                {/* Объект выходит из экрана наружу */}
                <PopOutObject timeline={timeline} lidOpen={lidOpen} pointer={pointer} />
            </group>

            <pointLight ref={spill} position={[0, 1.0, 0.5]} distance={3.2} decay={2} intensity={0} />
            <mesh rotation-x={-Math.PI / 2} position={[0, 0.003, 0.55]}>
                <planeGeometry args={[5.2, 3.4]} />
                <meshBasicMaterial ref={pool} map={glowMap} transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
            </mesh>
            <ContactShadows position={[0, -0.005, 0]} scale={6} far={2.5} blur={2.4} opacity={0.6} resolution={256} />
        </group>
    );
}

export function SiteScene({ active }: SceneProps) {
    const tr = useTr();
    const timeline = useRef<Timeline>({ t: 0 });
    const [page, setPage] = useState<PageId>("home");

    const goTo = (id: PageId) => {
        const pg = PAGES.find((x) => x.id === id);
        if (pg) timeline.current.t = pg.start;
        setPage(id);
    };
    const goNext = () => {
        const i = PAGES.findIndex((x) => x.id === pageAt(timeline.current.t).id);
        goTo(PAGES[(i + 1) % PAGES.length].id);
    };

    const labels = useMemo<ScreenLabels>(
        () => ({
            home: tr("Главная"),
            catalog: tr("Каталог"),
            auto: tr("Авто"),
            contacts: tr("Контакты"),
            title1: tr("Сайт, который"),
            title2: tr("хочется трогать"),
            sub: tr("Живая 3D-сцена прямо в браузере"),
            cta: tr("Смотреть"),
            cta2: tr("Подробнее"),
            catalogTitle: tr("Каталог"),
            catalogSub: tr("Каждая модель — в 3D: крутите и рассматривайте"),
            productSub: tr("Робот-помощник — покрутите его в 3D"),
            toCart: tr("В корзину"),
            ar: tr("AR-примерка"),
            added: tr("Добавлено в корзину"),
            configEyebrow: tr("Конфигуратор"),
            configTitle1: tr("Соберите авто"),
            configTitle2: tr("прямо в 3D"),
            configSub: tr("Цвет, диски и фары — в реальном времени"),
            day: tr("День"),
            night: tr("Ночь"),
            som: tr("сом"),
        }),
        [tr]
    );

    return (
        <SceneFrame label="Интерактивная 3D-сцена: ноутбук с живым 3D-сайтом на экране">
            <SceneCanvas active={active} position={[0, 1.45, 6.3]} fov={34}>
                <FitWidth aspect={1.5} />
                <ambientLight intensity={0.25} />
                <spotLight position={[3, 5, 4]} angle={0.45} penumbra={1} intensity={40} />
                <Laptop timeline={timeline} labels={labels} onPage={setPage} onScreenClick={goNext} />
                <Environment resolution={256}>
                    <Lightformer form="rect" intensity={4} position={[0, 4, 3]} scale={[8, 1.5, 1]} rotation-x={-Math.PI / 2.5} />
                    <Lightformer form="rect" intensity={2.5} position={[0, 1, 5]} scale={[6, 2, 1]} />
                    <Lightformer form="rect" intensity={2} position={[-4, 1, 1]} scale={[1, 4, 1]} rotation-y={Math.PI / 2} />
                    <Lightformer form="ring" color="#a78bfa" intensity={4} position={[4, 1, -1]} scale={3} rotation-y={-Math.PI / 2} />
                </Environment>
                <OrbitControls
                    makeDefault
                    enableZoom={false}
                    enablePan={false}
                    enableDamping
                    dampingFactor={0.08}
                    rotateSpeed={0.7}
                    minPolarAngle={0.95}
                    maxPolarAngle={1.45}
                    minAzimuthAngle={-0.75}
                    maxAzimuthAngle={0.75}
                    target={[0, 0.25, 0]}
                />
            </SceneCanvas>

            <Overlay>
                <span className="hidden sm:block">
                    <DragHint />
                </span>
                <div role="group" aria-label={tr("Страница сайта")} className="pointer-events-auto flex items-center gap-0.5 rounded-full bg-white/10 p-1 ring-1 ring-white/15 backdrop-blur">
                    {PAGES.map((pg) => (
                        <button
                            key={pg.id}
                            type="button"
                            aria-pressed={pg.id === page}
                            onClick={() => goTo(pg.id)}
                            className={`cursor-pointer rounded-full px-2 py-1 text-[10.5px] font-semibold transition-colors ${FOCUS} ${
                                pg.id === page ? "bg-white text-neutral-950" : "text-neutral-300 hover:text-white"
                            }`}
                        >
                            {tr(pg.tab)}
                        </button>
                    ))}
                </div>
            </Overlay>
        </SceneFrame>
    );
}

// ============================================================
// 02 — 3D-ВИЗУАЛИЗАЦИЯ ТОВАРОВ: стеклянный флакон на подиуме
// ============================================================
const LIQUIDS = [
    { name: "Янтарь", color: "#f59e0b" },
    { name: "Изумруд", color: "#10b981" },
    { name: "Аметист", color: "#8b5cf6" },
    { name: "Рубин", color: "#e11d48" },
];

/** Этикетка флакона: рисуем на canvas */
function useLabelTexture() {
    const texture = useMemo(() => {
        const c = document.createElement("canvas");
        c.width = 512;
        c.height = 256;
        const g = c.getContext("2d");
        if (g) {
            g.fillStyle = "rgba(255,255,255,0.94)";
            if (typeof g.roundRect === "function") {
                g.beginPath();
                g.roundRect(8, 8, 496, 240, 26);
                g.fill();
            } else g.fillRect(8, 8, 496, 240);
            g.textAlign = "center";
            g.textBaseline = "middle";
            g.fillStyle = "#111111";
            g.font = "700 96px ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Arial, sans-serif";
            g.fillText("AURA", 256, 110);
            g.fillStyle = "#6b7280";
            g.font = "600 30px ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Arial, sans-serif";
            g.fillText("EAU DE PARFUM", 256, 190);
        }
        const t = new THREE.CanvasTexture(c);
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 4;
        return t;
    }, []);
    useEffect(() => () => texture.dispose(), [texture]);
    return texture;
}

/** Фон-«студия»: мягкое пятно света за флаконом (его преломляет стекло) */
function useBackdropTexture() {
    const texture = useMemo(() => {
        const c = document.createElement("canvas");
        c.width = 256;
        c.height = 256;
        const g = c.getContext("2d");
        if (g) {
            const grad = g.createRadialGradient(128, 110, 10, 128, 128, 128);
            grad.addColorStop(0, "#4a4a5e");
            grad.addColorStop(0.45, "#1d1d27");
            grad.addColorStop(1, "#0a0a0a");
            g.fillStyle = grad;
            g.fillRect(0, 0, 256, 256);
        }
        const t = new THREE.CanvasTexture(c);
        t.colorSpace = THREE.SRGBColorSpace;
        return t;
    }, []);
    useEffect(() => () => texture.dispose(), [texture]);
    return texture;
}

function Bottle({ color }: { color: string }) {
    const liquid = useRef<THREE.MeshPhysicalMaterial>(null);
    const target = useMemo(() => new THREE.Color(color), [color]);
    const label = useLabelTexture();

    // плавная смена цвета жидкости
    useFrame((_, dt) => {
        const k = Math.min(1, dt * 4);
        liquid.current?.color.lerp(target, k);
    });

    return (
        <group position={[0, -0.12, 0]} scale={0.86}>
            {/* стекло */}
            <RoundedBox args={[1.05, 1.3, 0.55]} radius={0.14} smoothness={6} castShadow>
                <meshPhysicalMaterial
                    color="#ffffff"
                    transmission={1}
                    thickness={0.8}
                    roughness={0.04}
                    ior={1.45}
                    clearcoat={1}
                    clearcoatRoughness={0.04}
                    envMapIntensity={1.6}
                />
            </RoundedBox>
            {/* жидкость */}
            <RoundedBox args={[0.88, 0.92, 0.38]} radius={0.1} smoothness={4} position={[0, -0.15, 0]}>
                <meshPhysicalMaterial ref={liquid} color={color} roughness={0.12} clearcoat={1} sheen={0.4} />
            </RoundedBox>
            {/* этикетка */}
            <mesh position={[0, -0.12, 0.279]}>
                <planeGeometry args={[0.62, 0.31]} />
                <meshStandardMaterial map={label} transparent roughness={0.45} />
            </mesh>
            {/* горлышко и крышка */}
            <mesh position={[0, 0.72, 0]}>
                <cylinderGeometry args={[0.12, 0.15, 0.14, 40]} />
                <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.22} />
            </mesh>
            <RoundedBox args={[0.44, 0.36, 0.44]} radius={0.07} smoothness={4} position={[0, 0.97, 0]} castShadow>
                <meshStandardMaterial color="#0c0c0e" metalness={0.7} roughness={0.22} />
            </RoundedBox>
            {/* подиум */}
            <mesh position={[0, -0.71, 0]} receiveShadow>
                <cylinderGeometry args={[0.95, 0.98, 0.1, 64]} />
                <meshStandardMaterial color="#17171c" metalness={0.4} roughness={0.25} />
            </mesh>
            <ContactShadows position={[0, -0.655, 0]} scale={2.2} far={1.2} blur={2.4} opacity={0.6} resolution={256} />
        </group>
    );
}

export function ProductScene({ active }: SceneProps) {
    const tr = useTr();
    const reduced = useReducedMotion();
    const [index, setIndex] = useState(0);
    const [picked, setPicked] = useState(false);
    const backdrop = useBackdropTexture();

    // Пока посетитель не выбрал цвет сам — флакон меняет цвета
    useEffect(() => {
        if (!active || picked || reduced) return;
        const id = setInterval(() => setIndex((x) => (x + 1) % LIQUIDS.length), 2600);
        return () => clearInterval(id);
    }, [active, picked, reduced]);

    return (
        <SceneFrame label="Интерактивная 3D-модель флакона духов: можно вращать и менять цвет">
            <SceneCanvas active={active} position={[0, 0.25, 4]} fov={36}>
                <ambientLight intensity={0.35} />
                <spotLight position={[2.5, 4, 3]} angle={0.4} penumbra={1} intensity={30} castShadow />
                <mesh position={[0, 0.1, -2.2]}>
                    <planeGeometry args={[7, 7]} />
                    <meshBasicMaterial map={backdrop} toneMapped={false} />
                </mesh>
                <Bottle color={LIQUIDS[index].color} />
                <Environment resolution={256}>
                    <Lightformer form="rect" intensity={3} position={[0, 3, 2]} scale={[4, 1, 1]} rotation-x={-Math.PI / 2.5} />
                    <Lightformer form="rect" intensity={2.5} position={[-3, 1, 1]} scale={[1, 3, 1]} rotation-y={Math.PI / 2} />
                    <Lightformer form="rect" intensity={2.5} position={[3, 1, 1]} scale={[1, 3, 1]} rotation-y={-Math.PI / 2} />
                    <Lightformer form="ring" intensity={1.5} position={[0, 0, -4]} scale={4} />
                </Environment>
                <Controls speed={1.6} minPolar={1.05} maxPolar={1.75} />
            </SceneCanvas>

            <Overlay>
                <DragHint />
                <div role="group" aria-label={tr("Цвет флакона")} className="pointer-events-auto flex items-center gap-1.5 rounded-full bg-white/10 p-1.5 ring-1 ring-white/15 backdrop-blur">
                    {LIQUIDS.map((l, k) => (
                        <button
                            key={l.name}
                            type="button"
                            aria-label={tr(l.name)}
                            aria-pressed={k === index}
                            onClick={() => {
                                setIndex(k);
                                setPicked(true);
                            }}
                            className={`h-5 w-5 cursor-pointer rounded-full ring-2 ring-offset-1 ring-offset-neutral-900 transition-shadow ${FOCUS} ${
                                k === index ? "ring-white" : "ring-transparent hover:ring-white/50"
                            }`}
                            style={{ background: l.color }}
                        />
                    ))}
                </div>
            </Overlay>
        </SceneFrame>
    );
}

// ============================================================
// 03 — ВИЗУАЛИЗАЦИЯ ЗДАНИЙ: вилла с бассейном, день и вечер
// ============================================================
function useArchMaterials() {
    const mats = useMemo(
        () => ({
            concrete: new THREE.MeshStandardMaterial({ color: "#ecebe7", roughness: 0.85 }),
            wood: new THREE.MeshStandardMaterial({ color: "#3b2f2a", roughness: 0.6 }),
            roof: new THREE.MeshStandardMaterial({ color: "#f5f5f4", roughness: 0.7 }),
            glass: new THREE.MeshStandardMaterial({
                color: "#14213d",
                metalness: 0.75,
                roughness: 0.08,
                emissive: new THREE.Color("#ffb24d"),
                emissiveIntensity: 0,
            }),
            grass: new THREE.MeshStandardMaterial({ color: "#3a6332", roughness: 1 }),
            stone: new THREE.MeshStandardMaterial({ color: "#d6d3d1", roughness: 0.9 }),
            pool: new THREE.MeshStandardMaterial({
                color: "#0ea5e9",
                roughness: 0.08,
                metalness: 0.1,
                emissive: new THREE.Color("#22d3ee"),
                emissiveIntensity: 0.15,
            }),
            trunk: new THREE.MeshStandardMaterial({ color: "#5b4636", roughness: 0.9 }),
            leaf: new THREE.MeshStandardMaterial({ color: "#3f7d4a", roughness: 0.8, flatShading: true }),
        }),
        []
    );
    useEffect(() => () => Object.values(mats).forEach((m) => m.dispose()), [mats]);
    return mats;
}

type Vec3 = [number, number, number];

function Block({ args, position, material, cast = true }: { args: Vec3; position: Vec3; material: THREE.Material; cast?: boolean }) {
    return (
        <mesh position={position} material={material} castShadow={cast} receiveShadow>
            <boxGeometry args={args} />
        </mesh>
    );
}

function Tree({ position, scale = 1, material, trunk }: { position: Vec3; scale?: number; material: THREE.Material; trunk: THREE.Material }) {
    return (
        <group position={position} scale={scale}>
            <mesh position={[0, 0.18, 0]} material={trunk} castShadow>
                <cylinderGeometry args={[0.04, 0.06, 0.36, 8]} />
            </mesh>
            <mesh position={[0, 0.56, 0]} material={material} castShadow>
                <icosahedronGeometry args={[0.32, 0]} />
            </mesh>
        </group>
    );
}

const DAY_GRASS = new THREE.Color("#3a6332");
const NIGHT_GRASS = new THREE.Color("#1d2c23");
const DAY_SUN = new THREE.Color("#fff4e0");
const NIGHT_SUN = new THREE.Color("#7c8fd6");

function Villa({ night }: { night: boolean }) {
    const m = useArchMaterials();
    const scene = useThree((s) => s.scene);
    const t = useRef(0); // 0 — день, 1 — вечер
    const sun = useRef<THREE.DirectionalLight>(null);
    const hemi = useRef<THREE.HemisphereLight>(null);
    const warmA = useRef<THREE.PointLight>(null);
    const warmB = useRef<THREE.PointLight>(null);
    const poolLight = useRef<THREE.PointLight>(null);

    useFrame((_, dt) => {
        t.current = THREE.MathUtils.damp(t.current, night ? 1 : 0, 2.5, dt);
        const n = t.current;
        const lerp = THREE.MathUtils.lerp;
        if (sun.current) {
            sun.current.intensity = lerp(2.2, 0.25, n);
            sun.current.color.lerpColors(DAY_SUN, NIGHT_SUN, n);
        }
        if (hemi.current) hemi.current.intensity = lerp(0.9, 0.12, n);
        if (warmA.current) warmA.current.intensity = lerp(0, 2.2, n);
        if (warmB.current) warmB.current.intensity = lerp(0, 2.2, n);
        if (poolLight.current) poolLight.current.intensity = lerp(0, 1.6, n);
        m.glass.emissiveIntensity = lerp(0, 2.4, n);
        m.pool.emissiveIntensity = lerp(0.15, 1.8, n);
        m.grass.color.lerpColors(DAY_GRASS, NIGHT_GRASS, n);
        scene.environmentIntensity = lerp(1, 0.2, n);
    });

    return (
        <group position={[0, -0.35, 0]}>
            {/* свет */}
            <hemisphereLight ref={hemi} args={["#dbeafe", "#3f3f46", 0.9]} />
            <directionalLight
                ref={sun}
                position={[4, 6, 3]}
                intensity={2.2}
                castShadow
                shadow-mapSize={[1024, 1024]}
                shadow-bias={-0.0004}
                shadow-camera-left={-4}
                shadow-camera-right={4}
                shadow-camera-top={4}
                shadow-camera-bottom={-4}
            />
            <pointLight ref={warmA} position={[-0.5, 0.45, 0.15]} distance={3} decay={2} color="#ffb24d" intensity={0} />
            <pointLight ref={warmB} position={[0.35, 1.2, -0.1]} distance={3} decay={2} color="#ffb24d" intensity={0} />
            <pointLight ref={poolLight} position={[1.05, 0.25, 1.05]} distance={1.8} decay={2} color="#22d3ee" intensity={0} />

            {/* участок */}
            <RoundedBox args={[4.4, 0.24, 3.4]} radius={0.1} smoothness={4} position={[0, -0.12, 0]} receiveShadow material={m.grass} />
            <Block args={[2.2, 0.04, 1.1]} position={[0.55, 0.02, 0.95]} material={m.stone} cast={false} />
            <Block args={[1.2, 0.05, 0.62]} position={[1.05, 0.035, 1.05]} material={m.pool} cast={false} />
            <Block args={[0.5, 0.03, 0.9]} position={[-0.55, 0.015, 1.15]} material={m.stone} cast={false} />

            {/* первый этаж */}
            <Block args={[2.3, 0.8, 1.5]} position={[-0.45, 0.4, -0.35]} material={m.concrete} />
            <Block args={[1.7, 0.56, 0.02]} position={[-0.55, 0.38, 0.411]} material={m.glass} cast={false} />
            <Block args={[0.02, 0.56, 1.0]} position={[0.711, 0.38, -0.35]} material={m.glass} cast={false} />
            <Block args={[2.4, 0.06, 1.6]} position={[-0.45, 0.83, -0.35]} material={m.roof} />

            {/* второй этаж — консоль над террасой */}
            <Block args={[2.5, 0.7, 1.35]} position={[0.2, 1.21, -0.45]} material={m.wood} />
            <Block args={[2.1, 0.36, 0.02]} position={[0.25, 1.21, 0.231]} material={m.glass} cast={false} />
            <Block args={[0.02, 0.36, 0.9]} position={[1.461, 1.21, -0.45]} material={m.glass} cast={false} />
            <Block args={[2.6, 0.06, 1.45]} position={[0.2, 1.59, -0.45]} material={m.roof} />
            <Block args={[0.08, 0.86, 0.08]} position={[1.38, 0.43, 0.15]} material={m.concrete} />

            {/* деревья */}
            <Tree position={[-1.75, 0, 1.0]} material={m.leaf} trunk={m.trunk} />
            <Tree position={[-1.85, 0, -0.95]} scale={1.2} material={m.leaf} trunk={m.trunk} />
            <Tree position={[1.85, 0, -1.25]} scale={0.9} material={m.leaf} trunk={m.trunk} />

            <ContactShadows position={[0, -0.25, 0]} scale={7} far={1} blur={2.5} opacity={0.45} resolution={256} />
        </group>
    );
}

export function ArchScene({ active }: SceneProps) {
    const tr = useTr();
    const [night, setNight] = useState(false);
    const [touched, setTouched] = useState(false);

    // Когда карточка появилась — «наступает вечер» и в окнах загорается свет
    useEffect(() => {
        if (!active || touched) return;
        const id = setTimeout(() => setNight(true), 1400);
        return () => clearTimeout(id);
    }, [active, touched]);

    const pick = (v: boolean) => {
        setNight(v);
        setTouched(true);
    };

    return (
        <SceneFrame label="Интерактивная 3D-модель виллы с бассейном: можно вращать и включить вечерний свет">
            <SceneCanvas active={active} position={[5.8, 4.0, 6.2]} fov={30} shadows>
                <FitWidth aspect={1.15} />
                <Villa night={night} />
                {night && <Sparkles count={28} scale={[5, 2.2, 4]} position={[0, 1.2, 0]} size={2.2} speed={0.3} opacity={0.9} color="#fde68a" />}
                <Environment resolution={256}>
                    <Lightformer form="rect" intensity={2} position={[0, 5, 0]} scale={[10, 10, 1]} rotation-x={Math.PI / 2} color="#dbeafe" />
                    <Lightformer form="rect" intensity={1.5} position={[-5, 2, 2]} scale={[4, 2, 1]} rotation-y={Math.PI / 2} />
                </Environment>
                <Controls speed={0.7} minPolar={0.55} maxPolar={1.3} target={[0, 0.35, 0]} />
            </SceneCanvas>

            <Overlay>
                <DragHint />
                <div role="group" aria-label={tr("Освещение")} className="pointer-events-auto flex items-center gap-1 rounded-full bg-white/10 p-1 ring-1 ring-white/15 backdrop-blur">
                    {[
                        { v: false, label: "День", icon: Sun },
                        { v: true, label: "Вечер", icon: Moon },
                    ].map(({ v, label, icon: Icon }) => (
                        <button
                            key={label}
                            type="button"
                            aria-pressed={night === v}
                            onClick={() => pick(v)}
                            className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${FOCUS} ${
                                night === v ? "bg-white text-neutral-950" : "text-neutral-200 hover:bg-white/10"
                            }`}
                        >
                            <Icon size={12} aria-hidden="true" />
                            {tr(label)}
                        </button>
                    ))}
                </div>
            </Overlay>
        </SceneFrame>
    );
}
