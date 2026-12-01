import type { Metadata } from "next";
import { BRAND, SITE_URL } from "@/lib/seo";
import "./globals.css";

// Базовые метаданные без title.template (чтобы шаблон не применялся дважды поверх [locale]/layout.tsx)
export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: `${BRAND.name} — IT Solutions`,
    description: "Разработка масштабируемых веб-сервисов, мобильных приложений, AI-чатботов и SEO-продвижение.",
    icons: {
        icon: [
            { url: "/favicon.ico", sizes: "any" },
            { url: "/icon.png", sizes: "512x512", type: "image/png" },
        ],
        apple: [{ url: "/icon.png", sizes: "512x512", type: "image/png" }],
    },
};

// <html>/<body> рендерят дочерние layout'ы: src/app/[locale]/layout.tsx (сайт с локалью)
// и src/app/(standalone)/layout.tsx (admin, archive, embed). Здесь только общие стили и базовые метаданные.
export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return children;
}
