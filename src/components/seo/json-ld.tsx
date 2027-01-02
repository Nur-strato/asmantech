import type { Locale } from "@/i18n/routing";
import {
    BRAND,
    LOCALE_SEO,
    SEO_ROUTES,
    SITE_URL,
    getRouteBreadcrumbs,
    getRouteServiceInfo,
    localizedUrl,
    normalizeLocale,
    type BreadcrumbItem,
    type StaticRouteKey,
} from "@/lib/seo";
import { TEAM, alternateNames, displayName, hasProfile, profilePath, text, type TeamMember } from "@/data/team";

const ORG_ID = `${SITE_URL}/#organization`;
/** Постоянный @id человека: его личная страница /career/team/<slug> */
const personId = (slug: string) => `${SITE_URL}/career/team/${slug}#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const AREA_SERVED = [
    { "@type": "City", name: "Bishkek" },
    { "@type": "City", name: "Osh" },
    { "@type": "City", name: "Jalal-Abad" },
    { "@type": "City", name: "Karakol" },
    { "@type": "Country", name: "Kyrgyzstan" },
];

const OFFER_CATALOG_KEYS = [
    "solutions-web-dev",
    "solutions-mobile-apps",
    "solutions-3d-design",
    "solutions-seo-opt",
    "solutions-ai-chatbots",
    "solutions-security-audit",
] as const;

function serializeJsonLd(data: unknown): string {
    return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function JsonLdScript({ data }: { data: Record<string, unknown> }) {
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}

/**
 * Базовый граф Schema.org для всего сайта: Organization + WebSite.
 * Все дочерние сущности (WebPage, BreadcrumbList, Service, CreativeWork) ссылаются сюда через @id.
 */
export function SiteJsonLd({ locale: rawLocale }: { locale: string }) {
    const locale = normalizeLocale(rawLocale);
    const homeCopy = SEO_ROUTES.home.locales[locale];

    const graph = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": ["Organization", "ProfessionalService"],
                "@id": ORG_ID,
                name: BRAND.name,
                alternateName: ["AsmanTech", "Asman Tech IT", "Asman Tech Бишкек"],
                legalName: BRAND.legalName,
                url: SITE_URL,
                logo: {
                    "@type": "ImageObject",
                    url: `${SITE_URL}${BRAND.logo}`,
                    width: 512,
                    height: 512,
                },
                image: `${SITE_URL}${BRAND.ogImage}`,
                description: homeCopy.description,
                telephone: BRAND.phone,
                email: BRAND.email,
                priceRange: "$$",
                currenciesAccepted: "KGS",
                address: {
                    "@type": "PostalAddress",
                    addressLocality: BRAND.city,
                    addressRegion: "Bishkek",
                    addressCountry: BRAND.country,
                },
                geo: {
                    "@type": "GeoCoordinates",
                    latitude: 42.8746,
                    longitude: 74.5698,
                },
                contactPoint: [
                    {
                        "@type": "ContactPoint",
                        telephone: BRAND.phone,
                        email: BRAND.email,
                        contactType: "sales",
                        availableLanguage: ["Russian", "Kyrgyz", "English"],
                        areaServed: ["KG"],
                    },
                ],
                areaServed: AREA_SERVED,
                knowsAbout: [
                    "Web Development",
                    "Next.js & React",
                    "Mobile App Development (iOS & Android)",
                    "3D WebGL & Three.js Visualization",
                    "SEO & Search Promotion",
                    "AI Chatbots & Business Automation",
                    "Security & Code Audits (OWASP Top 10)",
                ],
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: SEO_ROUTES.solutions.locales[locale].crumb,
                    itemListElement: OFFER_CATALOG_KEYS.map((key) => {
                        const entry = SEO_ROUTES[key];
                        const targetLocale = entry.indexedLocales.includes(locale) ? locale : "ru";
                        return {
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: entry.locales[locale].crumb,
                                url: localizedUrl(targetLocale, entry.path),
                            },
                        };
                    }),
                },
                sameAs: [BRAND.telegram, BRAND.instagram, BRAND.twogis],
                founder: TEAM.filter((m) => m.founder).map((m) =>
                    hasProfile(m) ? { "@type": "Person", "@id": personId(m.slug), name: m.name } : { "@type": "Person", name: m.name }
                ),
            },
            {
                "@type": "WebSite",
                "@id": WEBSITE_ID,
                url: SITE_URL,
                name: BRAND.name,
                // Google использует name/alternateName для «названия сайта» в выдаче
                alternateName: ["AsmanTech", "asmantech.kg", "asmantech.com"],
                description: homeCopy.description,
                inLanguage: ["ru", "en", "ky"],
                publisher: { "@id": ORG_ID },
            },
        ],
    };

    return <JsonLdScript data={graph} />;
}

export function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
    if (items.length === 0) return null;
    const data = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: item.name,
            item: item.url,
        })),
    };
    return <JsonLdScript data={data} />;
}

/** Текущая акция −50% (синхронизирована с src/components/ui/promo-price.tsx) */
const PROMO_ACTIVE = true;
const PROMO_MULTIPLIER = 0.5;
const PROMO_VALID_UNTIL = "2027-01-31";

function buildServiceOffer(
    url: string,
    priceKgs: number,
    priceUnit: "flat" | "from" | "monthly" | "per_sqm" = "flat",
    promoDiscount = true
) {
    const applyPromo = PROMO_ACTIVE && promoDiscount;
    const effectivePrice = applyPromo ? Math.round(priceKgs * PROMO_MULTIPLIER) : priceKgs;
    const validUntil = applyPromo ? { priceValidUntil: PROMO_VALID_UNTIL } : {};

    if (priceUnit === "monthly") {
        return {
            "@type": "Offer",
            url,
            availability: "https://schema.org/InStock",
            ...validUntil,
            priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: String(effectivePrice),
                priceCurrency: "KGS",
                unitCode: "MON",
                referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
            },
        };
    }
    if (priceUnit === "per_sqm") {
        return {
            "@type": "Offer",
            url,
            availability: "https://schema.org/InStock",
            ...validUntil,
            priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: String(effectivePrice),
                priceCurrency: "KGS",
                unitCode: "MTK",
                referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MTK" },
            },
        };
    }
    if (priceUnit === "from") {
        return {
            "@type": "Offer",
            url,
            availability: "https://schema.org/InStock",
            ...validUntil,
            priceSpecification: {
                "@type": "PriceSpecification",
                minPrice: String(effectivePrice),
                priceCurrency: "KGS",
            },
        };
    }
    return {
        "@type": "Offer",
        price: String(effectivePrice),
        priceCurrency: "KGS",
        availability: "https://schema.org/InStock",
        ...validUntil,
        url,
    };
}

export function RouteJsonLd({
    routeKey,
    locale: rawLocale,
    pageType = "WebPage",
}: {
    routeKey: StaticRouteKey;
    locale: string;
    pageType?: "CollectionPage" | "ContactPage" | "AboutPage" | "WebPage";
}) {
    const locale = normalizeLocale(rawLocale);
    const entry = SEO_ROUTES[routeKey];
    const copy = entry.locales[locale];
    const url = localizedUrl(locale, entry.path);
    const inLanguage = LOCALE_SEO[locale].inLanguage;
    const breadcrumbs = getRouteBreadcrumbs(routeKey, locale);

    const breadcrumbId = `${url}#breadcrumb`;
    const serviceId = `${url}#service`;
    const webPageId = `${url}#webpage`;

    const nodes: Record<string, unknown>[] = [];
    const hasBreadcrumbs = breadcrumbs.length > 1;
    const hasService = "serviceCategory" in entry && Boolean(entry.serviceCategory);

    if (hasBreadcrumbs) {
        nodes.push({
            "@type": "BreadcrumbList",
            "@id": breadcrumbId,
            itemListElement: breadcrumbs.map((item, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                name: item.name,
                item: item.url,
            })),
        });
    }

    if (hasService) {
        const svc = getRouteServiceInfo(routeKey, locale);
        nodes.push({
            "@type": "Service",
            "@id": serviceId,
            name: svc.name,
            serviceType: svc.serviceType,
            description: svc.description,
            url: svc.url,
            provider: { "@id": ORG_ID },
            areaServed: AREA_SERVED,
            ...(svc.startingPriceKgs
                ? { offers: buildServiceOffer(svc.url, svc.startingPriceKgs, svc.priceUnit, svc.promoDiscount) }
                : {}),
        });
    }

    nodes.push({
        "@type": pageType,
        "@id": webPageId,
        name: copy.title,
        description: copy.description,
        url,
        inLanguage,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        ...(hasBreadcrumbs ? { breadcrumb: { "@id": breadcrumbId } } : {}),
        ...(hasService ? { mainEntity: { "@id": serviceId } } : {}),
    });

    return (
        <JsonLdScript
            data={{
                "@context": "https://schema.org",
                "@graph": nodes,
            }}
        />
    );
}

