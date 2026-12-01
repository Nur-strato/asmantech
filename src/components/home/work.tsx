import Image from "next/image";
import { useMessages, useTranslations } from "next-intl";
import { PROJECTS } from "@/data/projects";
import { translate } from "@/i18n/tr";
import { unpackTrDict } from "@/lib/seo";
import { GlowLink } from "./glow-link";
import { Reveal } from "./reveal";
import { CARD, CONTAINER, CornerCircle, EASE, FOCUS, GhostButton, PanelHead, SHEET } from "./ui";

// Четыре проекта с главной (featured) с собственной обложкой (обложки цветные).
const WORK = PROJECTS.filter((p) => p.featured && p.cover.startsWith("/")).slice(0, 4);

export function Work() {
    const t = useTranslations("Landing.work");
    const dict = unpackTrDict(useMessages().Tr);
    const tr = (value: string) => translate(dict, value) as string;

    return (
        <section id="work" className={`${CONTAINER} scroll-mt-28`}>
            <div className={`${SHEET} space-y-10 sm:space-y-12`}>
                <Reveal>
                    <PanelHead title={t("title")} aside={<GhostButton href="/projects">{t("all")}</GhostButton>} />
                </Reveal>

                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                    {WORK.map((project, i) => (
                        <li key={project.slug}>
                            <Reveal delay={i % 2 === 1 ? 80 : 0}>
                                <GlowLink href={`/projects/${project.slug}`} className={`p-2 ${CARD} ${FOCUS}`}>
                                    <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] bg-home-line/[0.04]">
                                        <Image
                                            src={project.cover}
                                            alt={`${project.title} — ${tr(project.type)}`}
                                            fill
                                            sizes="(min-width: 640px) 50vw, 100vw"
                                            className={`object-cover transition-transform duration-700 ${EASE} group-hover:scale-[1.04] motion-reduce:transition-none`}
                                        />
                                    </div>
                                    <div className="relative flex items-center justify-between gap-4 px-4 py-4 sm:px-5">
                                        <div className="min-w-0">
                                            <h3 className="truncate text-[20px] font-semibold tracking-[-0.03em] text-home-fg sm:text-[22px]">
                                                {project.title}
                                            </h3>
                                            <p className="truncate text-[15px] text-home-muted">{tr(project.type)}</p>
                                        </div>
                                        <CornerCircle />
                                    </div>
                                </GlowLink>
                            </Reveal>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
