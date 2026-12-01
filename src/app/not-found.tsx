import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "404 — Страница не найдена | Asman Tech",
    robots: { index: false, follow: false },
};

// 404 для путей вне локали: корневой layout не рендерит <html>/<body>, поэтому они здесь.
export default function GlobalNotFound() {
    return (
        <html lang="ru">
            <body className="min-h-screen flex flex-col items-center justify-center gap-4 bg-white text-neutral-900 antialiased">
                <main className="flex flex-col items-center justify-center gap-4">
                    <h1 className="text-2xl font-semibold">404 — страница не найдена</h1>
                    <Link href="/" className="underline">
                        На главную
                    </Link>
                </main>
            </body>
        </html>
    );
}