export function FaqJsonLd({ items }: { items: { q: string; a: string }[] }) {
    if (!items || items.length === 0) return null;
    const data = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
                "@type": "Answer",
                text: item.a,
            },
        })),
    };
    return <JsonLdScript data={data} />;
}

export function ProjectJsonLd({
    locale: rawLocale,
    slug,
    title,
    description,
    image,
    category,
    year,
    externalUrl,
}: {
    locale: string;
    slug: string;
    title: string;
    description: string;
    image: string;
    category: string;
    year?: string;
    externalUrl?: string;
}) {
    const locale = normalizeLocale(rawLocale);
    const url = localizedUrl(locale, `/projects/${slug}`);
    const imageUrl = image.startsWith("http") ? image : `${SITE_URL}${image}`;
    const breadcrumbId = `${url}#breadcrumb`;
    const workId = `${url}#work`;

    const breadcrumbs: BreadcrumbItem[] = [
        { name: SEO_ROUTES.home.locales[locale].crumb, url: localizedUrl(locale, "/") },
        { name: SEO_ROUTES.projects.locales[locale].crumb, url: localizedUrl(locale, "/projects") },
        { name: title, url },
    ];

    const data = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "BreadcrumbList",
                "@id": breadcrumbId,
                itemListElement: breadcrumbs.map((item, idx) => ({
                    "@type": "ListItem",
                    position: idx + 1,
                    name: item.name,
                    item: item.url,
                })),
            },
            {
                "@type": "CreativeWork",
                "@id": workId,
                name: title,
                genre: category,
                description,
                url,
                image: imageUrl,
                inLanguage: LOCALE_SEO[locale].inLanguage,
                ...(year ? { dateCreated: year } : {}),
                ...(externalUrl ? { sameAs: externalUrl } : {}),
                creator: { "@id": ORG_ID },
                publisher: { "@id": ORG_ID },
            },
            {
                "@type": "WebPage",
                "@id": `${url}#webpage`,
                name: title,
                description,
                url,
                inLanguage: LOCALE_SEO[locale].inLanguage,
                isPartOf: { "@id": WEBSITE_ID },
                breadcrumb: { "@id": breadcrumbId },
                mainEntity: { "@id": workId },
            },
        ],
    };

    return <JsonLdScript data={data} />;
}

