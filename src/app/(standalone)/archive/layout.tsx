import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Архив проектов | Asman Tech",
    robots: {
        index: false,
        follow: false,
    },
};

export default function ArchiveLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return <>{children}</>;
}
