import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { normalizeLocale } from "@/lib/seo";

export const metadata: Metadata = {
    title: "404",
    robots: { index: false, follow: true },
};

const COPY = {
    ru: {
        title: "Страница не найдена",
        description: "Возможно, ссылка устарела или страница была перемещена.",
    },
    en: {
        title: "Page Not Found",
        description: "The link may be outdated or the page may have moved.",
    },
    kg: {
        title: "Бет табылган жок",
        description: "Шилтеме эскирген же бет башка дарекке жылдырылган болушу мүмкүн.",
    },
} as const;

export default async function LocaleNotFound() {
    const rawLocale = await getLocale();
    const locale = normalizeLocale(rawLocale);
    const tHeader = await getTranslations("Header");
    const c = COPY[locale];

    return (
        <main className="mx-auto flex min-h-[70vh] w-full max-w-[1320px] flex-col items-center justify-center gap-6 px-5 pt-28 pb-20 text-center">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-neutral-400">404</span>
            <h1 className="text-3xl font-bold tracking-tight text-neutral-950 sm:text-5xl">
                {c.title}
            </h1>
            <p className="max-w-md text-[15px] leading-relaxed text-neutral-500 sm:text-base">{c.description}</p>
            <Link
                href="/"
                className="inline-flex h-12 items-center justify-center rounded-full bg-ink px-7 text-[15px] font-semibold text-white transition-colors hover:bg-ink-strong"
            >
                {tHeader("home")}
            </Link>
        </main>
    );
}
