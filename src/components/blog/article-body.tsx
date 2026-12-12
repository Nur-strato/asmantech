import { ArrowRight, CircleAlert, Info, Sparkles } from "lucide-react";
import type { BlogBlock } from "@/data/blog";
import { RichText } from "./rich-text";

const CALLOUT = {
    info: { icon: Info, cls: "bg-home-raised ring-home-line/10", iconCls: "text-home-fg" },
    warn: { icon: CircleAlert, cls: "bg-amber-500/[0.08] ring-amber-500/25", iconCls: "text-amber-500" },
    good: { icon: Sparkles, cls: "bg-emerald-500/[0.08] ring-emerald-500/25", iconCls: "text-emerald-600" },
} as const;

/** Тело статьи: каждый тип блока со своей вёрсткой. Цвета — токены home-* (светлая и тёмная тема). */
export function ArticleBody({ blocks }: { blocks: BlogBlock[] }) {
    return (
        <div className="space-y-7 text-[17px] leading-[1.75] text-home-fg/80 sm:text-[18px]">
            {blocks.map((b, i) => {
                switch (b.type) {
                    case "p":
                        return (
                            <p key={i} className="text-pretty">
                                <RichText text={b.text} />
                            </p>
                        );
                    case "h2":
                        return (
                            <h2
                                key={i}
                                id={b.id}
                                className="!mt-14 scroll-mt-28 text-balance text-[28px] font-semibold leading-[1.1] tracking-[-0.035em] text-home-fg sm:text-[34px]"
                            >
                                {b.text}
                            </h2>
                        );
                    case "list": {
                        const Tag = b.ordered ? "ol" : "ul";
                        return (
                            <Tag key={i} className="space-y-3.5">
                                {b.items.map((item, j) => (
                                    <li key={j} className="flex gap-4">
                                        {b.ordered ? (
                                            <span className="mt-[3px] grid size-7 shrink-0 place-items-center rounded-full bg-home-fg font-mono text-[13px] font-semibold text-home-sheet">
                                                {j + 1}
                                            </span>
                                        ) : (
                                            <ArrowRight size={18} strokeWidth={2.2} aria-hidden="true" className="mt-[6px] shrink-0 text-home-fg" />
                                        )}
                                        <span className="text-pretty">
                                            <RichText text={item} />
                                        </span>
                                    </li>
                                ))}
                            </Tag>
                        );
                    }
                    case "table":
                        return (
                            <figure key={i} className="!my-10">
                                <div className="overflow-x-auto rounded-[22px] ring-1 ring-home-line/10">
                                    <table className="w-full min-w-[560px] border-collapse text-left text-[15px] leading-snug sm:text-[16px]">
                                        <thead>
                                            <tr className="bg-home-raised">
                                                {b.head.map((h, j) => (
                                                    <th key={j} scope="col" className="px-5 py-4 font-semibold text-home-fg">
                                                        {h}
                                                    </th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {b.rows.map((row, r) => (
                                                <tr key={r} className="border-t border-home-line/10">
                                                    {row.map((cell, c) => (
                                                        <td key={c} className={`px-5 py-4 align-top ${c === 0 ? "text-home-fg" : "text-home-fg/75"}`}>
                                                            <RichText text={cell} />
                                                        </td>
                                                    ))}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                {b.caption && <figcaption className="mt-3 text-[14px] leading-relaxed text-home-muted">{b.caption}</figcaption>}
                            </figure>
                        );
                    case "callout": {
                        const c = CALLOUT[b.tone];
                        const Icon = c.icon;
                        return (
                            <aside key={i} className={`!my-10 flex gap-4 rounded-[22px] p-5 ring-1 sm:p-6 ${c.cls}`}>
                                <Icon size={22} strokeWidth={2} aria-hidden="true" className={`mt-0.5 shrink-0 ${c.iconCls}`} />
                                <div>
                                    {b.title && <p className="font-semibold text-home-fg">{b.title}</p>}
                                    <p className="mt-1 text-[16px] leading-relaxed sm:text-[17px]">
                                        <RichText text={b.text} />
                                    </p>
                                </div>
                            </aside>
                        );
                    }
                    case "stats":
                        return (
                            <ul key={i} className="!my-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
                                {b.items.map((s, j) => (
                                    <li key={j} className="rounded-[22px] bg-home-raised p-5 ring-1 ring-home-line/10 sm:p-6">
                                        <span className="block text-[34px] font-semibold leading-none tracking-[-0.04em] text-home-fg tabular-nums sm:text-[40px]">
                                            {s.value}
                                        </span>
                                        <span className="mt-3 block text-[15px] leading-snug text-home-muted">{s.label}</span>
                                    </li>
                                ))}
                            </ul>
                        );
                    case "compare":
                        return (
                            <figure key={i} className="!my-10 overflow-hidden rounded-[26px] bg-neutral-950 p-6 text-white ring-1 ring-white/10 sm:p-8">
                                <div className="flex flex-wrap items-end gap-x-8 gap-y-4">
                                    <div>
                                        <span className="block font-mono text-[12px] uppercase tracking-[0.18em] text-neutral-500">{b.before.label}</span>
                                        <span className="mt-2 block text-[52px] font-semibold leading-none tracking-[-0.05em] text-neutral-500 line-through decoration-2 tabular-nums sm:text-[68px]">
                                            {b.before.value}
                                        </span>
                                    </div>
                                    <ArrowRight size={36} strokeWidth={1.6} aria-hidden="true" className="mb-2 text-neutral-500" />
                                    <div>
                                        <span className="block font-mono text-[12px] uppercase tracking-[0.18em] text-emerald-400">{b.after.label}</span>
                                        <span className="mt-2 block text-[52px] font-semibold leading-none tracking-[-0.05em] text-white tabular-nums sm:text-[68px]">
                                            {b.after.value}
                                        </span>
                                    </div>
                                </div>
                                <figcaption className="mt-5 text-[14px] leading-relaxed text-neutral-400">{b.caption}</figcaption>
                            </figure>
                        );
                }
            })}
        </div>
    );
}
