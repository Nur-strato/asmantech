import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import trRoutes from "./tr-routes.generated.json";
import type { TrPairs } from "./tr-pack";

type Messages = Awaited<ReturnType<typeof getMessages>>;

const ROUTES = trRoutes.routes as Record<string, string[]>;
const LAYOUT_KEYS = new Set(trRoutes.layout);
const ROUTE_KEYS = new Map(Object.entries(ROUTES).map(([route, keys]) => [route, new Set(keys)]));

// В dev словарь целиком: новые фразы видны сразу, без перезапуска генератора.
const FULL_DICTIONARY = process.env.NODE_ENV === "development";

function pickTr(messages: Messages, keys: Set<string> | undefined): Messages {
    const pairs = messages.Tr as unknown as TrPairs | undefined;
    if (FULL_DICTIONARY || !keys || !Array.isArray(pairs)) return messages;
    return { ...messages, Tr: pairs.filter(([key]) => keys.has(key)) } as Messages;
}

/** Общий провайдер в layout: только фразы шапки, подвала и 404. */
export async function LayoutIntlProvider({ children }: { children: React.ReactNode }) {
    const messages = await getMessages();
    return <NextIntlClientProvider messages={pickTr(messages, LAYOUT_KEYS)}>{children}</NextIntlClientProvider>;
}

/**
 * Провайдер страницы: отдаёт в браузер только фразы словаря Tr, которые нужны этой странице
 * (список строит scripts/gen-tr-routes.mjs). `route` — путь папки страницы внутри src/app/[locale].
 */
export async function TrScope({ route, children }: { route: string; children: React.ReactNode }) {
    const messages = await getMessages();
    return <NextIntlClientProvider messages={pickTr(messages, ROUTE_KEYS.get(route))}>{children}</NextIntlClientProvider>;
}
