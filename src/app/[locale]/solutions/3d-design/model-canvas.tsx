"use client";

/* Сцена одной модели: студийный свет без внешних HDR-файлов, мягкая тень, вращение мышью/пальцем.
   Режимы просмотра как в 3D-студиях: текстура / глина (чистая форма) / сетка (топология).
   После загрузки модель плавно «выезжает» и доворачивается. Загружается лениво (см. model-gallery.tsx).
   «Фишка» модели (покраска / разбор / позы) — model-features.tsx. */

import { Suspense, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
    Bounds,
    Center,
    ContactShadows,
    Environment,
    Lightformer,
    OrbitControls,
    useBounds,
    useGLTF,
    useProgress,
} from "@react-three/drei";
import { MathUtils, MeshBasicMaterial, MeshStandardMaterial, type Group, type Material, type Mesh } from "three";
import { ExplodeRig, PaintRig, PoseRig } from "./model-features";
import type { PoseId } from "./three-models";

// Декодер Draco лежит на нашем сайте (public/draco/), а не на чужом CDN
const DRACO_PATH = "/draco/";

export type ViewMode = "texture" | "clay" | "wire";

export type FeatureState =
    | { kind: "paint"; color: string | null }
    | { kind: "explode"; exploded: boolean }
    | { kind: "poses"; pose: PoseId };

function Model({
    url,
    mode,
    feature,
    motion,
    onReady,
}: {
    url: string;
    mode: ViewMode;
    feature?: FeatureState;
    motion: boolean;
    onReady?: () => void;
}) {
    const { scene } = useGLTF(url, DRACO_PATH);

    // Материалы режимов «глина» и «сетка» — по одному на модель
    const clay = useMemo(() => new MeshStandardMaterial({ color: "#d9d6d1", roughness: 0.92, metalness: 0 }), []);
    const wire = useMemo(() => new MeshBasicMaterial({ color: "#8f8f8f", wireframe: true, transparent: true, opacity: 0.55 }), []);
    useEffect(() => () => {
        clay.dispose();
        wire.dispose();
    }, [clay, wire]);

    useEffect(() => {
        onReady?.();
    }, [onReady]);

    // Подмена материалов по режиму; исходные храним в userData, чтобы вернуть «текстуру»
    useEffect(() => {
        scene.traverse((obj) => {
            const mesh = obj as Mesh;
            if (!mesh.isMesh) return;
            if (!mesh.userData.originalMaterial) mesh.userData.originalMaterial = mesh.material;
            mesh.material = mode === "texture" ? (mesh.userData.originalMaterial as Material) : mode === "clay" ? clay : wire;
        });
        return () => {
            scene.traverse((obj) => {
                const mesh = obj as Mesh;
                if (mesh.isMesh && mesh.userData.originalMaterial) mesh.material = mesh.userData.originalMaterial as Material;
            });
        };
    }, [scene, mode, clay, wire]);

    return (
        <>
            <primitive object={scene} />
            {feature?.kind === "paint" && <PaintRig scene={scene} color={feature.color} />}
            {feature?.kind === "explode" && <ExplodeRig scene={scene} exploded={feature.exploded} />}
            {feature?.kind === "poses" && <PoseRig scene={scene} pose={feature.pose} idle={motion} />}
        </>
    );
}

// Появление: модель поднимается снизу и доворачивается (≈1 с), с плавным затуханием
function Intro({ children }: { children: ReactNode }) {
    const ref = useRef<Group>(null);
    useFrame((_, delta) => {
        const g = ref.current;
        if (!g) return;
        g.position.y = MathUtils.damp(g.position.y, 0, 4, delta);
        g.rotation.y = MathUtils.damp(g.rotation.y, 0, 3, delta);
    });
    return (
        <group ref={ref} position={[0, -0.25, 0]} rotation={[0, -0.9, 0]}>
            {children}
        </group>
    );
}

// Сброс вида: заново вписываем модель в кадр
function Refit({ signal }: { signal: number }) {
    const bounds = useBounds();
    useEffect(() => {
        if (signal > 0) bounds.refresh().clip().fit();
    }, [signal, bounds]);
    return null;
}

function Progress({ label }: { label: string }) {
    const { progress } = useProgress();
    return (
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
            <div className="flex flex-col items-center gap-3 whitespace-nowrap">
                <span className="h-1 w-32 overflow-hidden rounded-full bg-neutral-200">
                    <span className="block h-full rounded-full bg-neutral-950 transition-[width] duration-300" style={{ width: `${Math.round(progress)}%` }} />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                    {label} {Math.round(progress)}%
                </span>
            </div>
        </div>
    );
}

export function ModelCanvas({
    url,
    loadingLabel,
    autoRotate,
    mode,
    zoom = false,
    feature,
    motion = true,
    resetSignal,
    onReady,
    onInteract,
    active = true,
}: {
    url: string;
    loadingLabel: string;
    autoRotate: boolean;
    mode: ViewMode;
    /** приближение/отдаление колесом и щипком — только в полноэкранном режиме */
    zoom?: boolean;
    feature?: FeatureState;
    /** false — посетитель просил меньше анимации: без «дыхания» и покачиваний */
    motion?: boolean;
    resetSignal: number;
    onReady?: () => void;
    onInteract?: () => void;
    /** false — сцена за пределами экрана: не перерисовываем, экономим батарею и видеокарту */
    active?: boolean;
}) {
    // Освобождаем память, когда модель уходит со страницы
    useEffect(() => () => useGLTF.clear(url), [url]);

    const [loaded, setLoaded] = useState(false);
    const handleReady = useCallback(() => {
        setLoaded(true);
        onReady?.();
    }, [onReady]);

    return (
        <div className="relative h-full w-full">
        <Canvas
            camera={{ position: [2.8, 1.6, 3.4], fov: 35 }}
            dpr={[1, 1.75]}
            frameloop={active ? "always" : "never"}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
            <ambientLight intensity={0.45} />
            <directionalLight position={[4, 6, 4]} intensity={1.4} />

            {/* Студийные софтбоксы — строятся на лету, без загрузки HDR */}
            <Environment resolution={256}>
                <Lightformer form="rect" intensity={2.2} position={[0, 4, -5]} scale={[10, 4, 1]} />
                <Lightformer form="rect" intensity={1.1} position={[-5, 2, 1]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
                <Lightformer form="rect" intensity={1.1} position={[5, 2, 1]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} />
                <Lightformer form="circle" intensity={0.8} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={4} />
            </Environment>

            <Suspense fallback={null}>
                <Bounds fit clip observe margin={1.45}>
                    <Intro>
                        <Center top>
                            <Model url={url} mode={mode} feature={feature} motion={motion} onReady={handleReady} />
                        </Center>
                    </Intro>
                    <Refit signal={resetSignal} />
                </Bounds>
                <ContactShadows position={[0, 0, 0]} opacity={mode === "wire" ? 0.15 : 0.45} scale={10} blur={2.4} far={4} resolution={512} />
            </Suspense>

            <OrbitControls
                makeDefault
                autoRotate={autoRotate}
                autoRotateSpeed={0.9}
                enablePan={false}
                enableZoom={zoom}
                enableDamping
                minPolarAngle={0.2}
                maxPolarAngle={Math.PI / 2.05}
                onStart={onInteract}
            />
        </Canvas>
        {!loaded && <Progress label={loadingLabel} />}
        </div>
    );
}
