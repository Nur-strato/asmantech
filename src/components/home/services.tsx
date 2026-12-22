import { useTranslations } from "next-intl";
import { Bot, Box, Globe, Search, ShieldCheck, Smartphone, type LucideIcon } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { GlowLink } from "./glow-link";
import { Reveal } from "./reveal";
import { ServicePrice } from "./service-price";
import { CARD, CONTAINER, CornerCircle, DARK_CARD, DarkCardBackdrop, FOCUS, GhostButton, PanelHead, SHEET } from "./ui";

// id совпадает с адресом /solutions/<id> и ключом в ServiceTitles.
// from — минимальная цена услуги без скидки (как на её странице), сом.
// links — подуслуги под карточкой: [ключ в Landing.services.links, адрес].
type Service = { id: string; icon: LucideIcon; from: string; links?: [key: string, href: string][] };

// Четыре главные услуги — крупно, с прямыми ссылками на подуслуги. Первая карточка — выделенная тёмная.
const MAIN: Service[] = [
    {
        id: "web-dev",
        icon: Globe,
        from: "15 000",
        links: [
            ["admin", "/solutions/additional/admin-panel"],
            ["hosting", "/solutions/additional/hosting-server"],
            ["support", "/solutions/additional/technical-maintenance"],
        ],
    },
    {
        id: "mobile-apps",
        icon: Smartphone,
        from: "139 000",
        links: [
            ["ios", "/solutions/mobile-apps/ios"],
            ["android", "/solutions/mobile-apps/android"],
            ["cross", "/solutions/mobile-apps/cross"],
        ],
    },
    {
        id: "3d-design",
        icon: Box,
        from: "4 900",
        links: [
            ["sites3d", "/solutions/3d-design/3d-websites"],
            ["product", "/solutions/3d-design/product-visualization"],
            ["arch", "/solutions/3d-design/architectural-visualization"],
        ],
    },
    {
        id: "seo-opt",
        icon: Search,
        from: "7 900",
        links: [
            ["audit", "/solutions/seo-opt/seo-audit"],
            ["onpage", "/solutions/seo-opt/seo-optimization"],
            ["promo", "/solutions/seo-opt/seo-promotion"],
        ],
    },
];

// Остальные — компактно, под главными
const MORE: Service[] = [
    { id: "ai-chatbots", icon: Bot, from: "19 000" },
    { id: "security-audit", icon: ShieldCheck, from: "9 900" },
];

function MainCard({ service: { id, icon: Icon, from, links = [] }, dark }: { service: Service; dark: boolean }) {
    const t = useTranslations("Landing.services");
    const tTitle = useTranslations("ServiceTitles");

    return (
        <div className={`flex h-full flex-col ${dark ? DARK_CARD : `relative ${CARD} text-home-fg`}`}>
            {dark && <DarkCardBackdrop />}
            <GlowLink href={`/solutions/${id}`} dark={dark} className={`flex flex-1 flex-col rounded-t-[30px] p-6 sm:p-8 ${FOCUS} focus-visible:ring-inset focus-visible:ring-offset-0`}>
                <span className="relative flex items-start justify-between gap-4">
                    <Icon size={30} strokeWidth={1.6} aria-hidden="true" className={dark ? "text-white" : "text-home-fg"} />
                    <CornerCircle dark={dark} />
                </span>
                <h3 className={`relative mt-12 text-[28px] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-[34px] ${dark ? "text-white" : ""}`}>
                    {tTitle(id)}
                </h3>
                <span className={`relative mt-3 block text-[16px] leading-snug ${dark ? "text-neutral-400" : "text-home-muted"}`}>{t(`items.${id}.text`)}</span>
                <ServicePrice from={from} dark={dark} />
            </GlowLink>
            <ul className={`relative flex flex-wrap gap-2 border-t px-6 py-4 sm:px-8 sm:py-5 ${dark ? "border-white/10" : "border-home-line/10"}`}>
                {links.map(([key, href]) => (
                    <li key={key}>
                        <Link
                            href={href}
                            className={`inline-flex h-9 items-center rounded-full px-3.5 text-[14px] font-medium ring-1 transition-colors ${FOCUS} ${
                                dark
                                    ? "text-neutral-300 ring-white/15 hover:bg-white hover:text-neutral-950"
                                    : "text-home-muted ring-home-line/15 hover:bg-home-fg hover:text-home-sheet"
                            }`}
                        >
                            {t(`links.${key}`)}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

function MoreCard({ service: { id, icon: Icon, from } }: { service: Service }) {
    const t = useTranslations("Landing.services");
    const tTitle = useTranslations("ServiceTitles");

    return (
        <GlowLink href={`/solutions/${id}`} className={`flex h-full flex-col p-6 text-home-fg sm:p-8 ${CARD} ${FOCUS}`}>
            <span className="relative flex items-center gap-3.5">
                <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                <h3 className="mr-auto text-[20px] font-semibold leading-tight tracking-[-0.03em] sm:text-[22px]">{tTitle(id)}</h3>
                <CornerCircle />
            </span>
            <span className="relative mt-3 block text-[15px] leading-snug text-home-muted">{t(`items.${id}.text`)}</span>
            <ServicePrice from={from} />
        </GlowLink>
    );
}

export function Services() {
    const t = useTranslations("Landing.services");

    return (
        <section id="services" className={`${CONTAINER} scroll-mt-28`}>
            <div className={`${SHEET} space-y-10 sm:space-y-12`}>
                <Reveal>
                    <PanelHead title={t("title")} aside={<GhostButton href="/solutions">{t("all")}</GhostButton>} />
                </Reveal>

                <ul className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2">
                    {MAIN.map((service, i) => (
                        <li key={service.id}>
                            <Reveal delay={(i % 2) * 70} className="h-full">
                                <MainCard service={service} dark={i === 0} />
                            </Reveal>
                        </li>
                    ))}
                    {MORE.map((service, i) => (
                        <li key={service.id}>
                            <Reveal delay={(i % 2) * 70} className="h-full">
                                <MoreCard service={service} />
                            </Reveal>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
