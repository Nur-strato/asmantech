"use client";

/* Проект с демо: сразу открывается на всё окно — чистый живой сайт */

import React from "react";
import { useRouter } from "@/i18n/navigation";
import { PROJECTS_BASE, findProject } from "@/data/projects";
import { FullscreenDemo, demoNav } from "@/components/ui/fullscreen-demo";

export function ProjectFullscreen({ slug }: { slug: string }) {
    const router = useRouter();
    const p = findProject(slug);
    if (!p?.demo) return null;

    // Пришли со списка проектов — возвращаемся туда же (с тем же местом прокрутки), иначе — на список
    const close = () => {
        if (demoNav.fromList) {
            demoNav.fromList = false;
            router.back();
        } else {
            router.push(PROJECTS_BASE);
        }
    };

    return <FullscreenDemo src={p.demo} title={p.title} onClose={close} />;
}
