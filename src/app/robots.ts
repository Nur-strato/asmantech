import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                // /_next/ НЕ закрываем — Googlebot нужны JS/CSS-чанки для рендеринга.
                // /embed/ и /projects/*/demo/ не закрываем в robots.txt, чтобы робот увидел заголовок X-Robots-Tag: noindex, nofollow.
                disallow: ["/api/", "/admin", "/archive"],
            },
        ],
        sitemap: `${SITE_URL}/sitemap.xml`,
        host: SITE_URL,
    };
}
