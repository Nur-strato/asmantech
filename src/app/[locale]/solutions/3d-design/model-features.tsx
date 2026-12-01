"use client";

/* «Фишки» моделей — работают внутри сцены (react-three-fiber), без перезагрузки модели:
   PaintRig   — перекраска обивки шейдером: складки, швы и блики кожи сохраняются, каркас не трогаем.
   ExplodeRig — бургер расходится по слоям с лёгкой задержкой между ними; камера заранее отъезжает.
   PoseRig    — позы робота: корпус задаёт позу, а углы в суставах считает обратная кинематика,
                поэтому лапы стоят на полу, а не проваливаются и не висят в воздухе. */

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useBounds } from "@react-three/drei";
import { Box3, Color, MathUtils, type Material, type Mesh, type Object3D } from "three";
import type { PoseId } from "./three-models";

/* ---------------- Покраска ---------------- */

type PaintShader = { uniforms: Record<string, { value: unknown }>; fragmentShader: string };

export function PaintRig({ scene, color }: { scene: Object3D; color: string | null }) {
    const uniforms = useMemo(() => ({ uTint: { value: new Color("#7b5a44") }, uAmount: { value: 0 } }), []);
    const target = useMemo(() => new Color(), []);

    useEffect(() => {
        const patched: Material[] = [];
        scene.traverse((obj) => {
            const mesh = obj as Mesh;
            if (!mesh.isMesh) return;
            const material = (mesh.userData.originalMaterial ?? mesh.material) as Material;
            if (patched.includes(material)) return;
            material.onBeforeCompile = (shader: PaintShader) => {
                shader.uniforms.uTint = uniforms.uTint;
                shader.uniforms.uAmount = uniforms.uAmount;
                shader.fragmentShader = shader.fragmentShader
                    .replace("#include <common>", "#include <common>\nuniform vec3 uTint;\nuniform float uAmount;")
                    .replace(
                        "#include <map_fragment>",
                        /* glsl */ `#include <map_fragment>
                        {
                            vec3 src = diffuseColor.rgb;
                            // обивка — тёплая (красный заметно больше синего), каркас — нейтрально-серый
                            float warm = (src.r - src.b) / (src.r + src.g + src.b + 1e-4);
                            float mask = smoothstep(0.1, 0.2, warm) * smoothstep(0.003, 0.02, src.r);
                            // переносим светотень исходной кожи на новый цвет
                            float lum = dot(src, vec3(0.2126, 0.7152, 0.0722));
                            vec3 painted = min(uTint * (lum / 0.105), vec3(1.0));
                            diffuseColor.rgb = mix(src, painted, mask * uAmount);
                        }`
                    );
            };
            material.customProgramCacheKey = () => "asman-paint";
            material.needsUpdate = true;
            patched.push(material);
        });
        return () => {
            for (const material of patched) {
                material.onBeforeCompile = () => {};
                material.customProgramCacheKey = () => "";
                material.needsUpdate = true;
            }
        };
    }, [scene, uniforms]);

    useFrame((_, delta) => {
        const dt = Math.min(delta, 0.05);
        if (color) {
            target.set(color);
            // из исходного цвета — сразу в новый, без «грязного» перехода через старый оттенок
            if (uniforms.uAmount.value < 0.02) uniforms.uTint.value.copy(target);
            uniforms.uTint.value.lerp(target, 1 - Math.exp(-7 * dt));
        }
        uniforms.uAmount.value = MathUtils.damp(uniforms.uAmount.value, color ? 1 : 0, 7, dt);
    });

    return null;
}

/* ---------------- Разбор на слои ---------------- */

