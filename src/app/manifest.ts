import type { MetadataRoute } from "next";
import { BRAND } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: `${BRAND.name} — IT & Product Studio`,
        short_name: BRAND.name,
        description: "Разработка сайтов, мобильных приложений, AI-чатботов, 3D-визуализации и SEO-продвижение.",
        start_url: "/",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#0A0A0A",
        icons: [
            {
                src: "/icon.png",
                sizes: "512x512",
                type: "image/png",
            },
        ],
    };
}
