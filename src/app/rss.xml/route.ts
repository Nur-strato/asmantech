import { BLOG_BASE, BLOG_POSTS } from "@/data/blog";
import { BRAND, localizedUrl, SITE_URL } from "@/lib/seo";

/** RSS-лента блога (русская версия): /rss.xml. Собирается при сборке. */
export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
    const blogUrl = localizedUrl("ru", BLOG_BASE);
    const items = BLOG_POSTS.map((post) => {
        const url = localizedUrl("ru", `${BLOG_BASE}/${post.slug}`);
        const copy = post.locales.ru;
        return `    <item>
      <title>${esc(copy.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(`${post.date}T09:00:00+06:00`).toUTCString()}</pubDate>
      <description>${esc(copy.description)}</description>
    </item>`;
    }).join("\n");

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(`Блог ${BRAND.name}`)}</title>
    <link>${blogUrl}</link>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Цены, сроки, скорость сайтов и выбор решений. Коротко и с цифрами.</description>
    <language>ru</language>
${items}
  </channel>
</rss>
`;
    return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
