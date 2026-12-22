import { ArrowRight } from "lucide-react";
import type { BlogBlock } from "@/data/blog";
import { RichText } from "./rich-text";

/**
 * Тело статьи. Стиль — как у всего сайта: чёрно-белый, без цветных акцентов и декоративных иконок.
 * Цвета — токены home-* (светлая и тёмная тема).
 */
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
                    case "list":
                        return b.ordered ? (
                            <ol key={i} className="space-y-4">
                                {b.items.map((item, j) => (
                                    <li key={j} className="flex gap-4">
                                        <span className="w-6 shrink-0 font-semibold tabular-nums text-home-fg">{j + 1}.</span>
                                        <span className="text-pretty">
                                            <RichText text={item} />
                                        </span>
                                    </li>
                                ))}
                            </ol>
                        ) : (
                            <ul key={i} className="space-y-3">
                                {b.items.map((item, j) => (
                                    <li key={j} className="flex gap-4">
                                        <span aria-hidden="true" className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-home-fg" />
                                        <span className="text-pretty">
                                            <RichText text={item} />
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        );
                    case "table":
                        return (
                            <figure key={i} className="!my-10">
                                <div className="overflow-x-auto rounded-[22px] ring-1 ring-home-line/10">
                                    {/* До 3 столбцов таблица умещается на телефоне целиком; от 4 — прокручивается вбок */}
                                    <table
                                        className={`w-full border-collapse text-left leading-snug sm:text-[16px] ${
                                            b.head.length > 3
                                                ? "min-w-[560px] text-[15px]"
                                                : "text-[14px] max-sm:[&_td]:px-3 max-sm:[&_th]:px-3"
                                        }`}
                                    >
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
                    case "callout":
                        return (
                            <aside key={i} className="!my-10 border-l-2 border-home-fg pl-5 sm:pl-6">
                                {b.title && <p className="font-semibold text-home-fg">{b.title}</p>}
                                <p className={b.title ? "mt-1" : ""}>
                                    <RichText text={b.text} />
                                </p>
                            </aside>
                        );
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
                            <figure key={i} className="!my-10 rounded-[22px] bg-home-raised p-6 ring-1 ring-home-line/10 sm:p-8">
                                <div className="flex flex-wrap items-end gap-x-8 gap-y-4">
                                    <div>
                                        <span className="block text-[14px] text-home-muted">{b.before.label}</span>
                                        <span className="mt-1 block text-[48px] font-semibold leading-none tracking-[-0.05em] text-home-muted tabular-nums sm:text-[60px]">
                                            {b.before.value}
                                        </span>
                                    </div>
                                    <ArrowRight size={32} strokeWidth={1.6} aria-hidden="true" className="mb-2 text-home-subtle" />
                                    <div>
                                        <span className="block text-[14px] text-home-fg">{b.after.label}</span>
                                        <span className="mt-1 block text-[48px] font-semibold leading-none tracking-[-0.05em] text-home-fg tabular-nums sm:text-[60px]">
                                            {b.after.value}
                                        </span>
                                    </div>
                                </div>
                                <figcaption className="mt-5 text-[14px] leading-relaxed text-home-muted">{b.caption}</figcaption>
                            </figure>
                        );
                }
            })}
        </div>
    );
}
