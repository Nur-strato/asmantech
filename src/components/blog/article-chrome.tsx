"use client";

import { useEffect, useState } from "react";
import { Check, Link2, Send } from "lucide-react";

/** Тонкая полоса прогресса чтения вверху экрана */
export function ReadingProgress({ targetId }: { targetId: string }) {
    const [progress, setProgress] = useState(0);
    useEffect(() => {
        let raf = 0;
        const update = () => {
            raf = 0;
            const el = document.getElementById(targetId);
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const total = rect.height - window.innerHeight * 0.6;
            const passed = Math.min(Math.max(-rect.top + window.innerHeight * 0.2, 0), Math.max(total, 1));
            setProgress(total > 0 ? passed / total : 0);
        };
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update);
        };
        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            if (raf) cancelAnimationFrame(raf);
        };
    }, [targetId]);

    return (
        <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]">
            <div className="h-full origin-left bg-emerald-500 transition-transform duration-150 ease-out" style={{ transform: `scaleX(${progress})` }} />
        </div>
    );
}

/** Оглавление с подсветкой раздела, который сейчас читают */
export function TableOfContents({ items, title }: { items: { id: string; text: string }[]; title: string }) {
    const [active, setActive] = useState(items[0]?.id);
    useEffect(() => {
        const headings = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => Boolean(el));
        const io = new IntersectionObserver(
            (entries) => {
                const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
                if (visible[0]) setActive(visible[0].target.id);
            },
            { rootMargin: "-15% 0px -70% 0px" },
        );
        headings.forEach((h) => io.observe(h));
        return () => io.disconnect();
    }, [items]);

    return (
        <nav aria-label={title}>
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-home-subtle">{title}</p>
            <ol className="mt-4 space-y-1 border-l border-home-line/10">
                {items.map((item) => {
                    const isActive = item.id === active;
                    return (
                        <li key={item.id}>
                            <a
                                href={`#${item.id}`}
                                aria-current={isActive ? "location" : undefined}
                                className={`-ml-px block border-l-2 py-1.5 pl-4 text-[14.5px] leading-snug transition-colors ${
                                    isActive ? "border-home-fg font-medium text-home-fg" : "border-transparent text-home-muted hover:text-home-fg"
                                }`}
                            >
                                {item.text}
                            </a>
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}

/** Поделиться: Telegram, WhatsApp, копировать ссылку */
export function ShareButtons({ url, title, labels }: { url: string; title: string; labels: { share: string; copy: string; copied: string } }) {
    const [copied, setCopied] = useState(false);
    const enc = encodeURIComponent;
    const btn =
        "grid size-11 place-items-center rounded-full text-home-fg ring-1 ring-home-line/15 transition-colors hover:bg-home-fg hover:text-home-sheet focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-brand/70";
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            /* буфер обмена недоступен — ничего не делаем */
        }
    };
    return (
        <div>
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-home-subtle">{labels.share}</p>
            <div className="mt-4 flex items-center gap-2">
                <a className={btn} href={`https://t.me/share/url?url=${enc(url)}&text=${enc(title)}`} target="_blank" rel="noopener noreferrer" aria-label="Telegram">
                    <Send size={17} strokeWidth={2} aria-hidden="true" />
                </a>
                <a className={btn} href={`https://wa.me/?text=${enc(`${title} ${url}`)}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                        <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4C2.7 15.6 2.2 13.8 2.2 12 2.2 6.6 6.6 2.2 12 2.2S21.8 6.6 21.8 12 17.4 21.8 12 21.8zM12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6c1.8 1 3.8 1.5 5.8 1.5 6.6 0 12-5.4 12-12S18.6 0 12 0z" />
                    </svg>
                </a>
                <button type="button" onClick={copy} className={btn} aria-label={copied ? labels.copied : labels.copy}>
                    {copied ? <Check size={17} strokeWidth={2.4} aria-hidden="true" /> : <Link2 size={17} strokeWidth={2} aria-hidden="true" />}
                </button>
                <span role="status" className="ml-2 text-[13px] text-home-muted">
                    {copied ? labels.copied : ""}
                </span>
            </div>
        </div>
    );
}
