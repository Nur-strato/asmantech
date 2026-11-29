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
import { ContactShadows, Environment, Float, Lightformer, MeshTransmissionMaterial, OrbitControls, RoundedBox, Sparkles } from "@react-three/drei";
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
// 01 — РАЗРАБОТКА 3D-САЙТОВ: жидкое стекло среди панелей сайта
// ============================================================
function UiPanel({ position, rotation, accent }: { position: [number, number, number]; rotation: [number, number, number]; accent: string }) {
    return (
        <group position={position} rotation={rotation}>
            <RoundedBox args={[1.25, 0.8, 0.03]} radius={0.05} smoothness={4}>
                <meshStandardMaterial color="#10121a" metalness={0.4} roughness={0.3} />
            </RoundedBox>
            <mesh position={[-0.27, 0.22, 0.021]}>
                <boxGeometry args={[0.5, 0.06, 0.005]} />
                <meshBasicMaterial color={accent} toneMapped={false} />
            </mesh>
            <mesh position={[-0.19, 0.09, 0.021]}>
                <boxGeometry args={[0.66, 0.035, 0.005]} />
                <meshBasicMaterial color="#9ca3af" />
            </mesh>
            <mesh position={[-0.27, -0.01, 0.021]}>
                <boxGeometry args={[0.5, 0.035, 0.005]} />
                <meshBasicMaterial color="#4b5563" />
            </mesh>
            <mesh position={[0.33, -0.23, 0.021]}>
                <boxGeometry args={[0.36, 0.13, 0.005]} />
                <meshBasicMaterial color={accent} toneMapped={false} />
            </mesh>
        </group>
    );
}

const KNOT_BACKGROUND = new THREE.Color("#1d1638");

function GlassKnot() {
    const ref = useRef<THREE.Mesh>(null);
    useFrame((_, dt) => {
        if (!ref.current) return;
        ref.current.rotation.x += dt * 0.12;
        ref.current.rotation.y += dt * 0.18;
    });
    return (
        <Float speed={1.6} rotationIntensity={0.4} floatIntensity={0.7}>
            <mesh ref={ref} scale={0.82}>
                <torusKnotGeometry args={[0.72, 0.25, 256, 40]} />
                <MeshTransmissionMaterial
                    backside
                    samples={6}
                    resolution={512}
                    thickness={0.3}
                    roughness={0.05}
                    ior={1.3}
                    chromaticAberration={0.6}
                    anisotropicBlur={0.2}
                    distortion={0.35}
                    distortionScale={0.4}
                    temporalDistortion={0.12}
                    color="#f5f3ff"
                    background={KNOT_BACKGROUND}
                />
            </mesh>
        </Float>
    );
}

export function SiteScene({ active }: SceneProps) {
    return (
        <SceneFrame label="Интерактивная 3D-сцена: стеклянная фигура среди панелей сайта">
            <SceneCanvas active={active} position={[0, 0.1, 4.6]} fov={38}>
                <ambientLight intensity={0.4} />
                <GlassKnot />

                {/* яркие объекты позади — их преломляет стекло */}
                <mesh position={[-1.25, 0.65, -1.4]}>
                    <sphereGeometry args={[0.42, 48, 48]} />
                    <meshBasicMaterial color="#8b5cf6" toneMapped={false} />
                </mesh>
                <mesh position={[1.3, -0.55, -1.6]}>
                    <sphereGeometry args={[0.34, 48, 48]} />
                    <meshBasicMaterial color="#22d3ee" toneMapped={false} />
                </mesh>
                <mesh position={[0.55, 1.05, -2.1]}>
                    <sphereGeometry args={[0.22, 32, 32]} />
                    <meshBasicMaterial color="#e879f9" toneMapped={false} />
                </mesh>

                <UiPanel position={[-1.55, -0.45, -0.9]} rotation={[0.05, 0.45, -0.04]} accent="#a78bfa" />
                <UiPanel position={[1.6, 0.55, -1.1]} rotation={[-0.05, -0.5, 0.05]} accent="#22d3ee" />

                <Sparkles count={60} scale={[5, 3.2, 2.5]} size={2.4} speed={0.35} opacity={0.8} color="#c4b5fd" />

                <Environment resolution={256}>
                    <group rotation={[-Math.PI / 3, 0, 1]}>
                        <Lightformer form="circle" intensity={4} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={2} />
                        <Lightformer form="circle" intensity={2} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={2} />
                        <Lightformer form="ring" color="#a78bfa" intensity={6} rotation-y={Math.PI / 2} position={[-1, -1, -1]} scale={10} />
                        <Lightformer form="ring" color="#22d3ee" intensity={4} rotation-y={-Math.PI / 2} position={[10, 1, 0]} scale={8} />
                    </group>
                </Environment>

                <Controls speed={1.4} minPolar={1.0} maxPolar={2.1} />
            </SceneCanvas>

            <Overlay>
                <DragHint />
                <span className="inline-flex gap-1">
                    {["WebGL", "60 FPS"].map((c) => (
                        <span key={c} className="rounded-full bg-white/10 px-2 py-1.5 font-mono text-[10px] font-semibold text-neutral-200 ring-1 ring-white/15 backdrop-blur">
                            {c}
                        </span>
                    ))}
                </span>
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
