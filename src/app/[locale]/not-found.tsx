import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function LocaleNotFound() {
    const tHeader = await getTranslations("Header");

    return (
        <main className="mx-auto flex min-h-[70vh] w-full max-w-[1320px] flex-col items-center justify-center gap-6 px-5 pt-28 pb-20 text-center">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-neutral-400">404</span>
            <h1 className="text-3xl font-bold tracking-tight text-neutral-950 sm:text-5xl">
                404 — Page Not Found
            </h1>
            <Link
                href="/"
                className="inline-flex h-12 items-center justify-center rounded-full bg-ink px-7 text-[15px] font-semibold text-white transition-colors hover:bg-ink-strong"
            >
                {tHeader("home")}
            </Link>
        </main>
    );
}
