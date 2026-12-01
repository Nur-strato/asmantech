import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

// Токены дизайн-системы Asman Tech. Источник правды — CSS-переменные в src/app/globals.css
// (те же имена, что у переменных в Figma: «Asman Tech — Design System»).
const token = (name: string) => `rgb(var(--color-${name}) / <alpha-value>)`;
// Белый, чёрный и серая шкала тоже идут через переменные: в светлой теме значения как у Tailwind,
// в тёмной теме (html[data-home-theme="dark"]) они меняются местами — см. globals.css.
const neutral = (step: string) => `rgb(var(--n-${step}) / <alpha-value>)`;

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                white: "rgb(var(--c-white) / <alpha-value>)",
                black: "rgb(var(--c-black) / <alpha-value>)",
                neutral: {
                    50: neutral("50"),
                    100: neutral("100"),
                    200: neutral("200"),
                    300: neutral("300"),
                    400: neutral("400"),
                    500: neutral("500"),
                    600: neutral("600"),
                    700: neutral("700"),
                    800: neutral("800"),
                    900: neutral("900"),
                    950: neutral("950"),
                },
                ink: {
                    DEFAULT: token("ink"),
                    strong: token("ink-strong"),
                },
                surface: {
                    DEFAULT: token("surface"),
                    subtle: token("surface-subtle"),
                    muted: token("surface-muted"),
                    inverse: token("surface-inverse"),
                },
                content: {
                    DEFAULT: token("text"),
                    secondary: token("text-secondary"),
                    muted: token("text-muted"),
                    subtle: token("text-subtle"),
                    inverse: token("text-inverse"),
                },
                line: {
                    DEFAULT: token("line"),
                    cool: token("line-cool"),
                    strong: token("line-strong"),
                },
                accent: {
                    DEFAULT: token("accent"),
                    soft: token("accent-soft"),
                    bright: token("accent-bright"),
                },
                highlight: token("highlight"),
                // Главная: цвета меняются вместе с темой (см. .home в globals.css)
                home: {
                    bg: "rgb(var(--h-bg) / <alpha-value>)",
                    raised: "rgb(var(--h-raised) / <alpha-value>)",
                    sheet: "rgb(var(--h-sheet) / <alpha-value>)",
                    brand: "rgb(var(--h-brand) / <alpha-value>)",
                    fg: "rgb(var(--h-fg) / <alpha-value>)",
                    muted: "rgb(var(--h-muted) / <alpha-value>)",
                    subtle: "rgb(var(--h-subtle) / <alpha-value>)",
                    line: "rgb(var(--h-line) / <alpha-value>)",
                    glow: "rgb(var(--h-glow) / <alpha-value>)",
                    btn: "rgb(var(--h-btn) / <alpha-value>)",
                    "btn-fg": "rgb(var(--h-btn-fg) / <alpha-value>)",
                    accent: "rgb(var(--h-accent) / <alpha-value>)",
                    sel: "rgb(var(--h-sel) / <alpha-value>)",
                    "sel-fg": "rgb(var(--h-sel-fg) / <alpha-value>)",
                    "sel-line": "rgb(var(--h-sel-line) / <alpha-value>)",
                    cta: "rgb(var(--h-cta) / <alpha-value>)",
                    "cta-fg": "rgb(var(--h-cta-fg) / <alpha-value>)",
                },
                danger: token("danger"),
            },
            fontFamily: {
                sans: ["var(--font-sans)", ...defaultTheme.fontFamily.sans],
                serif: ["var(--font-serif)", ...defaultTheme.fontFamily.serif],
                mono: ["var(--font-mono)", ...defaultTheme.fontFamily.mono],
            },
            borderRadius: {
                // Шкала радиусов: radius/sm 6 = rounded-md, md 12 = rounded-xl,
                // lg 16 = rounded-2xl, xl 24 = rounded-3xl, 2xl 32 = rounded-panel, full = rounded-full
                panel: "2rem",
            },
            boxShadow: {
                "ds-xs": "0 1px 2px rgb(10 26 47 / 0.05)",
                "ds-sm": "0 4px 14px rgb(10 26 47 / 0.08)",
                "ds-md": "0 12px 36px rgb(10 26 47 / 0.06)",
                "ds-lg": "0 20px 40px rgb(10 26 47 / 0.12)",
            },
        },
    },
    plugins: [],
};

export default config;
