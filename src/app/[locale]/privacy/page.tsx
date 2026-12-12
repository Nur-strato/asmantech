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
        title: "Политика конфиденциальности",
        updated: "Актуально с 2026 года · Asman Tech (г. Бишкек, Кыргызская Республика)",
        intro: "Настоящая Политика конфиденциальности описывает, как IT-студия Asman Tech (asmantech.com) собирает, использует и защищает персональные данные пользователей при обращении через формы сайта, телефон, WhatsApp, Telegram или электронную почту.",
        sections: [
            {
                h: "1. Какие данные мы собираем",
                p: "Мы собираем только те данные, которые вы добровольно передаёте в формах обратной связи и заявок: имя, номер телефона, электронную почту, мессенджер и описание задачи проекта. Сайт не собирает платёжные данные банковских карт.",
            },
            {
                h: "2. Цели обработки данных",
                p: "Данные используются исключительно для связи с вами по вашему запросу, подготовки коммерческого предложения, оценки сроков и стоимости разработки, а также заключения и исполнения договора.",
            },
            {
                h: "3. Хранение и защита данных",
                p: "Передача данных защищена протоколом HTTPS/TLS. Доступ к заявкам имеют только уполномоченные сотрудники Asman Tech. Мы не продаём и не передаём ваши персональные данные третьим лицам, за исключением случаев, предусмотренных законодательством Кыргызской Республики.",
            },
            {
                h: "4. Права пользователя и контакты",
                p: "Вы вправе в любой момент запросить уточнение, выгрузку или удаление своих персональных данных, написав на корпоративную почту hello@asmantech.com или позвонив по номеру +996 755 275 270.",
            },
        ],
    },
    en: {
        title: "Privacy Policy",
        updated: "Effective 2026 · Asman Tech (Bishkek, Kyrgyz Republic)",
        intro: "This Privacy Policy explains how Asman Tech (asmantech.com) collects, uses, and protects personal data submitted through website contact forms, callback requests, phone, WhatsApp, Telegram, or email.",
        sections: [
            {
                h: "1. Data We Collect",
                p: "We collect only information you voluntarily provide when submitting an inquiry: name, phone number, email address, messaging handle, and project description. We do not collect payment card details on this website.",
            },
            {
                h: "2. Purpose of Processing",
                p: "Your contact data is used strictly to respond to your inquiry, provide project estimates and proposals, and execute official service contracts.",
            },
            {
                h: "3. Data Security & Storage",
                p: "All traffic is encrypted via HTTPS/TLS. Access to submitted leads is restricted to authorized Asman Tech team members. We never sell or share your personal data with third parties except as required by law.",
            },
            {
                h: "4. Your Rights & Contact",
                p: "You may request access, correction, or deletion of your personal data at any time by emailing hello@asmantech.com or calling +996 755 275 270.",
            },
        ],
    },
    kg: {
        title: "Купуялуулук саясаты",
        updated: "2026-жылдан тартып күчүндө · Asman Tech (Бишкек ш., Кыргыз Республикасы)",
        intro: "Бул Купуялуулук саясаты Asman Tech (asmantech.com) IT-студиясы сайттын байланыш формалары, телефон, WhatsApp, Telegram же электрондук почта аркылуу берилген жеке маалыматтарды кантип чогултарын жана коргоорун түшүндүрөт.",
        sections: [
            {
                h: "1. Кандай маалыматтар чогултулат",
                p: "Биз сиз байланыш формаларында өз ыктыярыңыз менен калтырган маалыматтарды гана чогултабыз: аты-жөнү, телефон номери, электрондук почта жана долбоордун сүрөттөмөсү. Сайт банк карталарынын маалыматтарын чогултпайт.",
            },
            {
                h: "2. Маалыматтарды колдонуу максаты",
                p: "Маалыматтар сиздин сурооңузга жооп берүү, долбоордун баасын жана мөөнөтүн эсептөө, ошондой эле расмий келишим түзүү үчүн гана колдонулат.",
            },
            {
                h: "3. Коопсуздук жана сактоо",
                p: "Бардык маалыматтар HTTPS/TLS аркылуу корголот. Жеке маалыматтар үчүнчү жактарга сатылбайт жана Кыргыз Республикасынын мыйзамдарында каралган учурлардан тышкары өткөрүлүп берилбейт.",
            },
            {
                h: "4. Колдонуучунун укуктары жана байланыш",
                p: "Жеке маалыматтарыңызды оңдоо же өчүрүү үчүн каалаган убакта hello@asmantech.com почтасына же +996 755 275 270 номерине кайрылсаңыз болот.",
            },
        ],
    },
} as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return getRouteMetadata("privacy", locale);
}

export default async function PrivacyPage({ params }: Props) {
    const { locale: rawLocale } = await params;
    const locale = normalizeLocale(rawLocale);
    setRequestLocale(locale);
    const c = COPY[locale];

    return (
        <TrScope route="privacy">
            <ThemedPage>
                <RouteJsonLd routeKey="privacy" locale={locale} pageType="WebPage" />
                <Breadcrumbs routeKey="privacy" locale={locale} />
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
