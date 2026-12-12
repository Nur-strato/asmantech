import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
    poweredByHeader: false,
    images: {
        formats: ["image/avif", "image/webp"],
        remotePatterns: [
            {
                protocol: "https",
                hostname: "images.unsplash.com",
            },
        ],
    },
    // Русский живёт без префикса. Иначе next-intl отвечает на /ru временным 307 — делаем постоянный 308,
    // чтобы поисковики склеили /ru/... с основными адресами.
    async redirects() {
        return [
            { source: "/ru", destination: "/", permanent: true },
            { source: "/ru/:path*", destination: "/:path*", permanent: true },
        ];
    },
    async headers() {
        const securityHeaders = [
            { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
            { key: "X-Content-Type-Options", value: "nosniff" },
            { key: "X-Frame-Options", value: "SAMEORIGIN" },
            { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
            { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
            { key: "X-DNS-Prefetch-Control", value: "on" },
        ];
        const noIndexHeaders = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
        return [
            { source: "/(.*)", headers: securityHeaders },
            { source: "/projects/:slug/demo/:path*", headers: noIndexHeaders },
            { source: "/embed/:path*", headers: noIndexHeaders },
            { source: "/admin/:path*", headers: noIndexHeaders },
            { source: "/admin", headers: noIndexHeaders },
            { source: "/archive/:path*", headers: noIndexHeaders },
            { source: "/archive", headers: noIndexHeaders },
            { source: "/api/:path*", headers: noIndexHeaders },
        ];
    },
};

export default withNextIntl(nextConfig);
