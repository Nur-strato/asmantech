import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ArrowUpRight, Award, Code2, Globe2, ShieldCheck, Users } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ThemedPage } from "@/components/home/themed-page";
import { CARD, CONTAINER, DARK_CARD, DarkCardBackdrop, SHEET } from "@/components/home/ui";
import { getRouteMetadata, normalizeLocale } from "@/lib/seo";
import { RouteJsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { TrScope } from "@/i18n/tr-scope";
import { PageFaq } from "@/components/faq/page-faq";
import { PAGE_FAQ } from "@/data/faq";

type Props = { params: Promise<{ locale: string }> };

const COPY = {
    ru: {
        eyebrow: "О компании",
        title: "Asman Tech — IT-студия полного цикла в Бишкеке",
        lead: "Проектируем и разрабатываем масштабируемые сайты на Next.js, мобильные приложения iOS и Android, AI-чатботы, 3D-визуализацию и техническое SEO по официальному договору.",
        stats: [
            { value: "20+", label: "реализованных цифровых продуктов и платформ" },
            { value: "8", label: "гарантий качества и возврат средств по договору" },
            { value: "3", label: "языка поддержки: русский, английский, кыргызский" },
            { value: "24/7", label: "мониторинг и техническое сопровождение проектов" },
        ],
        missionTitle: "Инженерный подход без шаблонного кода",
        missionP1:
            "Asman Tech базируется в Бишкеке (Кыргызстан) и работает с компаниями из Кыргызстана, Казахстана, Узбекистана, стран СНГ и США. Мы не собираем сайты на конструкторах — каждый проект строится на современном стеке (Next.js, React, TypeScript, Swift, Kotlin, Python/FastAPI, PostgreSQL) с фокусом на скорость загрузки, безопасность и измеримый бизнес-результат.",
        missionP2:
            "Мы фиксируем сроки, бюджет и объём работ в официальном договоре, согласуем каждый этап и передаём заказчику 100% прав и исходный код после запуска.",
        teamTitle: "Экспертиза команды",
        team: [
            {
                icon: Code2,
                role: "Full-Stack & Mobile Engineering",
                text: "Архитектура веб-платформ на Next.js/React, высоконагруженные API, нативные iOS/Android и кроссплатформенные приложения.",
            },
            {
                icon: Globe2,
                role: "Technical SEO & Performance",
                text: "Семантическая структура, Core Web Vitals (LCP, INP, CLS), микроразметка Schema.org и мультиязычная индексация в Google и Яндексе.",
            },
            {
                icon: ShieldCheck,
                role: "Security & QA Audits",
                text: "Проверка защищённости по OWASP Top 10, ревью архитектуры, нагрузочное тестирование и контроль качества каждого релиза.",
            },
            {
                icon: Users,
                role: "Product Design & 3D WebGL",
                text: "Продуктовый UX/UI-дизайн, дизайн-системы и интерактивные 3D-сцены на Three.js с оптимизацией под мобильные устройства.",
            },
        ],
        legalTitle: "Реквизиты и контакты",
        legalItems: [
            { k: "Название", v: "Asman Tech (IT & Product Studio)" },
            { k: "Локация", v: "г. Бишкек, Кыргызская Республика (UTC+6)" },
            { k: "Телефон / WhatsApp", v: "+996 755 275 270" },
            { k: "Корпоративная почта", v: "hello@asmantech.com" },
            { k: "Telegram", v: "@AsmanTech" },
            { k: "Регионы работы", v: "Кыргызстан, Казахстан, Узбекистан, СНГ, США" },
        ],
        ctaTitle: "Готовы обсудить ваш проект?",
        ctaText: "Проведём бесплатную консультацию, оценим сроки и подготовим прозрачное коммерческое предложение.",
        ctaPrimary: "Связаться с нами",
        ctaSecondary: "Смотреть портфолио",
    },
    en: {
        eyebrow: "About Us",
        title: "Asman Tech — Full-Cycle IT Studio in Bishkek",
        lead: "We architect and ship scalable Next.js websites, native & cross-platform iOS/Android apps, 24/7 AI chatbots, interactive 3D/WebGL, and technical SEO under official contract.",
        stats: [
            { value: "20+", label: "delivered digital products and web platforms" },
            { value: "8", label: "contractual quality guarantees & money-back policy" },
            { value: "3", label: "languages supported: English, Russian, Kyrgyz" },
            { value: "24/7", label: "monitoring and ongoing SLA maintenance" },
        ],
        missionTitle: "Engineering First, Zero No-Code Templates",
        missionP1:
            "Based in Bishkek, Kyrgyzstan, Asman Tech partners with businesses across Central Asia, CIS, and the United States. Every product is engineered from the ground up on modern production stacks (Next.js, React, TypeScript, Swift, Kotlin, Python/FastAPI, PostgreSQL) with strict attention to Core Web Vitals, security, and conversion.",
        missionP2:
            "Scope, milestones, and fixed pricing are locked in an official contract. Every delivery stage is approved with you, and 100% of source code and intellectual property is handed over upon launch.",
        teamTitle: "Core Team Disciplines",
        team: [
            {
                icon: Code2,
                role: "Full-Stack & Mobile Engineering",
                text: "Next.js/React web platforms, scalable backend APIs, native Swift/Kotlin mobile apps, and cross-platform architectures.",
            },
            {
                icon: Globe2,
                role: "Technical SEO & Performance",
                text: "Search architecture, Core Web Vitals (LCP, INP, CLS), Schema.org structured data, and multilingual Google indexing.",
            },
            {
                icon: ShieldCheck,
                role: "Security & QA Audits",
                text: "OWASP Top 10 security reviews, source code audits, database profiling, and strict pre-release quality assurance.",
            },
            {
                icon: Users,
                role: "Product Design & 3D WebGL",
                text: "Conversion-driven UX/UI design systems and interactive Three.js / WebGL scenes tuned for mobile performance.",
            },
        ],
        legalTitle: "Company Details & Contacts",
        legalItems: [
            { k: "Studio", v: "Asman Tech (IT & Product Studio)" },
            { k: "Location", v: "Bishkek, Kyrgyz Republic (UTC+6)" },
            { k: "Phone / WhatsApp", v: "+996 755 275 270" },
            { k: "Corporate Email", v: "hello@asmantech.com" },
            { k: "Telegram", v: "@AsmanTech" },
            { k: "Service Area", v: "Kyrgyzstan, Kazakhstan, Uzbekistan, CIS, USA" },
        ],
        ctaTitle: "Ready to discuss your project?",
        ctaText: "Book a free technical consultation to get a clear architecture plan, timeline, and fixed estimate.",
        ctaPrimary: "Contact Us",
        ctaSecondary: "View Portfolio",
    },
    kg: {
        eyebrow: "Компания жөнүндө",
        title: "Asman Tech — Бишкектеги толук циклдеги IT-студия",
        lead: "Расмий келишим менен масштабдалуучу Next.js сайттарын, iOS жана Android тиркемелерин, 24/7 AI-чатботторду, 3D-визуализацияны жана техникалык SEO кызматтарын иштеп чыгабыз.",
        stats: [
            { value: "20+", label: "ишке ашырылган санариптик продукт жана платформа" },
            { value: "8", label: "келишимдик сапат кепилдиги жана акчаны кайтаруу" },
            { value: "3", label: "колдоо тили: кыргыз, орус, англис" },
            { value: "24/7", label: "долбоорлорду мониторингдөө жана техникалык колдоо" },
        ],
        missionTitle: "Шаблонсуз инженердик мамиле",
        missionP1:
            "Asman Tech Бишкекте жайгашып, Кыргызстан, Казакстан, Өзбекстан, КМШ жана АКШдагы компаниялар менен иштешет. Ар бир долбоор заманбап технологияларда (Next.js, React, TypeScript, Swift, Kotlin, Python/FastAPI, PostgreSQL) жогорку ылдамдык, коопсуздук жана бизнес-натыйжа үчүн түзүлөт.",
        missionP2:
            "Мөөнөттөр, бюджет жана иш көлөмү расмий келишимде бекитилет. Ар бир этап макулдашылып, ишке киргизгенден кийин 100% баштапкы код кардарга өткөрүлүп берилет.",
        teamTitle: "Команданын экспертизасы",
        team: [
            {
                icon: Code2,
                role: "Full-Stack & Mobile Engineering",
                text: "Next.js/React веб-платформалары, жогорку жүктөмдөгү API, нативдик iOS/Android жана кроссплатформалуу тиркемелер.",
            },
            {
                icon: Globe2,
                role: "Technical SEO & Performance",
                text: "Издөө архитектурасы, Core Web Vitals (LCP, INP, CLS), Schema.org микроразметкасы жана Google/Яндекс индексациясы.",
            },
            {
                icon: ShieldCheck,
                role: "Security & QA Audits",
                text: "OWASP Top 10 коопсуздук аудити, код сапатын текшерүү, маалымат базасын оптималдаштыруу жана сапат көзөмөлү.",
            },
            {
                icon: Users,
                role: "Product Design & 3D WebGL",
                text: "Продуктулук UX/UI-дизайн, дизайн-системалар жана мобилдик түзмөктөргө ыңгайлаштырылган Three.js 3D-сценалары.",
            },
        ],
        legalTitle: "Реквизиттер жана байланыш",
        legalItems: [
            { k: "Аталышы", v: "Asman Tech (IT & Product Studio)" },
            { k: "Жайгашкан жери", v: "Бишкек ш., Кыргыз Республикасы (UTC+6)" },
            { k: "Телефон / WhatsApp", v: "+996 755 275 270" },
            { k: "Корпоративдик почта", v: "hello@asmantech.com" },
            { k: "Telegram", v: "@AsmanTech" },
            { k: "Иштөө аймагы", v: "Кыргызстан, Казакстан, Өзбекстан, КМШ, АКШ" },
        ],
        ctaTitle: "Долбооруңузду талкуулоого даярсызбы?",
        ctaText: "Акысыз техникалык консультация өткөрүп, так мөөнөтүн жана сметасын эсептеп беребиз.",
        ctaPrimary: "Байланышуу",
        ctaSecondary: "Портфолиону көрүү",
    },
} as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return getRouteMetadata("about", locale);
}