const LAYER_GAP = 0.2; // в единицах модели (высота бургера ≈ 1,5)
const STAGGER = 0.08; // задержка между слоями (доля общего хода)
const EXPLODE_SPEED = 1 / 1.1; // ход 0→1 примерно за 1,1 с

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export function ExplodeRig({ scene, exploded }: { scene: Object3D; exploded: boolean }) {
    const bounds = useBounds();
    const progress = useRef(0);

    const layers = useMemo(() => {
        const list: Object3D[] = [];
        scene.traverse((obj) => {
            if (obj.name.startsWith("layer_")) list.push(obj);
        });
        return list.sort((a, b) => Number(a.userData.order ?? 0) - Number(b.userData.order ?? 0));
    }, [scene]);

    // Камера отъезжает/подъезжает одновременно со слоями: вписываем в кадр конечную высоту
    const first = useRef(true);
    useEffect(() => {
        if (first.current) {
            first.current = false;
            return;
        }
        const saved = layers.map((layer) => layer.position.y);
        for (const layer of layers) layer.position.y = 0;
        const box = new Box3().setFromObject(scene);
        layers.forEach((layer, i) => (layer.position.y = saved[i]));
        if (exploded) box.max.y += (layers.length - 1) * LAYER_GAP;
        bounds.refresh(box).clip().fit();
    }, [exploded, layers, scene, bounds]);

    useEffect(
        () => () => {
            for (const layer of layers) layer.position.y = 0;
        },
        [layers]
    );

    // Срезы (материал "cut"): живая фактура вместо плоской заливки — поры мякиша, волокна мяса, прожилки салата
    useEffect(() => {
        const cuts = new Set<Material>();
        scene.traverse((obj) => {
            const mesh = obj as Mesh;
            const material = (mesh.userData.originalMaterial ?? mesh.material) as Material | undefined;
            if (mesh.isMesh && material?.name === "cut") cuts.add(material);
        });
        for (const material of cuts) {
            material.onBeforeCompile = (shader: PaintShader & { vertexShader: string }) => {
                shader.vertexShader = shader.vertexShader
                    .replace("#include <common>", "#include <common>\nvarying vec3 vCutPos;")
                    .replace("#include <begin_vertex>", "#include <begin_vertex>\nvCutPos = position;");
                shader.fragmentShader = shader.fragmentShader
                    .replace(
                        "#include <common>",
                        /* glsl */ `#include <common>
                        varying vec3 vCutPos;
                        float cutHash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
                        float cutNoise(vec3 p) {
                            vec3 i = floor(p), f = fract(p);
                            f = f * f * (3.0 - 2.0 * f);
                            return mix(
                                mix(mix(cutHash(i), cutHash(i + vec3(1, 0, 0)), f.x), mix(cutHash(i + vec3(0, 1, 0)), cutHash(i + vec3(1, 1, 0)), f.x), f.y),
                                mix(mix(cutHash(i + vec3(0, 0, 1)), cutHash(i + vec3(1, 0, 1)), f.x), mix(cutHash(i + vec3(0, 1, 1)), cutHash(i + vec3(1, 1, 1)), f.x), f.y),
                                f.z);
                        }`
                    )
                    .replace(
                        "#include <color_fragment>",
                        /* glsl */ `#include <color_fragment>
                        {
                            float broad = cutNoise(vCutPos * 9.0);
                            float fine = cutNoise(vCutPos * 48.0);
                            float pores = smoothstep(0.62, 0.9, cutNoise(vCutPos * 26.0 + 7.0));
                            diffuseColor.rgb *= (0.7 + 0.42 * broad + 0.2 * fine) * (1.0 - 0.3 * pores);
                        }`
                    );
            };
            material.customProgramCacheKey = () => "asman-cut";
            material.needsUpdate = true;
        }
    }, [scene]);

    useFrame((_, delta) => {
        const dt = Math.min(delta, 0.05);
        const goal = exploded ? 1 : 0;
        if (progress.current === goal) return;
        const step = dt * EXPLODE_SPEED;
        progress.current = goal > progress.current ? Math.min(goal, progress.current + step) : Math.max(goal, progress.current - step);
        const n = layers.length;
        const span = 1 + STAGGER * (n - 1);
        layers.forEach((layer, i) => {
            // при разборе первой поднимается верхняя булка, при сборке первыми оседают нижние слои —
            // зазоры только растут, слои никогда не проходят друг сквозь друга
            const local = MathUtils.clamp(progress.current * span - STAGGER * (n - 1 - i), 0, 1);
            layer.position.y = easeInOutCubic(local) * i * LAYER_GAP;
        });
    });

    return null;
}

