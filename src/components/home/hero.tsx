import { useTranslations } from "next-intl";
import { ArrowUpRight, Box, Globe, Search, Smartphone, type LucideIcon } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { GhostButton, PrimaryButton } from "./ui";

// Четыре главные услуги вокруг заголовка. id — адрес /solutions/<id> и ключ в ServiceTitles.
type Corner = "tl" | "tr" | "bl" | "br";
const NODES: { id: string; icon: LucideIcon; corner: Corner }[] = [
    { id: "web-dev", icon: Globe, corner: "tl" },
    { id: "mobile-apps", icon: Smartphone, corner: "tr" },
    { id: "3d-design", icon: Box, corner: "bl" },
    { id: "seo-opt", icon: Search, corner: "br" },
];

// Точка узла = изгиб дорожки (в % от секции, совпадает с координатами TRACKS / 10)
const NODE_POS: Record<Corner, { left: string; top: string }> = {
    tl: { left: "15%", top: "25%" },
    tr: { left: "85%", top: "25%" },
    bl: { left: "15%", top: "74%" },
    br: { left: "85%", top: "74%" },
};

/* Линии-«дорожки» в координатах 1000×1000, растянутые на всю секцию.
   Каждая: от края экрана горизонтально к узлу, затем по диагонали к заголовку. */
const TRACKS: { d: string; ghost: string }[] = [
    { d: "M0 250 H150 L250 360", ghost: "M0 200 H115 L195 288 M30 420 H120 L205 335" }, // tl
    { d: "M1000 250 H850 L750 360", ghost: "M1000 200 H885 L805 288 M970 420 H880 L795 335" }, // tr
    { d: "M0 740 H150 L250 630", ghost: "M0 790 H115 L195 702 M30 570 H120 L205 655" }, // bl
    { d: "M1000 740 H850 L750 630", ghost: "M1000 790 H885 L805 702 M970 570 H880 L795 655" }, // br
];

function Node({ id, icon: Icon, corner, label }: { id: string; icon: LucideIcon; corner: Corner; label: string }) {
    const top = corner === "tl" || corner === "tr";
    const right = corner === "tr" || corner === "br";

    return (
        <Link href={`/solutions/${id}`} style={NODE_POS[corner]} className="group absolute z-10 size-0 focus-visible:outline-none">
            {/* Плитка с иконкой — над точкой (верхние узлы) или под ней (нижние) */}
            <span
                className={`absolute left-0 grid size-11 -translate-x-1/2 place-items-center rounded-full border border-home-line/10 bg-home-sheet/80 text-home-fg/80 shadow-[inset_0_1px_0_rgb(var(--h-line)/0.08)] backdrop-blur-md transition-[background-color,border-color,color] duration-300 group-hover:border-home-line/25 group-hover:text-home-fg group-focus-visible:ring-2 group-focus-visible:ring-home-fg ${
                    top ? "bottom-7" : "top-7"
                }`}
            >
                <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
            </span>

            {/* Светящаяся точка на изгибе линии */}
            <span aria-hidden="true" className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2">
                <span className="absolute left-1/2 top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-home-fg/20 blur-[4px] transition-transform duration-300 group-hover:scale-150" />
                <span className="relative block size-1.5 rounded-full bg-home-fg shadow-[0_0_10px_2px_rgb(var(--h-glow)/0.8)]" />
            </span>

            {/* Подпись — у линии, со стороны края экрана */}
            <span
                className={`absolute flex items-center gap-1.5 whitespace-nowrap text-[15px] font-semibold tracking-[-0.01em] text-home-muted transition-colors duration-300 group-hover:text-home-fg ${
                    top ? "top-3" : "bottom-3"
                } ${right ? "left-3" : "right-3 flex-row-reverse"}`}
            >
                {label}
                <ArrowUpRight
                    size={14}
                    strokeWidth={2.2}
                    aria-hidden="true"
                    className="opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
            </span>
        </Link>
    );
}

