import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getRouteMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { RouteJsonLd } from "@/components/seo/json-ld";
import { ThreeServicePage } from "../three-service";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    return getRouteMetadata("solutions-3d-product", locale);
}

/* /solutions/3d-design/product-visualization — контент услуги в ../three-data.ts */
export default async function Page({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    return (
        <>
            <RouteJsonLd routeKey="solutions-3d-product" locale={locale} />
            <Breadcrumbs routeKey="solutions-3d-product" locale={locale} />
            <ThreeServicePage slug="product-visualization" />
        </>
    );
}
