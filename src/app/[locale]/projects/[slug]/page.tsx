import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS, findProject } from "@/data/projects";
import { ProjectView } from "./project-view";
import { ProjectFullscreen } from "./project-fullscreen";

/* /projects/<slug>: проект с демо — сразу живой сайт на всё окно;
   без демо — страница с обложкой и описанием. Проекты — src/data/projects.ts */

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
    return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const p = findProject(slug);
    if (!p) return {};
    return { title: p.title, description: p.summary };
}

export default async function Page({ params }: Props) {
    const { slug } = await params;
    const p = findProject(slug);
    if (!p) notFound();
    return p.demo ? <ProjectFullscreen slug={slug} /> : <ProjectView slug={slug} />;
}
