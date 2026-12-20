import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import trRoutes from "./tr-routes.generated.json";
import type { TrPairs } from "./tr-pack";

type Messages = Awaited<ReturnType<typeof getMessages>>;
type MessageMap = Record<string, unknown>;

const ROUTES = trRoutes.routes as Record<string, string[]>;
const LAYOUT_KEYS = new Set(trRoutes.layout);
const ROUTE_KEYS = new Map(Object.entries(ROUTES).map(([route, keys]) => [route, new Set(keys)]));

// В dev словарь целиком: новые фразы видны сразу, без перезапуска генератора.
const FULL_DICTIONARY = process.env.NODE_ENV === "development";

const LAYOUT_NAMESPACES = ["Header", "Nav", "Footer", "ServiceTitles"] as const;

function pickNamespaces(messages: Messages, namespaces: readonly string[], trKeys?: Set<string>): Messages {
    const src = messages as MessageMap;
    const out: MessageMap = {};

    for (const ns of namespaces) {
        if (ns in src) out[ns] = src[ns];
    }

    const pairs = src.Tr as TrPairs | undefined;
    if (Array.isArray(pairs)) {
        out.Tr = FULL_DICTIONARY || !trKeys ? pairs : pairs.filter(([key]) => trKeys.has(key));
    } else if (src.Tr) {
        out.Tr = src.Tr;
    }

    return out as Messages;
}

/** Общий провайдер в layout: только неймспейсы шапки/подвала и фразы layout из Tr. */
export async function LayoutIntlProvider({ children }: { children: React.ReactNode }) {
    const messages = await getMessages();
    return <NextIntlClientProvider messages={pickNamespaces(messages, LAYOUT_NAMESPACES, LAYOUT_KEYS)}>{children}</NextIntlClientProvider>;
}

/**
 * Провайдер страницы: отдаёт в браузер только нужные странице неймспейсы и фразы словаря Tr
 * (список строит scripts/gen-tr-routes.mjs), без повторной сериализации Header/Footer/Landing/Career.
 */
export async function TrScope({ route, children }: { route: string; children: React.ReactNode }) {
    const messages = await getMessages();
    const src = messages as MessageMap;
    const namespaces: string[] =
        route === ""
            ? ["Landing", "TrustedBy", "ServiceTitles"]
            : route === "contacts"
              ? ["Contacts", "ServiceTitles"]
              : [];

    const scoped = pickNamespaces(messages, namespaces, ROUTE_KEYS.get(route)) as MessageMap;
    if (route === "contacts" && src.Landing && typeof src.Landing === "object" && "countries" in (src.Landing as MessageMap)) {
        scoped.Landing = { countries: (src.Landing as MessageMap).countries };
    }

    return <NextIntlClientProvider messages={scoped as Messages}>{children}</NextIntlClientProvider>;
}