export function Hero() {
    const t = useTranslations("Landing.hero");
    const tTitle = useTranslations("ServiceTitles");

    return (
        <section
            aria-label={t("aria")}
            className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-home-bg text-home-fg"
        >
            {/* ── Свет: мягкие пятна, как от софтбокса ── */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute -bottom-[30%] left-[-15%] h-[85%] w-[70%] rotate-[-18deg] rounded-[50%] bg-[radial-gradient(closest-side,rgb(var(--h-glow)/0.42),transparent)] blur-2xl motion-safe:animate-[hero-drift_18s_ease-in-out_infinite_alternate]" />
                <div className="absolute -right-[20%] top-[10%] h-[90%] w-[55%] rotate-[24deg] rounded-[50%] bg-[radial-gradient(closest-side,rgb(var(--h-glow)/0.32),transparent)] blur-2xl motion-safe:animate-[hero-drift_22s_ease-in-out_infinite_alternate-reverse]" />
                {/* Затемнение к краям, чтобы центр «светился» */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgb(var(--h-bg)/0.6)_100%)]" />
            </div>

            {/* ── Дорожки к узлам (только на больших экранах) ── */}
            <svg
                aria-hidden="true"
                viewBox="0 0 1000 1000"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 -z-10 hidden h-full w-full lg:block"
            >
                {TRACKS.map((track, i) => (
                    <g key={i} fill="none" vectorEffect="non-scaling-stroke">
                        <path d={track.ghost} style={{ stroke: "rgb(var(--h-line) / 0.08)" }} strokeWidth="1" vectorEffect="non-scaling-stroke" />
                        <path d={track.d} style={{ stroke: "rgb(var(--h-line) / 0.24)" }} strokeWidth="1" vectorEffect="non-scaling-stroke" />
                        {/* Бегущий блик по дорожке */}
                        <path
                            d={track.d}
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            vectorEffect="non-scaling-stroke"
                            pathLength={100}
                            strokeDasharray="8 92"
                            className="motion-safe:animate-[hero-pulse_5s_linear_infinite] motion-reduce:hidden"
                            style={{ stroke: "rgb(var(--h-fg))", animationDelay: `${i * 1.25}s`, filter: "drop-shadow(0 0 4px rgb(var(--h-glow) / 0.9))" }}
                        />
                    </g>
                ))}
            </svg>

            {/* ── Узлы-направления ── */}
            <div className="absolute inset-0 hidden lg:block">
                {NODES.map((node) => (
                    <Node key={node.id} {...node} label={tTitle(node.id)} />
                ))}
            </div>

            {/* ── Центр ── */}
            <div className="relative mx-auto flex w-full max-w-[1120px] flex-1 flex-col items-center justify-center px-5 pb-28 pt-36 text-center sm:px-8 lg:pt-32">
                <Link
                    href="/offers"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-home-accent/10 py-1.5 pl-1.5 pr-3.5 text-[13px] font-semibold text-home-accent ring-1 ring-home-accent/25 transition-colors hover:bg-home-accent/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-home-fg"
                >
                    <span className="rounded-full bg-home-accent px-2 py-0.5 text-[12px] font-bold tabular-nums text-home-sheet">−50%</span>
                    {t("promo")}
                    <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" className="transition-transform group-hover:rotate-45" />
                </Link>

                <h1 className="mt-8 text-balance text-[44px] font-semibold leading-[0.95] tracking-[-0.055em] text-home-fg sm:text-[64px] lg:text-[84px] xl:text-[96px]">
                    {t("title1")} <br className="hidden sm:block" />
                    {t("title2")}
                </h1>

                <p className="mt-6 max-w-[560px] text-pretty text-[17px] leading-relaxed text-home-muted sm:text-[19px]">{t("lead")}</p>

                <div className="mt-10 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
                    <PrimaryButton href="/contacts">{t("cta")}</PrimaryButton>
                    <GhostButton href="#work">{t("ctaWork")}</GhostButton>
                </div>

                {/* На телефоне и планшете узлов нет — направления показываем плитками */}
                <ul className="mt-12 grid w-full max-w-[520px] grid-cols-2 gap-2.5 lg:hidden">
                    {NODES.map(({ id, icon: Icon }) => (
                        <li key={id}>
                            <Link
                                href={`/solutions/${id}`}
                                className="flex h-full items-center gap-3 rounded-[20px] bg-home-raised/80 p-3 text-left text-[14px] font-semibold tracking-[-0.01em] text-home-fg ring-1 ring-home-line/[0.08] backdrop-blur-md transition-colors hover:ring-home-line/20"
                            >
                                <span className="grid size-9 shrink-0 place-items-center rounded-full ring-1 ring-home-line/15">
                                    <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
                                </span>
                                <span className="leading-tight">{tTitle(id)}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            {/* ── Прокрутка вниз ── */}
            <a
                href="#services"
                aria-label={t("scroll")}
                className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 rounded-full border border-home-line/10 bg-home-sheet/60 px-2.5 py-3 text-home-muted backdrop-blur-md transition-colors hover:text-home-fg sm:flex"
            >
                <span className="relative h-[22px] w-[14px] rounded-full border border-current">
                    <span className="absolute left-1/2 top-1 h-1.5 w-[2px] -translate-x-1/2 rounded-full bg-current motion-safe:animate-[hero-wheel_1.8s_ease-in-out_infinite]" />
                </span>
                <span aria-hidden="true" className="text-[12px] leading-none">↓</span>
            </a>
        </section>
    );
}
