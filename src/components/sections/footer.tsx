"use client";

import { Link } from "@/i18n/navigation";
import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { ArrowUp } from "lucide-react";

// Футер главной: цвета — токены home-* (светлая/тёмная тема)

// Деликатный микро-индикатор без фоновой плашки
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
            >
                <circle cx="12" cy="12" r="10" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
            </svg>
        </span>
    );
}

const FOOTER_LINKS = [
    { key: "solutions", href: "/solutions" },
    { key: "projects", href: "/projects" },
    { key: "guarantee", href: "/guarantee" },
    { key: "offers", href: "/offers" },
    { key: "career", href: "/career" },
    { key: "contacts", href: "/contacts" },
] as const;

export function Footer() {
    const t = useTranslations("Footer");
    const tNav = useTranslations("Nav");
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
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="w-full pt-8 pb-12 border-t border-home-line/10 select-none">
            {/* Контейнер в границах сетки max-w-[1412px] */}
            <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
                <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-6">

                    {/* 1. Левая зона: Время чистым текстом и копирайт */}
                    <div className="md:col-span-3 flex flex-col items-center md:items-start gap-1">
                        {time && (
                            <div className="inline-flex items-center gap-2 text-[14px] font-mono text-home-muted">
                                <LiveGlobalIndicator />
                                <span>{t("bishkek")} {time} (UTC+6)</span>
                            </div>
                        )}
                        <span className="text-[12px] text-home-subtle font-normal">
                            © {new Date().getFullYear()} Asman Tech. {t("rights")}
                        </span>
                    </div>

                    {/* 2. Центральная зона: Навигация с реальными роутами */}
                    <nav className="md:col-span-6 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[16px] font-medium text-home-muted">
                        {FOOTER_LINKS.map((item) => (
                            <Link
                                key={item.key}
                                href={item.href}
                                className="hover:text-home-fg transition-colors relative py-1 hover:after:w-full after:w-0 after:h-[1.5px] after:bg-home-fg after:absolute after:bottom-0 after:left-0 after:transition-all after:duration-200"
                            >
                                {tNav(item.key)}
                            </Link>
                        ))}
                    </nav>

                    {/* 3. Правая зона: Кнопка наверх */}
                    <div className="md:col-span-3 flex items-center justify-center md:justify-end">
                        <button
                            type="button"
                            onClick={scrollToTop}
                            className="group inline-flex items-center gap-2.5 text-[14.5px] font-medium text-home-muted hover:text-home-fg transition-colors cursor-pointer"
                        >
                            <span>{t("backToTop")}</span>
                            <span className="w-8 h-8 rounded-full bg-home-line/[0.06] border border-home-line/10 group-hover:bg-home-line/[0.12] group-hover:border-home-line/20 flex items-center justify-center transition-all duration-200 group-hover:-translate-y-0.5">
                                <ArrowUp size={14} className="text-home-muted group-hover:text-home-fg transition-colors" />
                            </span>
                        </button>
                    </div>

                </div>
            </div>
        </footer>
    );
}

export default Footer;