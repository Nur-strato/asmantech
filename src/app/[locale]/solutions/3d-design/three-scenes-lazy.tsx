"use client";

/* 3D-сцены грузятся только в браузере и только когда нужны — Three.js не тормозит первую загрузку страницы */

import dynamic from "next/dynamic";

function SceneLoading() {
    return (
        <div className="absolute inset-0 grid place-items-center">
            <span className="h-8 w-8 animate-spin rounded-full border-2 border-white/15 border-t-white/70 motion-reduce:animate-none" />
        </div>
    );
}

export const SiteScene = dynamic(() => import("./three-scenes").then((m) => m.SiteScene), { ssr: false, loading: SceneLoading });
export const ProductScene = dynamic(() => import("./three-scenes").then((m) => m.ProductScene), { ssr: false, loading: SceneLoading });
export const ArchScene = dynamic(() => import("./three-scenes").then((m) => m.ArchScene), { ssr: false, loading: SceneLoading });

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