export function PartnerJsonLd({
    locale: rawLocale,
    slug,
    name,
    description,
    websiteUrl,
}: {
    locale: string;
    slug: string;
    name: string;
    description: string;
    websiteUrl: string;
}) {
    const locale = normalizeLocale(rawLocale);
    const url = localizedUrl(locale, `/partners/${slug}`);
    const breadcrumbs: BreadcrumbItem[] = [
        { name: SEO_ROUTES.home.locales[locale].crumb, url: localizedUrl(locale, "/") },
        { name, url },
    ];

    const data = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "BreadcrumbList",
                itemListElement: breadcrumbs.map((item, idx) => ({
                    "@type": "ListItem",
                    position: idx + 1,
                    name: item.name,
                    item: item.url,
                })),
            },
            {
                "@type": "WebPage",
                name,
                description,
                url,
                inLanguage: LOCALE_SEO[locale].inLanguage,
                isPartOf: { "@id": WEBSITE_ID },
                about: {
                    "@type": "Organization",
                    name,
                    url: websiteUrl,
                },
            },
        ],
    };

    return <JsonLdScript data={data} />;
}

export function ItemListJsonLd({
    name,
    items,
}: {
    name: string;
    items: { name: string; url: string; image?: string }[];
}) {
    if (items.length === 0) return null;
    const data = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name,
        numberOfItems: items.length,
        itemListElement: items.map((item, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: item.name,
            url: item.url,
            ...(item.image
                ? { image: item.image.startsWith("http") ? item.image : `${SITE_URL}${item.image}` }
                : {}),
        })),
    };
    return <JsonLdScript data={data} />;
}

