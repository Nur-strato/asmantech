import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const handleI18nRouting = createMiddleware(routing);

export default function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // 1. Постоянный 301-редирект со старого ошибочного префикса /ky на актуальный /kg
    if (pathname === "/ky" || pathname.startsWith("/ky/")) {
        const target = new URL(pathname.replace(/^\/ky/, "/kg") + request.nextUrl.search, request.url);
        return NextResponse.redirect(target, 301);
    }

    // 2. Устраняем дубль /solutions/ai-chatbots/all -> /solutions/ai-chatbots/all-in-one (301)
    if (pathname.match(/^(\/(?:en|kg|ru))?\/solutions\/ai-chatbots\/all\/?$/)) {
        const targetPath = pathname.replace(/\/all\/?$/, "/all-in-one").replace(/^\/ru(?=\/)/, "");
        return NextResponse.redirect(new URL(targetPath + request.nextUrl.search, request.url), 301);
    }

    // 3. Если язык попал перед admin, archive или embed -> убираем языковой префикс
    if (pathname.match(/^\/(?:en|kg|ru)\/(admin|archive|embed)(?:\/.*)?$/)) {
        const cleanPath = pathname.replace(/^\/(?:en|kg|ru)/, "");
        return NextResponse.redirect(new URL(cleanPath, request.url), 301);
    }

    // 4. Изолированные роуты: admin, archive и embed отдаем напрямую, минуя next-intl
    if (
        pathname === "/admin" ||
        pathname.startsWith("/admin/") ||
        pathname === "/archive" ||
        pathname.startsWith("/archive/") ||
        pathname === "/embed" ||
        pathname.startsWith("/embed/")
    ) {
        return NextResponse.next();
    }

    // 5. Для всего остального сайта работает переключение языков
    return handleI18nRouting(request);
}

export const config = {
    // Пропускаем мимо middleware статику, картинки, API, embed и файлы с расширением (sitemap.xml, robots.txt и др.)
    matcher: ["/((?!api|_next|_vercel|images|embed|.*\\..*).*)"],
};
