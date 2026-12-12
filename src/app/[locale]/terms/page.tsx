import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ThemedPage } from "@/components/home/themed-page";
import { CONTAINER, SHEET } from "@/components/home/ui";
import { getRouteMetadata, normalizeLocale } from "@/lib/seo";
import { RouteJsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { TrScope } from "@/i18n/tr-scope";

type Props = { params: Promise<{ locale: string }> };

const COPY = {
    ru: {
        title: "Пользовательское соглашение",
        updated: "Актуально с 2026 года · Asman Tech (г. Бишкек, Кыргызская Республика)",
        intro: "Настоящее соглашение регулирует порядок использования веб-сайта asmantech.com и информационных материалов, размещённых IT-студией Asman Tech.",
        sections: [
            {
                h: "1. Информационный характер материалов",
                p: "Описания услуг, ориентировочные сроки и стартовые цены на сайте носят информационный характер и не являются публичной офертой. Итоговая стоимость, техническое задание и сроки разработки фиксируются в индивидуальном письменном договоре между Asman Tech и заказчиком.",
            },
            {
                h: "2. Интеллектуальная собственность",
                p: "Тексты, дизайн, исходный код, логотипы и интерактивные демонстрации на сайте asmantech.com защищены законодательством об интеллектуальной собственности. Исключительные права на разрабатываемые для клиентов проекты передаются заказчику в объёме, установленном договором.",
            },
            {
                h: "3. Гарантии и ответственность",
                p: "Условия гарантийного обслуживания, поддержки и возврата средств закрепляются в договоре на оказание IT-услуг. Asman Tech обеспечивает конфиденциальность коммерческой информации клиентов (NDA).",
            },
            {
                h: "4. Применимое право и контакты",
                p: "Все споры регулируются законодательством Кыргызской Республики. По юридическим и договорным вопросам обращайтесь на hello@asmantech.com или по телефону +996 755 275 270.",
            },
        ],
    },
    en: {
        title: "Terms of Service",
        updated: "Effective 2026 · Asman Tech (Bishkek, Kyrgyz Republic)",
        intro: "These Terms of Service govern your use of asmantech.com and all informational materials published by Asman Tech.",
        sections: [
            {
                h: "1. Informational Estimates",
                p: "Service descriptions, timelines, and starting prices published on this website are provided for informational purposes. Final scope, milestones, and fixed pricing are established in a signed written contract between Asman Tech and the client.",
            },
            {
                h: "2. Intellectual Property",
                p: "Website copy, design, code, trademarks, and interactive demos on asmantech.com are protected intellectual property. Full source code and IP ownership for custom client deliverables are transferred under the signed project agreement.",
            },
            {
                h: "3. Warranties & Confidentiality",
                p: "Post-launch warranties, SLA maintenance, money-back terms, and Non-Disclosure Agreements (NDA) are explicitly documented in each service contract.",
            },
            {
                h: "4. Governing Law & Contact",
                p: "These terms are governed by the laws of the Kyrgyz Republic. For legal or contractual inquiries, contact hello@asmantech.com or +996 755 275 270.",
            },
        ],
    },
    kg: {
        title: "Колдонуучу келишими",
        updated: "2026-жылдан тартып күчүндө · Asman Tech (Бишкек ш., Кыргыз Республикасы)",
        intro: "Бул келишим asmantech.com веб-сайтын жана Asman Tech IT-студиясы жарыялаган маалыматтык материалдарды колдонуу тартибин жөнгө салат.",
        sections: [
            {
                h: "1. Маалыматтык мүнөз",
                p: "Сайтта көрсөтүлгөн кызматтардын сүрөттөмөлөрү, болжолдуу мөөнөттөрү жана баштапкы баалары маалыматтык мүнөзгө ээ. Так баасы, техникалык тапшырмасы жана мөөнөттөрү тараптардын ортосундагы расмий жазуу жүзүндөгү келишимде бекитилет.",
            },
            {
                h: "2. Интеллектуалдык менчик",
                p: "Сайттагы тексттер, дизайн, баштапкы код жана интерактивдүү демолор интеллектуалдык менчик мыйзамдары менен корголот. Кардарлар үчүн жасалган долбоорлордун укуктары келишимге ылайык толук өткөрүлүп берилет.",
            },
            {
                h: "3. Кепилдиктер жана купуялуулук",
                p: "Кепилдик тейлөө, техникалык колдоо, акчаны кайтаруу жана купуялуулук (NDA) шарттары ар бир долбоордун келишиминде так жазылат.",
            },
            {
                h: "4. Укуктук жөнгө салуу жана байланыш",
                p: "Бардык маселелер Кыргыз Республикасынын мыйзамдарына ылайык жөнгө салынат. Юридикалык суроолор боюнча hello@asmantech.com почтасына же +996 755 275 270 номерине кайрылыңыз.",
            },
        ],
    },
} as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return getRouteMetadata("terms", locale);
}

export default async function TermsPage({ params }: Props) {
    const { locale: rawLocale } = await params;
    const locale = normalizeLocale(rawLocale);
    setRequestLocale(locale);
    const c = COPY[locale];

    return (
        <TrScope route="terms">
            <ThemedPage>
                <RouteJsonLd routeKey="terms" locale={locale} pageType="WebPage" />
                <Breadcrumbs routeKey="terms" locale={locale} />
                <main className={`${CONTAINER} pt-28 sm:pt-32`}>
                    <article className={`${SHEET} space-y-8`}>
                        <header className="space-y-3 border-b border-home-line/10 pb-8">
                            <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-home-subtle">{c.updated}</p>
                            <h1 className="text-[36px] font-semibold leading-[1.02] tracking-[-0.045em] text-home-fg sm:text-[52px]">
                                {c.title}
                            </h1>
                            <p className="max-w-3xl text-[16.5px] leading-relaxed text-home-muted sm:text-[18px]">{c.intro}</p>
                        </header>

                        <div className="max-w-3xl space-y-8">
                            {c.sections.map((sec) => (
                                <section key={sec.h} className="space-y-2.5">
                                    <h2 className="text-[21px] font-semibold tracking-[-0.025em] text-home-fg sm:text-[24px]">
                                        {sec.h}
                                    </h2>
                                    <p className="text-[15.5px] leading-relaxed text-home-muted sm:text-[17px]">{sec.p}</p>
                                </section>
                            ))}
                        </div>
                    </article>
                </main>
            </ThemedPage>
        </TrScope>
    );
}
