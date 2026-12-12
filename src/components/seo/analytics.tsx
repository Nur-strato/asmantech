"use client";

import { Suspense, useEffect, useRef } from "react";
import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";

/**
 * Google Analytics 4 и Яндекс.Метрика.
 * Подключаются только если заданы переменные окружения (на Vercel → Settings → Environment Variables):
 *   NEXT_PUBLIC_GA_ID  — Measurement ID GA4, вида G-XXXXXXXXXX
 *   NEXT_PUBLIC_YM_ID  — номер счётчика Метрики, только цифры
 * Без переменных компонент ничего не рендерит, поэтому локально и в превью статистика не засоряется.
 */
const GA_ID_RAW = process.env.NEXT_PUBLIC_GA_ID?.trim();
const GA_ID = GA_ID_RAW && /^G-[A-Z0-9]+$/i.test(GA_ID_RAW) ? GA_ID_RAW : undefined;
const YM_ID_RAW = process.env.NEXT_PUBLIC_YM_ID?.trim();
const YM_ID = YM_ID_RAW && /^\d+$/.test(YM_ID_RAW) ? YM_ID_RAW : undefined;

declare global {
    interface Window {
        ym?: (id: number, method: string, ...args: unknown[]) => void;
    }
}

/**
 * Next.js меняет страницы без перезагрузки. GA4 сам ловит смену адреса (Enhanced Measurement → Page changes
 * based on browser history events), а Метрике просмотр нужно отправить вручную.
 */
function YandexPageViews({ id }: { id: string }) {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const isFirst = useRef(true);

    useEffect(() => {
        // Первый просмотр отправляет сам init — не дублируем.
        if (isFirst.current) {
            isFirst.current = false;
            return;
        }
        const query = searchParams?.toString();
        const url = `${window.location.origin}${pathname}${query ? `?${query}` : ""}`;
        window.ym?.(Number(id), "hit", url, { referer: document.referrer, title: document.title });
    }, [id, pathname, searchParams]);

    return null;
}

export function Analytics() {
    if (!GA_ID && !YM_ID) return null;

    return (
        <>
            {GA_ID && (
                <>
                    <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
                    <Script id="ga4-init" strategy="afterInteractive">
                        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
                    </Script>
                </>
            )}

            {YM_ID && (
                <>
                    <Script id="ym-init" strategy="afterInteractive">
                        {`(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return;}}k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");ym(${YM_ID},"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:true});`}
                    </Script>
                    <noscript>
                        <div>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={`https://mc.yandex.ru/watch/${YM_ID}`} style={{ position: "absolute", left: "-9999px" }} alt="" />
                        </div>
                    </noscript>
                    {/* useSearchParams требует Suspense, иначе страницы перестанут рендериться статически */}
                    <Suspense fallback={null}>
                        <YandexPageViews id={YM_ID} />
                    </Suspense>
                </>
            )}
        </>
    );
}
