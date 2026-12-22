"use client";

import { Link } from "@/i18n/navigation";
import { useState, useEffect } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUp } from "lucide-react";

function LiveGlobalIndicator() {
    return (
        <span className="relative flex items-center justify-center h-4 w-4 shrink-0 text-home-subtle">
            <span className="absolute inline-flex h-3 w-3 rounded-full bg-home-fg/30 opacity-40 animate-ping" />
            <svg
                className="relative h-3.5 w-3.5 text-home-subtle"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
            >
                <circle cx="12" cy="12" r="10" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
            </svg>
        </span>
    );
}

const COMPANY_LINKS = [
    { key: "solutions", href: "/solutions" },
    { key: "projects", href: "/projects" },
    { key: "guarantee", href: "/guarantee" },
    { key: "offers", href: "/offers" },
    { key: "career", href: "/career" },
    { key: "blog", href: "/career/blog" },
    { key: "contacts", href: "/contacts" },
] as const;

const SERVICE_LINKS = [
    { key: "web-dev", href: "/solutions/web-dev" },
    { key: "mobile-apps", href: "/solutions/mobile-apps" },
    { key: "3d-design", href: "/solutions/3d-design" },
    { key: "seo-opt", href: "/solutions/seo-opt" },
    { key: "ai-chatbots", href: "/solutions/ai-chatbots" },
    { key: "security-audit", href: "/solutions/security-audit" },
] as const;

const EXTRA_LABELS = {
    ru: {
        company: "Компания",
        services: "Услуги",
        contacts: "Контакты",
        about: "О компании",
        privacy: "Политика конфиденциальности",
        terms: "Пользовательское соглашение",
        address: "г. Бишкек, Кыргызстан",
        tagline: "IT-студия полного цикла: сайты, мобильные приложения, 3D и SEO по договору.",
    },
    en: {
        company: "Company",
        services: "Services",
        contacts: "Contacts",
        about: "About Us",
        privacy: "Privacy Policy",
        terms: "Terms of Service",
        address: "Bishkek, Kyrgyzstan",
        tagline: "Full-cycle IT studio: websites, mobile apps, 3D and SEO under contract.",
    },
    kg: {
        company: "Компания",
        services: "Кызматтар",
        contacts: "Байланыш",
        about: "Компания жөнүндө",
        privacy: "Купуялуулук саясаты",
        terms: "Колдонуучу келишими",
        address: "Бишкек ш., Кыргызстан",
        tagline: "Толук циклдеги IT-студия: сайттар, мобилдик тиркемелер, 3D жана SEO келишим менен.",
    },
} as const;

export function Footer() {
    const t = useTranslations("Footer");
    const tNav = useTranslations("Nav");
    const tService = useTranslations("ServiceTitles");
    const rawLocale = useLocale();
    const locale = rawLocale === "en" || rawLocale === "kg" ? rawLocale : "ru";
    const labels = EXTRA_LABELS[locale];
    const [time, setTime] = useState<string>("");

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            setTime(
                now.toLocaleTimeString("en-GB", {
                    timeZone: "Asia/Bishkek",
                    hour: "2-digit",
                    minute: "2-digit",
                })
            );
        };
        updateTime();
        const interval = setInterval(updateTime, 30000);
        return () => clearInterval(interval);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer data-site-footer data-nosnippet className="w-full border-t border-home-line/10 bg-home-bg text-home-fg">
            <div className="mx-auto w-full max-w-[1320px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
                    {/* Бренд и локация */}
                    <div className="space-y-3 md:col-span-4">
                        <Link href="/" className="text-[20px] font-bold tracking-[-0.03em] text-home-fg">
                            Asman Tech
                        </Link>
                        <p className="max-w-xs text-[14px] leading-relaxed text-home-muted">{labels.tagline}</p>
                        {time && (
                            <div className="inline-flex items-center gap-2 pt-1 text-[13px] font-mono text-home-muted">
                                <LiveGlobalIndicator />
                                <span>
                                    {t("bishkek")} {time} (UTC+6)
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Навигация */}
                    <nav aria-label={labels.company} className="space-y-3 md:col-span-2">
                        <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-home-subtle">
                            {labels.company}
                        </div>
                        <ul className="space-y-2 text-[14.5px] font-medium text-home-muted">
                            <li>
                                <Link href="/about" className="transition-colors hover:text-home-fg">
                                    {labels.about}
                                </Link>
                            </li>
                            {COMPANY_LINKS.map((item) => (
                                <li key={item.key}>
                                    <Link href={item.href} className="transition-colors hover:text-home-fg">
                                        {tNav(item.key)}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Услуги */}
                    <nav aria-label={labels.services} className="space-y-3 md:col-span-3">
                        <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-home-subtle">
                            {labels.services}
                        </div>
                        <ul className="space-y-2 text-[14.5px] font-medium text-home-muted">
                            {SERVICE_LINKS.map((item) => (
                                <li key={item.key}>
                                    <Link href={item.href} className="transition-colors hover:text-home-fg">
                                        {tService(item.key)}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Контакты (NAP) */}
                    <div className="space-y-3 md:col-span-3">
                        <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-home-subtle">
                            {labels.contacts}
                        </div>
                        <address className="not-italic space-y-2 text-[14.5px] text-home-muted">
                            <div>{labels.address}</div>
                            <div>
                                <a href="tel:+996755275270" className="font-medium text-home-fg transition-opacity hover:opacity-75">
                                    +996 755 275 270
                                </a>
                            </div>
                            <div>
                                <a href="mailto:hello@asmantech.com" className="font-medium text-home-fg transition-opacity hover:opacity-75">
                                    hello@asmantech.com
                                </a>
                            </div>
                            <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1 text-[13.5px]">
                                <a
                                    href="https://t.me/AsmanTech"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="transition-colors hover:text-home-fg"
                                >
                                    Telegram
                                </a>{" "}
                                <a
                                    href="https://wa.me/996755275270"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="transition-colors hover:text-home-fg"
                                >
                                    WhatsApp
                                </a>{" "}
                                <a
                                    href="https://www.instagram.com/asman_tech_/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="transition-colors hover:text-home-fg"
                                >
                                    Instagram
                                </a>{" "}
                                <a
                                    href="https://go.2gis.com/hiahk"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="transition-colors hover:text-home-fg"
                                >
                                    2GIS
                                </a>
                            </div>
                        </address>
                    </div>
                </div>

                {/* Нижняя полоса: копирайт, юридические ссылки и «Наверх» */}
                <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-home-line/10 pt-6 sm:flex-row">
                    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12.5px] text-home-subtle sm:justify-start">
                        <span>
                            © {new Date().getFullYear()} Asman Tech. {t("rights")}
                        </span>
                        <Link href="/privacy" className="transition-colors hover:text-home-fg">
                            {labels.privacy}
                        </Link>
                        <Link href="/terms" className="transition-colors hover:text-home-fg">
                            {labels.terms}
                        </Link>
                    </div>

                    <button
                        type="button"
                        onClick={scrollToTop}
                        className="group inline-flex items-center gap-2.5 text-[14px] font-medium text-home-muted transition-colors hover:text-home-fg cursor-pointer"
                    >
                        <span>{t("backToTop")}</span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-home-line/10 bg-home-line/[0.06] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-home-line/20 group-hover:bg-home-line/[0.12]">
                            <ArrowUp size={14} className="text-home-muted transition-colors group-hover:text-home-fg" aria-hidden="true" />
                        </span>
                    </button>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
