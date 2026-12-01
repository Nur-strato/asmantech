import type { ReactNode } from "react";

/* Обёртка страниц в стиле главной: тема .home (светлая/тёмная, токены home-*).
   Общий сквозной <Footer /> рендерится в [locale]/layout.tsx. */
export function ThemedPage({ children }: { children: ReactNode }) {
    return (
        <div className="home min-h-screen w-full overflow-x-clip pb-12 sm:pb-16">
            {children}
        </div>
    );
}