export default async function AboutPage({ params }: Props) {
    const { locale: rawLocale } = await params;
    const locale = normalizeLocale(rawLocale);
    setRequestLocale(locale);
    const c = COPY[locale];

    return (
        <TrScope route="about">
            <ThemedPage>
                <RouteJsonLd routeKey="about" locale={locale} pageType="AboutPage" />
                <Breadcrumbs routeKey="about" locale={locale} />
                <main className={`${CONTAINER} space-y-8 pt-28 sm:space-y-12 sm:pt-32`}>
                    {/* Шапка и цифры */}
                    <section className={`${SHEET} space-y-10 sm:space-y-12`}>
                        <div>
                            <span className="inline-flex items-center gap-2 font-mono text-[12px] font-semibold uppercase tracking-[0.2em] text-home-muted">
                                <Award size={14} aria-hidden="true" />
                                {c.eyebrow}
                            </span>
                            <h1 className="mt-4 text-balance text-[40px] font-semibold leading-[0.98] tracking-[-0.05em] text-home-fg sm:text-[60px] lg:text-[72px]">
                                {c.title}
                            </h1>
                            <p className="mt-5 max-w-[64ch] text-pretty text-[17px] leading-relaxed text-home-muted sm:text-[19px]">
                                {c.lead}
                            </p>
                        </div>

                        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                            {c.stats.map((st) => (
                                <div key={st.value} className={`${CARD} p-6`}>
                                    <dt className="text-[14px] leading-snug text-home-muted">{st.label}</dt>
                                    <dd className="mt-3 text-[40px] font-semibold leading-none tracking-[-0.05em] text-home-fg tabular-nums sm:text-[48px]">
                                        {st.value}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </section>

                    {/* Подход и команда */}
                    <section className={`${SHEET} space-y-10 sm:space-y-12`}>
                        <div className="grid gap-8 lg:grid-cols-12">
                            <div className="lg:col-span-5">
                                <h2 className="text-[30px] font-semibold leading-[1.05] tracking-[-0.04em] text-home-fg sm:text-[42px]">
                                    {c.missionTitle}
                                </h2>
                            </div>
                            <div className="space-y-5 text-[16.5px] leading-relaxed text-home-muted sm:text-[18px] lg:col-span-7">
                                <p>{c.missionP1}</p>
                                <p>{c.missionP2}</p>
                            </div>
                        </div>

                        <div className="border-t border-home-line/10 pt-10">
                            <h2 className="text-[26px] font-semibold tracking-[-0.035em] text-home-fg sm:text-[34px]">
                                {c.teamTitle}
                            </h2>
                            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                                {c.team.map(({ icon: Icon, role, text }) => (
                                    <article key={role} className={`${CARD} p-6 sm:p-8`}>
                                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-home-line/[0.06] text-home-fg">
                                            <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                                        </span>
                                        <h3 className="mt-5 text-[20px] font-semibold tracking-[-0.025em] text-home-fg sm:text-[22px]">
                                            {role}
                                        </h3>
                                        <p className="mt-2.5 text-[15px] leading-relaxed text-home-muted sm:text-[16px]">{text}</p>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Реквизиты + CTA */}
                    <section className={`${SHEET} grid gap-8 lg:grid-cols-12`}>
                        <div className="lg:col-span-7">
                            <h2 className="text-[26px] font-semibold tracking-[-0.035em] text-home-fg sm:text-[34px]">
                                {c.legalTitle}
                            </h2>
                            <dl className="mt-6 divide-y divide-home-line/10 border-y border-home-line/10">
                                {c.legalItems.map((item) => (
                                    <div key={item.k} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
                                        <dt className="text-[14px] text-home-muted">{item.k}</dt>
                                        <dd className="text-[15.5px] font-semibold text-home-fg">{item.v}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>

                        <div className={`home-dark-scope ${DARK_CARD} flex flex-col justify-between p-7 sm:p-9 lg:col-span-5`}>
                            <DarkCardBackdrop />
                            <div className="relative">
                                <h2 className="text-[28px] font-semibold leading-[1.06] tracking-[-0.04em] text-white sm:text-[34px]">
                                    {c.ctaTitle}
                                </h2>
                                <p className="mt-3 text-[15px] leading-relaxed text-neutral-400">{c.ctaText}</p>
                            </div>
                            <div className="relative mt-8 flex flex-wrap gap-3">
                                <Link
                                    href="/contacts"
                                    className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-semibold text-neutral-950 transition-colors hover:bg-neutral-200"
                                >
                                    {c.ctaPrimary}
                                    <ArrowUpRight size={17} aria-hidden="true" />
                                </Link>
                                <Link
                                    href="/projects"
                                    className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 px-6 text-[15px] font-semibold text-white transition-colors hover:border-white/40"
                                >
                                    {c.ctaSecondary}
                                </Link>
                            </div>
                        </div>
                    </section>
                </main>
                <PageFaq items={PAGE_FAQ["about"]} tone="home" />
            </ThemedPage>
        </TrScope>
    );
}
