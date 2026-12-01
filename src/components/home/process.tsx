import { useTranslations } from "next-intl";
import { Reveal } from "./reveal";
import { CONTAINER, PanelHead, SHEET } from "./ui";

const STEPS = ["1", "2", "3", "4"] as const;

// Четыре шага в одну строку под тёмной линией: номер, слово, одна фраза
export function Process() {
    const t = useTranslations("Landing.process");

    return (
        <section id="process" className={`${CONTAINER} scroll-mt-28`}>
            <div className={`${SHEET} space-y-10 sm:space-y-12`}>
                <Reveal>
                    <PanelHead title={t("title")} />
                </Reveal>

                <ol className="grid grid-cols-2 border-t-[1.5px] border-home-fg lg:grid-cols-4">
                    {STEPS.map((step, i) => (
                        <li
                            key={step}
                            className={`border-home-line/10 py-6 pr-4 sm:py-8 ${i % 2 === 1 ? "border-l pl-4 sm:pl-6" : ""} ${
                                i >= 2 ? "border-t lg:border-t-0" : ""
                            } ${i === 2 ? "lg:border-l lg:pl-6" : ""}`}
                        >
                            <Reveal delay={i * 70}>
                                <span className="font-mono text-[11px] tabular-nums text-home-subtle">0{step}</span>
                                <h3 className="mt-3 text-[22px] font-semibold tracking-[-0.03em] text-home-fg sm:text-[26px]">
                                    {t(`steps.${step}.title`)}
                                </h3>
                                <p className="mt-1.5 text-[15px] leading-snug text-home-muted">{t(`steps.${step}.text`)}</p>
                            </Reveal>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
