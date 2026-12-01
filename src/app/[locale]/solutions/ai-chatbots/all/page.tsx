import { permanentRedirect } from "next/navigation";
import { localizedPath, normalizeLocale } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

/* Устранение дубля: /solutions/ai-chatbots/all → /solutions/ai-chatbots/all-in-one (301/308) */
export default async function Page({ params }: Props) {
    const { locale } = await params;
    permanentRedirect(localizedPath(normalizeLocale(locale), "/solutions/ai-chatbots/all-in-one"));
}
