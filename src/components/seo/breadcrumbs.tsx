import { Link } from "@/i18n/navigation";
import { SEO_ROUTES, normalizeLocale, type StaticRouteKey } from "@/lib/seo";

/**
 * Видимые хлебные крошки для внутренних страниц — 1-в-1 совпадают с BreadcrumbList JSON-LD.
 * Использует CSS-переменные --h-muted / --h-fg, поэтому автоматически адаптируется к светлым и тёмным страницам.
 */
export function Breadcrumbs({
    routeKey,
    locale: rawLocale,
    className = "relative z-10 mx-auto w-full max-w-[1412px] px-5 pt-24 -mb-16 sm:px-8 sm:pt-28 sm:-mb-20 lg:px-10",
}: {
    routeKey: StaticRouteKey;
    locale: string;
    className?: string;
}) {
    const locale = normalizeLocale(rawLocale);
    const chain: StaticRouteKey[] = [];
    let current: StaticRouteKey | undefined = routeKey;

    while (current) {
        chain.unshift(current);
        const entry: (typeof SEO_ROUTES)[StaticRouteKey] = SEO_ROUTES[current];
        current = "parent" in entry ? (entry.parent as StaticRouteKey) : undefined;
    }

    if (chain.length <= 1) return null;

    return (
        <nav aria-label="Breadcrumb" className={className}>
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-home-muted sm:text-[14px]">
                {chain.map((key, idx) => {
                    const entry = SEO_ROUTES[key];
                    const label = entry.locales[locale].crumb;
                    const isLast = idx === chain.length - 1;
                    return (
                        <li key={key} className="inline-flex items-center gap-2">
                            {idx > 0 && (
                                <span aria-hidden="true" className="opacity-45">
                                    /
                                </span>
                            )}
                            {isLast ? (
                                <span aria-current="page" className="font-medium text-home-fg">
                                    {label}
                                </span>
                            ) : (
                                <Link href={entry.path} className="transition-colors hover:text-home-fg">
                                    {label}
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
