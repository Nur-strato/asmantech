import { useTranslations } from "next-intl";
import { Reveal } from "./reveal";
import { CONTAINER, GhostButton, PanelHead, SHEET } from "./ui";

const ITEMS = ["price", "deadline", "warranty", "rights"] as const;

// Крупная цифра + одна строка — как счётчик «дней до конца акции» на странице «Акции»
export function Guarantees() {
    const t = useTranslations("Landing.guarantees");

    return (
        <section id="guarantees" className={`${CONTAINER} scroll-mt-28`}>
            <div className={`${SHEET} space-y-10 sm:space-y-12`}>
                <Reveal>
                    <PanelHead
                        title={
                            <>
                                {t("title1")} <span className="text-home-subtle">{t("title2")}</span>
                            </>
                        }
                        aside={<GhostButton href="/guarantee">{t("all")}</GhostButton>}
                    />
                </Reveal>

                <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                    {ITEMS.map((key, i) => (
                        <li key={key}>
                            <Reveal delay={i * 70} className="h-full">
                                <div className="flex h-full flex-col gap-4 rounded-[22px] bg-home-sheet p-5 ring-[1.5px] ring-home-fg sm:p-6">
                                    <span className="text-[40px] font-semibold leading-[0.85] tracking-[-0.05em] tabular-nums text-home-fg sm:text-[52px]">
                                        {t(`items.${key}.figure`)}
                                    </span>
                                    <span className="text-[15px] font-semibold leading-snug tracking-[-0.01em] text-home-fg sm:text-[16px]">
                                        {t(`items.${key}.title`)}
                                    </span>
                                </div>
                            </Reveal>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
