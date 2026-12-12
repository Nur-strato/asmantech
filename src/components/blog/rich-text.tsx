import { Fragment, type ReactNode } from "react";
import { Link } from "@/i18n/navigation";

/** Мини-разметка статей: **жирный** и [текст](/путь). Внутренние ссылки получают язык автоматически. */
export function RichText({ text }: { text: string }) {
    const parts: ReactNode[] = [];
    const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
    let last = 0;
    let m: RegExpExecArray | null;
    let i = 0;
    while ((m = re.exec(text))) {
        if (m.index > last) parts.push(<Fragment key={i++}>{text.slice(last, m.index)}</Fragment>);
        if (m[1]) {
            parts.push(
                <strong key={i++} className="font-semibold text-home-fg">
                    {m[1]}
                </strong>,
            );
        } else {
            const href = m[3];
            const cls = "font-medium text-home-fg underline decoration-home-line/30 underline-offset-4 transition-colors hover:decoration-home-fg";
            parts.push(
                href.startsWith("/") ? (
                    <Link key={i++} href={href} className={cls}>
                        {m[2]}
                    </Link>
                ) : (
                    <a key={i++} href={href} className={cls} target="_blank" rel="noopener noreferrer">
                        {m[2]}
                    </a>
                ),
            );
        }
        last = m.index + m[0].length;
    }
    if (last < text.length) parts.push(<Fragment key={i++}>{text.slice(last)}</Fragment>);
    return <>{parts}</>;
}

/** Текст без разметки — для meta description, JSON-LD, подсчёта слов */
export function plainText(text: string): string {
    return text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}
