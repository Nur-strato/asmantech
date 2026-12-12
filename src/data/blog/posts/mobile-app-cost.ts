import type { BlogPost } from "../types";

// Источник: тарифы на /solutions/mobile-apps (client.tsx: PLATFORMS, TERMS, FAQ) и страницы iOS / Android / кроссплатформы.
// Сборы Apple ($99 в год) и Google ($25 один раз) — публичные условия магазинов, не наши цены.
export const mobileAppCost: BlogPost = {
    slug: "skolko-stoit-mobilnoe-prilozhenie",
    date: "2026-12-13",
    category: "prices",
    service: { href: "/solutions/mobile-apps", label: { ru: "Мобильные приложения", en: "Mobile apps", kg: "Мобилдик тиркемелер" } },
    locales: {
        ru: {
            title: "Сколько стоит мобильное приложение: iOS, Android или оба",
            description:
                "Цены и сроки: от 139 000 сом за одну платформу, от 190 000 сом сразу за iOS и Android. Что входит в пакеты и как выбрать между нативом и кроссплатформой.",
            tldr: [
                "Приложение под **одну платформу** (iOS или Android) — от **139 000 сом** и 4 недель.",
                "**Сразу под обе** (кроссплатформа) — от **190 000 сом**. Это дешевле, чем два отдельных приложения.",
                "Цену определяет пакет: Basic, Standard или Advanced.",
                "Аккаунты в App Store и Google Play оформляйте на свою компанию — тогда приложение принадлежит вам.",
            ],
            cta: "Расскажите идею приложения — поможем выбрать платформу и пакет и назовём точную цену.",
            blocks: [
                { type: "h2", id: "pakety", text: "Три пакета" },
                {
                    type: "table",
                    head: ["Пакет", "Одна платформа", "iOS + Android", "Срок"],
                    rows: [
                        ["**Basic** — запуск идеи: ключевые экраны, push-уведомления, публикация", "139 000 сом", "190 000 сом", "4 недели"],
                        ["**Standard** — полноценный продукт: + личный кабинет, онлайн-оплата, CRM или API, админ-панель", "269 000 сом", "369 000 сом", "6 недель"],
                        ["**Advanced** — сложный сервис: + офлайн-режим, виджеты, сложная логика, адаптация под планшеты", "от 490 000 сом", "от 690 000 сом", "от 8 недель"],
                    ],
                    caption: "Стартовые цены. Точная сумма фиксируется в договоре после оценки проекта.",
                },
                { type: "h2", id: "ekonomiya", text: "Почему две платформы сразу выгоднее" },
                { type: "p", text: "Если заказывать два нативных приложения по отдельности, Basic обойдётся в 139 000 × 2 = **278 000 сом**. Кроссплатформенное приложение для iOS и Android в том же пакете — **190 000 сом**. Разница — 88 000 сом, а сроки те же: от 4 недель." },
                {
                    type: "compare",
                    before: { label: "Два нативных приложения", value: "278 000" },
                    after: { label: "Одно кроссплатформенное", value: "190 000" },
                    caption: "Пакет Basic, сом",
                },
                { type: "h2", id: "vybor", text: "Натив или кроссплатформа" },
                {
                    type: "table",
                    head: ["Ваша ситуация", "Что выбрать"],
                    rows: [
                        ["Нужны обе платформы в одном бюджете", "Кроссплатформа (Flutter или React Native)"],
                        ["Важна максимальная производительность", "Натив: Swift для iOS, Kotlin для Android"],
                        ["Глубокая работа с системой: виджеты, датчики, фон", "Натив"],
                        ["Аудитория почти вся на одной платформе", "Натив под эту платформу"],
                    ],
                },
                { type: "p", text: "В пакете Advanced кроссплатформенное приложение может включать нативные модули на Swift и Kotlin — там, где без них не обойтись." },
                { type: "h2", id: "magaziny", text: "Публикация в магазинах" },
                { type: "p", text: "Для публикации нужны аккаунты **Apple Developer Program** и **Google Play Console**. Это сборы самих магазинов, не наши: у Apple — $99 в год, у Google — $25 один раз. Оформите аккаунты на свою компанию: тогда приложение принадлежит вам, а не подрядчику. Подготовку к проверке и публикацию мы берём на себя." },
                { type: "h2", id: "etapy", text: "Как идёт работа" },
                { type: "list", ordered: true, items: ["Обсуждаем идею и оцениваем объём.", "Проектируем экраны (UI/UX).", "Разрабатываем и показываем промежуточные версии.", "Тестируем: TestFlight для iOS, закрытое тестирование в Google Play.", "Публикуем и сопровождаем."] },
            ],
        },
        en: {
            title: "What a Mobile App Costs: iOS, Android or Both",
            description:
                "Prices and timelines: from 139,000 KGS for one platform, from 190,000 KGS for iOS and Android together. What's in each package and native vs cross-platform.",
            tldr: [
                "An app for **one platform** (iOS or Android) starts at **139,000 KGS** and 4 weeks.",
                "**Both at once** (cross-platform) starts at **190,000 KGS** — less than two separate apps.",
                "The package drives the price: Basic, Standard or Advanced.",
                "Register App Store and Google Play accounts to your company — then the app belongs to you.",
            ],
            cta: "Tell us your app idea — we'll help choose the platform and package and give you an exact price.",
            blocks: [
                { type: "h2", id: "pakety", text: "Three packages" },
                {
                    type: "table",
                    head: ["Package", "One platform", "iOS + Android", "Timeline"],
                    rows: [
                        ["**Basic** — launch an idea: key screens, push notifications, store release", "139,000 KGS", "190,000 KGS", "4 weeks"],
                        ["**Standard** — a full product: + user accounts, online payments, CRM or API, admin panel", "269,000 KGS", "369,000 KGS", "6 weeks"],
                        ["**Advanced** — a complex service: + offline mode, widgets, complex logic, tablet layouts", "from 490,000 KGS", "from 690,000 KGS", "from 8 weeks"],
                    ],
                    caption: "Starting prices. The exact amount is fixed in the contract after a project estimate.",
                },
                { type: "h2", id: "ekonomiya", text: "Why both platforms at once costs less" },
                { type: "p", text: "Ordering two native apps separately, Basic comes to 139,000 × 2 = **278,000 KGS**. A cross-platform app for iOS and Android in the same package is **190,000 KGS**. That's 88,000 KGS less, with the same timeline: from 4 weeks." },
                {
                    type: "compare",
                    before: { label: "Two native apps", value: "278,000" },
                    after: { label: "One cross-platform app", value: "190,000" },
                    caption: "Basic package, KGS",
                },
                { type: "h2", id: "vybor", text: "Native or cross-platform" },
                {
                    type: "table",
                    head: ["Your situation", "What to choose"],
                    rows: [
                        ["You need both platforms on one budget", "Cross-platform (Flutter or React Native)"],
                        ["Maximum performance matters", "Native: Swift for iOS, Kotlin for Android"],
                        ["Deep system work: widgets, sensors, background tasks", "Native"],
                        ["Your audience is almost all on one platform", "Native for that platform"],
                    ],
                },
                { type: "p", text: "In the Advanced package, a cross-platform app can include native Swift and Kotlin modules where they're truly needed." },
                { type: "h2", id: "magaziny", text: "Publishing to the stores" },
                { type: "p", text: "Publishing requires **Apple Developer Program** and **Google Play Console** accounts. These are the stores' own fees, not ours: Apple charges $99 a year, Google $25 once. Register the accounts to your company so the app belongs to you, not the contractor. We handle review preparation and publishing." },
                { type: "h2", id: "etapy", text: "How the work goes" },
                { type: "list", ordered: true, items: ["We discuss the idea and estimate the scope.", "We design the screens (UI/UX).", "We build and show interim versions.", "We test: TestFlight for iOS, closed testing on Google Play.", "We publish and support the app."] },
            ],
        },
        kg: {
            title: "Мобилдик тиркеме канча турат: iOS, Android же экөө тең",
            description:
                "Баасы жана мөөнөтү: бир платформа 139 000 сомдон, iOS жана Android бирге 190 000 сомдон. Пакеттерге эмне кирет, натив же кроссплатформа.",
            tldr: [
                "**Бир платформа** (iOS же Android) үчүн тиркеме — **139 000 сомдон** жана 4 жумадан.",
                "**Экөө тең бирден** (кроссплатформа) — **190 000 сомдон**. Бул эки өзүнчө тиркемеден арзан.",
                "Бааны пакет аныктайт: Basic, Standard же Advanced.",
                "App Store жана Google Play аккаунттарын өз компанияңызга каттаңыз — ошондо тиркеме сизге таандык болот.",
            ],
            cta: "Тиркеменин идеясын айтып бериңиз — платформа менен пакетти тандоого жардам берип, так баасын айтабыз.",
            blocks: [
                { type: "h2", id: "pakety", text: "Үч пакет" },
                {
                    type: "table",
                    head: ["Пакет", "Бир платформа", "iOS + Android", "Мөөнөтү"],
                    rows: [
                        ["**Basic** — идеяны ишке киргизүү: негизги экрандар, push-билдирмелер, жарыялоо", "139 000 сом", "190 000 сом", "4 жума"],
                        ["**Standard** — толук продукт: + жеке кабинет, онлайн төлөм, CRM же API, админ-панель", "269 000 сом", "369 000 сом", "6 жума"],
                        ["**Advanced** — татаал кызмат: + офлайн режим, виджеттер, татаал логика, планшеттерге ыңгайлаштыруу", "490 000 сомдон", "690 000 сомдон", "8 жумадан"],
                    ],
                    caption: "Баштапкы баалар. Так сумма долбоорду баалагандан кийин келишимде бекитилет.",
                },
                { type: "h2", id: "ekonomiya", text: "Эмне үчүн эки платформа бирден пайдалуураак" },
                { type: "p", text: "Эки нативдик тиркемени өзүнчө буйрутма кылсаңыз, Basic 139 000 × 2 = **278 000 сом** болот. Ошол эле пакеттеги iOS жана Android үчүн кроссплатформалуу тиркеме — **190 000 сом**. Айырмасы — 88 000 сом, мөөнөтү ошол эле: 4 жумадан." },
                {
                    type: "compare",
                    before: { label: "Эки нативдик тиркеме", value: "278 000" },
                    after: { label: "Бир кроссплатформалуу", value: "190 000" },
                    caption: "Basic пакети, сом",
                },
                { type: "h2", id: "vybor", text: "Натив же кроссплатформа" },
                {
                    type: "table",
                    head: ["Сиздин абалыңыз", "Эмнени тандоо керек"],
                    rows: [
                        ["Эки платформа бир бюджетте керек", "Кроссплатформа (Flutter же React Native)"],
                        ["Максималдуу өндүрүмдүүлүк маанилүү", "Натив: iOS үчүн Swift, Android үчүн Kotlin"],
                        ["Система менен терең иш: виджеттер, сенсорлор, фон", "Натив"],
                        ["Аудиториянын дээрлик баары бир платформада", "Ошол платформа үчүн натив"],
                    ],
                },
                { type: "p", text: "Advanced пакетинде кроссплатформалуу тиркеме чындап керек болгон жерде Swift жана Kotlin'деги нативдик модулдарды камтышы мүмкүн." },
                { type: "h2", id: "magaziny", text: "Дүкөндөргө жарыялоо" },
                { type: "p", text: "Жарыялоо үчүн **Apple Developer Program** жана **Google Play Console** аккаунттары керек. Бул биздин эмес, дүкөндөрдүн өз төлөмдөрү: Apple'де — жылына $99, Google'да — бир жолу $25. Аккаунттарды өз компанияңызга каттаңыз: ошондо тиркеме подрядчиге эмес, сизге таандык болот. Текшерүүгө даярдоону жана жарыялоону биз өзүбүзгө алабыз." },
                { type: "h2", id: "etapy", text: "Иш кантип жүрөт" },
                { type: "list", ordered: true, items: ["Идеяны талкуулап, көлөмүн баалайбыз.", "Экрандарды долбоорлойбуз (UI/UX).", "Иштеп чыгып, аралык версияларды көрсөтөбүз.", "Тестирлейбиз: iOS үчүн TestFlight, Google Play'де жабык тестирлөө.", "Жарыялап, колдоо көрсөтөбүз."] },
            ],
        },
    },
};
