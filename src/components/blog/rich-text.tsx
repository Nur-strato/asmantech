import { Fragment, type ReactNode } from "react";
import { Link } from "@/i18n/navigation";

/** Мини-разметка статей: **жирный**, `код` и [текст](/путь). Внутренние ссылки получают язык автоматически. */
export function RichText({ text }: { text: string }) {
    const parts: ReactNode[] = [];
    const re = /\*\*(.+?)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)/g;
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
        } else if (m[2]) {
            parts.push(
                <code key={i++} className="rounded-md bg-home-raised px-1.5 py-0.5 font-mono text-[0.9em] text-home-fg ring-1 ring-home-line/10">
                    {m[2]}
                </code>,
            );
        } else {
            const href = m[4];
            const cls = "font-medium text-home-fg underline decoration-home-line/30 underline-offset-4 transition-colors hover:decoration-home-fg";
            parts.push(
                href.startsWith("/") ? (
                    <Link key={i++} href={href} className={cls}>
                        {m[3]}
                    </Link>
                ) : (
                    <a key={i++} href={href} className={cls} target="_blank" rel="noopener noreferrer">
                        {m[3]}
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
    return text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}