/** Статья блога: BlogPosting + хлебные крошки (Главная → Карьера → Блог → статья) */
export function BlogPostingJsonLd({
    locale: rawLocale,
    path,
    title,
    description,
    image,
    datePublished,
    dateModified,
    wordCount,
}: {
    locale: string;
    path: string;
    title: string;
    description: string;
    image: string;
    datePublished: string;
    dateModified: string;
    wordCount: number;
}) {
    const locale = normalizeLocale(rawLocale);
    const url = localizedUrl(locale, path);
    const crumbs = [...getRouteBreadcrumbs("career-blog", locale), { name: title, url }];
    const data = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "BreadcrumbList",
                "@id": `${url}#breadcrumb`,
                itemListElement: crumbs.map((item, idx) => ({ "@type": "ListItem", position: idx + 1, name: item.name, item: item.url })),
            },
            {
                "@type": "WebPage",
                "@id": `${url}#webpage`,
                url,
                name: title,
                description,
                inLanguage: LOCALE_SEO[locale].inLanguage,
                isPartOf: { "@id": WEBSITE_ID },
                breadcrumb: { "@id": `${url}#breadcrumb` },
                mainEntity: { "@id": `${url}#article` },
            },
            {
                "@type": "BlogPosting",
                "@id": `${url}#article`,
                headline: title,
                description,
                url,
                mainEntityOfPage: { "@id": `${url}#webpage` },
                image: image.startsWith("http") ? image : `${SITE_URL}${image}`,
                datePublished,
                dateModified,
                inLanguage: LOCALE_SEO[locale].inLanguage,
                wordCount,
                author: { "@id": ORG_ID },
                publisher: { "@id": ORG_ID },
                isPartOf: { "@type": "Blog", "@id": `${localizedUrl(locale, "/career/blog")}#blog`, name: SEO_ROUTES["career-blog"].locales[locale].title },
            },
        ],
    };
    return <JsonLdScript data={data} />;
}

/** Person для Schema.org. `full` — со всем, что есть в профиле (для личной страницы) */
function personNode(m: TeamMember, locale: Locale, full = false) {
    const abs = (src: string) => (src.startsWith("http") ? src : `${SITE_URL}${src}`);
    return {
        "@type": "Person",
        "@id": personId(m.slug),
        name: m.name,
        alternateName: alternateNames(m),
        jobTitle: m.jobTitle,
        url: localizedUrl(locale, profilePath(m)),
        worksFor: m.organizations?.length
            ? [{ "@id": ORG_ID }, ...m.organizations.map((name) => ({ "@type": "Organization", name }))]
            : { "@id": ORG_ID },
        ...(m.phone ? { telephone: m.phone } : {}),
        ...(m.sameAs && m.sameAs.length > 0 ? { sameAs: m.sameAs } : {}),
        ...(full && m.photo ? { image: abs(m.photo) } : {}),
        ...(full && m.bio ? { description: m.bio[locale] } : {}),
        ...(full && m.education?.length
            ? { alumniOf: m.education.map((e) => ({ "@type": "EducationalOrganization", name: text(e.school, locale), ...(e.url ? { url: e.url } : {}) })) }
            : {}),
        ...(full && m.courses?.length
            ? {
                  hasCredential: m.courses.map((c) => ({
                      "@type": "EducationalOccupationalCredential",
                      name: text(c.title, locale),
                      ...(c.provider ? { recognizedBy: { "@type": "Organization", name: c.provider } } : {}),
                      ...(c.url ? { url: c.url } : {}),
                  })),
              }
            : {}),
        ...(full && m.achievements?.length ? { award: m.achievements.map((a) => text(a.title, locale)) } : {}),
        ...(full && m.skills?.length ? { knowsAbout: m.skills } : {}),
    };
}

/** Команда (блок Developers на /career): Person для каждого — так поисковики связывают имя человека с Asman Tech */
export function TeamJsonLd({ locale: rawLocale }: { locale: string }) {
    const locale = normalizeLocale(rawLocale);
    const data = { "@context": "https://schema.org", "@graph": TEAM.map((m) => personNode(m, locale)) };
    return <JsonLdScript data={data} />;
}

/** Личная страница: ProfilePage + Person + хлебные крошки (Главная → Карьера → имя) */
export function ProfilePageJsonLd({ member, locale: rawLocale }: { member: TeamMember; locale: string }) {
    const locale = normalizeLocale(rawLocale);
    const url = localizedUrl(locale, profilePath(member));
    const name = displayName(member, locale);
    const crumbs = [...getRouteBreadcrumbs("career", locale), { name, url }];
    const data = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "BreadcrumbList",
                "@id": `${url}#breadcrumb`,
                itemListElement: crumbs.map((item, idx) => ({ "@type": "ListItem", position: idx + 1, name: item.name, item: item.url })),
            },
            {
                "@type": "ProfilePage",
                "@id": url,
                url,
                name,
                inLanguage: LOCALE_SEO[locale].inLanguage,
                isPartOf: { "@id": WEBSITE_ID },
                breadcrumb: { "@id": `${url}#breadcrumb` },
                mainEntity: personNode(member, locale, hasProfile(member)),
            },
        ],
    };
    return <JsonLdScript data={data} />;
}
