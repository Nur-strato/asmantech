"use client";

/* Интерактивный 3D-робот-светильник (Three.js) — перенесён без изменений со старой страницы 3D-дизайна */

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { useTr } from "@/i18n/tr";

// =========================================================================
// ИНТЕРАКТИВНЫЙ 3D РОБОТ-СВЕТИЛЬНИК (МИНУС 5%, ИТОГО 0.9025)
// =========================================================================
export function RobotLampCanvas() {
    const tr = useTr();
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const currentMount = mountRef.current;
        if (!currentMount) return;

        const scene = new THREE.Scene();
        const width = currentMount.clientWidth || 450;
        const height = currentMount.clientHeight || 550;

        const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
        camera.position.set(0, 0.35, 6.2);

        const renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
            powerPreference: "high-performance",
        });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.25;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        currentMount.appendChild(renderer.domElement);

        // Функция создания скругленных геометрий
        const createRoundedBoxGeometry = (w: number, h: number, d: number, r: number, s: number) => {
            const shape = new THREE.Shape();
            const x = -w / 2;
            const y = -h / 2;
            shape.moveTo(x + r, y);
            shape.lineTo(x + w - r, y);
            shape.quadraticCurveTo(x + w, y, x + w, y + r);
            shape.lineTo(x + w, y + h - r);
            shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
            shape.lineTo(x + r, y + h);
            shape.quadraticCurveTo(x, y + h, x, y + h - r);
            shape.lineTo(x, y + r);
            shape.quadraticCurveTo(x, y, x + r, y);

            const extrudeSettings = {
                depth: Math.max(0.01, d - 2 * r),
                bevelEnabled: true,
                bevelSegments: s,
                steps: 1,
                bevelSize: r,
                bevelThickness: r,
            };

            const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
            geo.center();
            return geo;
        };

        // --- МАТЕРИАЛЫ: SPACE GRAY & MATTE TITANIUM ---
        const bodyMaterial = new THREE.MeshPhysicalMaterial({
            color: 0x1c2026,
            metalness: 0.82,
            roughness: 0.32,
            clearcoat: 0.6,
            clearcoatRoughness: 0.15,
            reflectivity: 0.8,
        });

        const titaniumMaterial = new THREE.MeshStandardMaterial({
            color: 0x3b4352,
            metalness: 0.9,
            roughness: 0.22,
        });

        const facePlateMaterial = new THREE.MeshStandardMaterial({
            color: 0xe2e6eb,
            metalness: 0.18,
            roughness: 0.32,
        });

        const eyeMaterial = new THREE.MeshStandardMaterial({
            color: 0xf8fafc,
            emissive: 0xe2e8f0,
            emissiveIntensity: 0.85,
            roughness: 0.05,
            metalness: 0.1,
        });

        const accentIndicatorMat = new THREE.MeshStandardMaterial({
            color: 0xe2e8f0,
            emissive: 0xffffff,
            emissiveIntensity: 0.6,
            roughness: 0.2,
        });

        // Корневая группа светильника (уменьшена ещё на 5%: 0.95 * 0.95 = ~0.9)
        const lamp = new THREE.Group();
        lamp.scale.set(0.9, 0.9, 0.9);
        lamp.position.set(0, -0.4, 0);
        scene.add(lamp);

        // =========================================================
        // 1. ПОДСТАВКА СВЕТИЛЬНИКА
        // =========================================================
        const basePlateGeo = new THREE.CylinderGeometry(1.05, 1.15, 0.14, 48);
        const basePlate = new THREE.Mesh(basePlateGeo, titaniumMaterial);
        basePlate.position.y = -0.58;
        basePlate.receiveShadow = true;
        lamp.add(basePlate);

        const ringGeo = new THREE.TorusGeometry(1.08, 0.022, 16, 64);
        const ringMesh = new THREE.Mesh(ringGeo, titaniumMaterial);
        ringMesh.rotation.x = Math.PI / 2;
        ringMesh.position.y = -0.56;
        lamp.add(ringMesh);

        const baseConeGeo = new THREE.CylinderGeometry(0.32, 0.55, 0.18, 36);
        const baseCone = new THREE.Mesh(baseConeGeo, titaniumMaterial);
        baseCone.position.y = -0.44;
        lamp.add(baseCone);

        // =========================================================
        // 2. КОРПУС СВЕТИЛЬНИКА
        // =========================================================
        const bodyGeo = createRoundedBoxGeometry(1.28, 1.15, 1.15, 0.14, 5);
        const bodyMesh = new THREE.Mesh(bodyGeo, bodyMaterial);
        bodyMesh.position.y = 0.22;
        bodyMesh.castShadow = true;
        lamp.add(bodyMesh);

        const bodyLightGeo = createRoundedBoxGeometry(0.68, 0.12, 0.04, 0.04, 3);
        const bodyLight = new THREE.Mesh(bodyLightGeo, accentIndicatorMat);
        bodyLight.position.set(0, 0.26, 0.6);
        lamp.add(bodyLight);

        // =========================================================
        // 3. МЕХАНИЧЕСКИЙ ШАРНИР ШЕИ
        // =========================================================
        const neckGroup = new THREE.Group();
        neckGroup.position.set(0, 0.82, 0);
        lamp.add(neckGroup);

        const collarGeo = new THREE.CylinderGeometry(0.26, 0.32, 0.12, 28);
        const collar = new THREE.Mesh(collarGeo, titaniumMaterial);
        neckGroup.add(collar);

        const neckBallGeo = new THREE.SphereGeometry(0.22, 24, 20);
        const neckBall = new THREE.Mesh(neckBallGeo, titaniumMaterial);
        neckBall.position.y = 0.16;
        neckGroup.add(neckBall);

        // =========================================================
        // 4. ГОЛОВА СВЕТИЛЬНИКА
        // =========================================================
        const headPivot = new THREE.Group();
        headPivot.position.set(0, 0.32, 0);
        neckGroup.add(headPivot);

        const headGeo = createRoundedBoxGeometry(1.3, 0.94, 0.96, 0.14, 5);
        const headMesh = new THREE.Mesh(headGeo, bodyMaterial);
        headMesh.position.set(0, 0.44, 0);
        headMesh.castShadow = true;
        headPivot.add(headMesh);

        const facePlateGeo = createRoundedBoxGeometry(1.04, 0.7, 0.08, 0.09, 4);
        const facePlate = new THREE.Mesh(facePlateGeo, facePlateMaterial);
        facePlate.position.set(0, 0.44, 0.48);
        headPivot.add(facePlate);

        // Глаза-линзы
        const eyeGeo = new THREE.SphereGeometry(0.125, 32, 24);
        const eyeLeft = new THREE.Mesh(eyeGeo, eyeMaterial);
        eyeLeft.position.set(-0.22, 0.47, 0.52);
        eyeLeft.scale.set(1, 1.15, 0.55);
        headPivot.add(eyeLeft);

        const eyeRight = new THREE.Mesh(eyeGeo, eyeMaterial);
        eyeRight.position.set(0.22, 0.47, 0.52);
        eyeRight.scale.set(1, 1.15, 0.55);
        headPivot.add(eyeRight);

        // Боковые разъемы на висках
        const earRingGeo = new THREE.TorusGeometry(0.15, 0.02, 16, 32);
        const earLeft = new THREE.Mesh(earRingGeo, titaniumMaterial);
        earLeft.position.set(-0.66, 0.44, 0);
        earLeft.rotation.y = Math.PI / 2;
        headPivot.add(earLeft);

        const earRight = new THREE.Mesh(earRingGeo, titaniumMaterial);
        earRight.position.set(0.66, 0.44, 0);
        earRight.rotation.y = Math.PI / 2;
        headPivot.add(earRight);

        // =========================================================
        // 5. НЕЙТРАЛЬНЫЙ СТУДИЙНЫЙ СВЕТ
        // =========================================================
        const ambientLight = new THREE.AmbientLight(0xffffff, 2.2);
        scene.add(ambientLight);

        const frontKey = new THREE.DirectionalLight(0xffffff, 3.8);
        frontKey.position.set(3, 4, 6);
        scene.add(frontKey);

        const fillCool = new THREE.DirectionalLight(0xcfd8dc, 2.2);
        fillCool.position.set(-4, 2.5, 4);
        scene.add(fillCool);

        const topRim = new THREE.DirectionalLight(0xffffff, 3.2);
        topRim.position.set(0, 6, 1.5);
        scene.add(topRim);

        const backRim = new THREE.DirectionalLight(0x94a3b8, 2.0);
        backRim.position.set(0, 2, -4);
        scene.add(backRim);

        // =========================================================
        // 6. СЛЕЖЕНИЕ ЗА КУРСОРОМ И АНИМАЦИЯ
        // =========================================================
        const targetHead = { x: -0.12, y: 0.22, z: 0.08 };

        const handleMouseMove = (e: MouseEvent) => {
            const rect = currentMount.getBoundingClientRect();
            const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

            targetHead.y = THREE.MathUtils.clamp(nx * 0.65, -0.6, 0.6);
            targetHead.x = THREE.MathUtils.clamp(-ny * 0.45 - 0.1, -0.35, 0.3);
            targetHead.z = THREE.MathUtils.clamp(-nx * 0.18 + 0.06, -0.12, 0.18);
        };

        window.addEventListener("mousemove", handleMouseMove);

        let animationFrameId: number;
        const clock = new THREE.Clock();

        const animate = () => {
            animationFrameId = requestAnimationFrame(animate);
            const time = clock.getElapsedTime();

            headPivot.rotation.y += (targetHead.y - headPivot.rotation.y) * 0.08;
            headPivot.rotation.x += (targetHead.x - headPivot.rotation.x) * 0.08;
            headPivot.rotation.z += (targetHead.z - headPivot.rotation.z) * 0.08;

            lamp.position.y = -0.4 + Math.sin(time * 1.6) * 0.018;

            const blink = time % 4.8;
            if (blink > 4.65) {
                eyeLeft.scale.y = 0.06;
                eyeRight.scale.y = 0.06;
            } else {
                eyeLeft.scale.y = 1.15;
                eyeRight.scale.y = 1.15;
            }

            renderer.render(scene, camera);
        };
        animate();

        const handleResize = () => {
            if (!currentMount) return;
            const w = currentMount.clientWidth;
            const h = currentMount.clientHeight;
            if (w === 0 || h === 0) return;
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h, false);
        };

        const ro = new ResizeObserver(() => handleResize());
        ro.observe(currentMount);
        handleResize();

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            ro.disconnect();
            cancelAnimationFrame(animationFrameId);
            if (currentMount.contains(renderer.domElement)) {
                currentMount.removeChild(renderer.domElement);
            }
            renderer.dispose();
            basePlateGeo.dispose();
            ringGeo.dispose();
            baseConeGeo.dispose();
            bodyGeo.dispose();
            bodyLightGeo.dispose();
            collarGeo.dispose();
            neckBallGeo.dispose();
            headGeo.dispose();
            facePlateGeo.dispose();
            eyeGeo.dispose();
            earRingGeo.dispose();
        };
    }, []);

    return (
        <div
            ref={mountRef}
            className="w-full h-full flex items-center justify-center relative  cursor-grab active:cursor-grabbing overflow-visible"
        />
    );
}