/* ---------------- Позы робота ---------------- */

type V2 = [number, number]; // [z, y] — боковая проекция: z вперёд (к морде), y вверх

interface PoseParams {
    /** сдвиг корпуса по высоте и вперёд-назад */
    dy: number;
    dz: number;
    /** наклон корпуса, рад: + морда вверх (вращение вокруг заднего таза) */
    pitch: number;
    /** сдвиг задних стоп вперёд(+)/назад(−) */
    rearZ: number;
    /** 0…1 — правая передняя лапа поднята «дай лапу» */
    paw: number;
}

const POSE_PARAMS: Record<PoseId, PoseParams> = {
    stand: { dy: 0, dz: 0, pitch: 0, rearZ: 0, paw: 0 },
    sit: { dy: -0.665, dz: -0.04, pitch: 0.7, rearZ: 0.12, paw: 0 },
    down: { dy: -0.66, dz: -0.06, pitch: 0.04, rearZ: 0.1, paw: 0 },
    paw: { dy: -0.665, dz: -0.04, pitch: 0.7, rearZ: 0.12, paw: 1 },
};

const ang = (v: V2) => Math.atan2(v[1], v[0]);
const sub = (a: V2, b: V2): V2 => [a[0] - b[0], a[1] - b[1]];
const len = (v: V2) => Math.hypot(v[0], v[1]);
const rot = (v: V2, a: number): V2 => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
const yz = (o: Object3D): V2 => [o.position.z, o.position.y];

// Угол поворота узла вокруг X, который поворачивает вектор в проекции [z, y] на delta
const setBend = (node: Object3D, delta: number) => {
    node.rotation.x = -delta;
};

