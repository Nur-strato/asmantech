import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMessages, setRequestLocale } from "next-intl/server";
import { PROJECTS, findProject, type ProjectCategory } from "@/data/projects";
import { translate } from "@/i18n/tr";
import { ALL_LOCALES, BRAND, buildPageMetadata, normalizeLocale, unpackTrDict } from "@/lib/seo";
import { ProjectJsonLd } from "@/components/seo/json-ld";
import { ProjectRelatedPosts } from "@/components/seo/service-related";
import { ProjectView } from "./project-view";
import { TrScope } from "@/i18n/tr-scope";

/* /projects/<slug>: полноценная видимая страница кейса (задача, решение, результат, стек)
   + встроенный Interactive Demo и кнопка полноэкранного режима. Проекты — src/data/projects.ts */

type Props = { params: Promise<{ locale: string; slug: string }> };

const CATEGORY_LABEL: Record<"ru" | "en" | "kg", Record<ProjectCategory, string>> = {
    ru: { websites: "веб-кейс", applications: "кейс приложения", branding: "брендинг" },
    en: { websites: "Web Case", applications: "App Case", branding: "Branding" },
    kg: { websites: "Веб-кейс", applications: "Тиркеме кейси", branding: "Брендинг" },
};

export function generateStaticParams() {
    return PROJECTS.map((p) => ({ slug: p.slug }));
}

function localizedProjectTitle(locale: "ru" | "en" | "kg", title: string, typeText: string, category: ProjectCategory): string {
    const base = `${title} — ${typeText}`;
    if (locale === "ru") {
        return base.length <= 47 ? base : `${title} — ${CATEGORY_LABEL.ru[category]}`;
    }
    const tagged = `${base} (${CATEGORY_LABEL[locale][category]})`;
    if (tagged.length <= 47) return tagged;
    if (base.length <= 47 && locale === "en") return base;
    return `${title} — ${CATEGORY_LABEL[locale][category]}`;
}

function localizedProjectDescription(
    locale: "ru" | "en" | "kg",
    title: string,
    summaryText: string
): string {
    const clean = summaryText.trim();
    if (clean.length >= 115 && clean.length <= 158) return clean;
    const suffix =
        locale === "en"
            ? "Case study & live demo by Asman Tech."
            : locale === "kg"
              ? "Asman Tech IT-студиясынын кейси жана интерактивдүү демосу."
              : "Кейс и интерактивное демо от Asman Tech.";
    const combined = clean.length < 115 ? `${clean} ${suffix}` : clean;
    return combined.length > 158 ? `${combined.slice(0, 155)}...` : combined;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug, locale: rawLocale } = await params;
    const locale = normalizeLocale(rawLocale);
    const p = findProject(slug);
    if (!p) return {};

    setRequestLocale(locale);
    const dict = unpackTrDict((await getMessages({ locale })).Tr);
    const tr = (value: string) => translate(dict, value) as string;
    const typeText = tr(p.type);
    const summaryText = tr(p.summary);
    const title = localizedProjectTitle(locale, p.title, typeText, p.category);
    const description = localizedProjectDescription(locale, p.title, summaryText);

    const hasLocalCover = p.cover.startsWith("/");
    const imageWidth = hasLocalCover ? 2000 : 1200;
    const imageHeight = hasLocalCover ? (p.slug === "allquiz" ? 1800 : 1700) : 630;

    return buildPageMetadata({
        locale,
        path: `/projects/${p.slug}`,
        title,
        description,
        keywords: [p.title, typeText, ...p.services.map(tr), "Asman Tech"],
        image: hasLocalCover ? p.cover : BRAND.ogImage,
        imageWidth,
        imageHeight,
        imageAlt: `${p.title} — ${typeText} | ${BRAND.name}`,
        ogType: "article",
        indexedLocales: ALL_LOCALES,
    });
}

export default async function Page({ params }: Props) {
    const { slug, locale: rawLocale } = await params;
    const locale = normalizeLocale(rawLocale);
    setRequestLocale(locale);

    const p = findProject(slug);
    if (!p) notFound();

    const dict = unpackTrDict((await getMessages({ locale })).Tr);
    const tr = (value: string) => translate(dict, value) as string;
    const typeText = tr(p.type);
    const summaryText = tr(p.summary);
    const description = localizedProjectDescription(locale, p.title, summaryText);

    return (
        <TrScope route="projects/[slug]">
            <ProjectJsonLd
                locale={locale}
                slug={p.slug}
                title={p.title}
                description={description}
                image={p.cover.startsWith("/") ? p.cover : BRAND.ogImage}
                category={typeText}
                year={p.year}
                externalUrl={p.link}
            />
            <ProjectView slug={slug} />
            <ProjectRelatedPosts serviceHref={p.relatedServiceHref} locale={locale} />
        </TrScope>
    );
}
