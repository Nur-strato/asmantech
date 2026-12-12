"use client";

/* 3D-сцены грузятся только в браузере и только когда нужны — Three.js не тормозит первую загрузку страницы */

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

function SceneLoading() {
    return (
        <div className="absolute inset-0 grid place-items-center">
            <span className="h-8 w-8 animate-spin rounded-full border-2 border-white/15 border-t-white/70 motion-reduce:animate-none" />
        </div>
    );
}

const SiteSceneImpl = dynamic(() => import("./three-scenes").then((m) => m.SiteScene), { ssr: false, loading: SceneLoading });
const ProductSceneImpl = dynamic(() => import("./three-scenes").then((m) => m.ProductScene), { ssr: false, loading: SceneLoading });
const ArchSceneImpl = dynamic(() => import("./three-scenes").then((m) => m.ArchScene), { ssr: false, loading: SceneLoading });

/**
 * Сцена запускается, только когда блок увидели (active) и браузер освободился после загрузки.
 * Так WebGL и Three.js не блокируют первый экран: раньше три сцены стартовали разом при гидрации (TBT ~5 с на телефоне).
 */
export function useDeferredMount(active: boolean) {
    const [ready, setReady] = useState(false);
    useEffect(() => {
        if (!active || ready) return;
        let cancelled = false;
        const go = () => !cancelled && setReady(true);
        const idle = () => {
            if ("requestIdleCallback" in window) window.requestIdleCallback(go, { timeout: 1500 });
            else setTimeout(go, 300);
        };
        if (document.readyState === "complete") idle();
        else window.addEventListener("load", idle, { once: true });
        return () => {
            cancelled = true;
            window.removeEventListener("load", idle);
        };
    }, [active, ready]);
    return ready;
}

export function SiteScene({ active }: { active: boolean }) {
    return useDeferredMount(active) ? <SiteSceneImpl active={active} /> : <SceneLoading />;
}
export function ProductScene({ active }: { active: boolean }) {
    return useDeferredMount(active) ? <ProductSceneImpl active={active} /> : <SceneLoading />;
}
export function ArchScene({ active }: { active: boolean }) {
    return useDeferredMount(active) ? <ArchSceneImpl active={active} /> : <SceneLoading />;
}

/* Первый экран страниц услуг: та же живая сцена, только крупнее */
export function ProductHeroScene({ active }: { active: boolean }) {
    return (
        <div className="relative h-[360px] w-full overflow-hidden rounded-2xl ring-1 ring-white/10 sm:h-[420px]">
            <ProductScene active={active} />
        </div>
    );
}

export function ArchHeroScene({ active }: { active: boolean }) {
    return (
        <div className="relative h-[360px] w-full sm:h-[420px] lg:h-[340px] xl:h-[420px]">
            <ArchScene active={active} />
        </div>
    );
}