export function PoseRig({ scene, pose, idle }: { scene: Object3D; pose: PoseId; idle: boolean }) {
    const rig = useMemo(() => {
        const get = (name: string) => {
            const node = scene.getObjectByName(name);
            if (!node) throw new Error(`robodog: нет узла ${name}`);
            return node;
        };
        const body = get("body");
        const hip = get("hip_rear");
        const kneeL = get("knee_rear_l");
        const kneeR = get("knee_rear_r");
        const shoulderL = get("shoulder_front_l");
        const shoulderR = get("shoulder_front_r");
        const kneeFR = get("knee_front_r");
        // Позиции в покое, в системе корпуса
        const H = yz(hip);
        const KL: V2 = [H[0] + kneeL.position.z, H[1] + kneeL.position.y];
        const KR: V2 = [H[0] + kneeR.position.z, H[1] + kneeR.position.y];
        const footOf = (knee: Object3D, base: V2): V2 => {
            const foot = knee.children.find((c) => c.name.startsWith("foot_"))!;
            return [base[0] + foot.position.z, base[1] + foot.position.y];
        };
        const FL = footOf(kneeL, KL);
        const FR = footOf(kneeR, KR);
        const SL = yz(shoulderL);
        const SR = yz(shoulderR);
        const FFL = footOf(shoulderL, SL);
        const KFR: V2 = [SR[0] + kneeFR.position.z, SR[1] + kneeFR.position.y];
        const FFR = footOf(kneeFR, KFR);
        return { body, hip, kneeL, kneeR, shoulderL, shoulderR, kneeFR, H, KL, KR, FL, FR, SL, SR, FFL, KFR, FFR, ground: FL[1] };
    }, [scene]);

    const state = useRef<PoseParams>({ ...POSE_PARAMS.stand });

    useEffect(
        () => () => {
            for (const node of [rig.body, rig.hip, rig.kneeL, rig.kneeR, rig.shoulderL, rig.shoulderR, rig.kneeFR]) node.rotation.x = 0;
            rig.body.position.set(0, 0, 0);
        },
        [rig]
    );

    useFrame(({ clock }, delta) => {
        const dt = Math.min(delta, 0.05);
        const s = state.current;
        const goal = POSE_PARAMS[pose];
        // корпус движется чуть медленнее лапы — так переход выглядит весомым
        s.dy = MathUtils.damp(s.dy, goal.dy, 3.2, dt);
        s.dz = MathUtils.damp(s.dz, goal.dz, 3.2, dt);
        s.pitch = MathUtils.damp(s.pitch, goal.pitch, 3.2, dt);
        s.rearZ = MathUtils.damp(s.rearZ, goal.rearZ, 3.2, dt);
        s.paw = MathUtils.damp(s.paw, goal.paw, 4.5, dt);

        const t = clock.elapsedTime;
        const breathe = idle ? Math.sin(t * 1.6) * 0.006 : 0;

        // Корпус: наклон вокруг заднего таза + сдвиг
        const { H } = rig;
        const p = s.pitch;
        const turnedHip = rot(H, p);
        const bodyPos: V2 = [H[0] + s.dz - turnedHip[0], H[1] + s.dy + breathe - turnedHip[1]];
        rig.body.rotation.x = -p;
        rig.body.position.set(0, bodyPos[1], bodyPos[0]);
        const toLocal = (w: V2) => rot(sub(w, bodyPos), -p);
        const toWorld = (l: V2): V2 => {
            const r = rot(l, p);
            return [r[0] + bodyPos[0], r[1] + bodyPos[1]];
        };

        // Задние лапы: двухзвенная обратная кинематика (бедро общее для обеих сторон)
        const targetL = toLocal([rig.FL[0] + s.rearZ, rig.ground]);
        const L1 = len(sub(rig.KL, H));
        const L2 = len(sub(rig.FL, rig.KL));
        const D = sub(targetL, H);
        const d = MathUtils.clamp(len(D), Math.abs(L1 - L2) + 1e-3, L1 + L2 - 1e-3);
        const A = Math.acos(MathUtils.clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
        const restThigh = sub(rig.KL, H);
        const restReach = sub(rig.FL, H);
        const kneeSide = Math.sign(restReach[0] * restThigh[1] - restReach[1] * restThigh[0]) || 1;
        const thighAngle = ang(D) + kneeSide * A;
        const hipBend = thighAngle - ang(restThigh);
        setBend(rig.hip, hipBend);
        for (const [knee, K, F, foot] of [
            [rig.kneeL, rig.KL, rig.FL, targetL],
            [rig.kneeR, rig.KR, rig.FR, toLocal([rig.FR[0] + s.rearZ, rig.ground])],
        ] as const) {
            const kneeNow: V2 = [H[0] + rot(sub(K, H), hipBend)[0], H[1] + rot(sub(K, H), hipBend)[1]];
            const shinBend = ang(sub(foot, kneeNow)) - ang(sub(F, K));
            setBend(knee, shinBend - hipBend);
        }

        // Передние лапы: прямые, стопа ставится на пол (решение «вперёд»)
        const plant = (S: V2, F: V2) => {
            const R = len(sub(F, S));
            const hw = toWorld(S)[1] - rig.ground;
            const psi = hw >= R ? -Math.PI / 2 : Math.asin(-hw / R);
            return psi - p - ang(sub(F, S));
        };
        setBend(rig.shoulderL, plant(rig.SL, rig.FFL));

        // Правая передняя: стоит или протягивает лапу (с лёгким покачиванием)
        const planted = plant(rig.SR, rig.FFR);
        const wave = Math.sin(t * 3.4) * 0.06 * s.paw;
        setBend(rig.shoulderR, MathUtils.lerp(planted, 1.02 + wave, s.paw));
        setBend(rig.kneeFR, MathUtils.lerp(0, -1.5 + wave * 0.8, s.paw));
    });

    return null;
}
