import { useTranslations } from "next-intl";
import { Bot, Box, Globe, Search, ShieldCheck, Smartphone, type LucideIcon } from "lucide-react";
import { GlowLink } from "./glow-link";
import { Reveal } from "./reveal";
import { ServicePrice } from "./service-price";
import { CARD, CONTAINER, CornerCircle, DARK_CARD, DarkCardBackdrop, FOCUS, GhostButton, PanelHead, SHEET } from "./ui";

// id совпадает с адресом /solutions/<id> и ключом в ServiceTitles.
// Первая карточка — выделенная тёмная, как выбранная вкладка на странице «Акции».
// from — минимальная цена услуги без скидки (как на её странице), сом.
const SERVICES: { id: string; icon: LucideIcon; from: string }[] = [
    { id: "web-dev", icon: Globe, from: "15 000" },
    { id: "mobile-apps", icon: Smartphone, from: "139 000" },
    { id: "3d-design", icon: Box, from: "4 900" },
    { id: "ai-chatbots", icon: Bot, from: "19 000" },
    { id: "security-audit", icon: ShieldCheck, from: "9 900" },
    { id: "seo-opt", icon: Search, from: "7 900" },
];

export function Services() {
    const t = useTranslations("Landing.services");
    const tTitle = useTranslations("ServiceTitles");

    return (
        <section id="services" className={`${CONTAINER} scroll-mt-28`}>
            <div className={`${SHEET} space-y-10 sm:space-y-12`}>
                <Reveal>
                    <PanelHead title={t("title")} aside={<GhostButton href="/solutions">{t("all")}</GhostButton>} />
                </Reveal>

                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
                    {SERVICES.map(({ id, icon: Icon, from }, i) => {
                        const featured = i === 0;
                        return (
                            <li key={id}>
                                <Reveal delay={(i % 3) * 70} className="h-full">
                                    <GlowLink
                                        href={`/solutions/${id}`}
                                        dark={featured}
                                        className={`flex h-full flex-col p-6 sm:p-7 ${featured ? DARK_CARD : `${CARD} text-home-fg`} ${FOCUS}`}
                                    >
                                        {featured && <DarkCardBackdrop />}
                                        <span className="relative flex items-start justify-between gap-4">
                                            <Icon
                                                size={26}
                                                strokeWidth={1.6}
                                                aria-hidden="true"
                                                className={featured ? "text-white" : "text-home-fg"}
                                            />
                                            <CornerCircle dark={featured} />
                                        </span>
                                        <span
                                            className={`relative mt-10 block text-[24px] font-semibold leading-[1.05] tracking-[-0.04em] transition-colors duration-500 sm:text-[26px] ${
                                                featured ? "text-white" : ""
                                            }`}
                                        >
                                            {tTitle(id)}
                                        </span>
                                        <span className={`relative mt-2 block text-[15px] leading-snug ${featured ? "text-neutral-400" : "text-home-muted"}`}>
                                            {t(`items.${id}.text`)}
                                        </span>
                                        <ServicePrice from={from} dark={featured} />
                                    </GlowLink>
                                </Reveal>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
