import type { BlogPost } from "../types";

// Источник: тарифы /solutions/seo-opt (аудит 7 900 / 24 ч, оптимизация 39 000 / 10 раб. дней, продвижение 19 000 и 34 900 в мес.)
// и реальные правки H1 на asmantech.com в декабре 2026.
export const seoStart: BlogPost = {
    slug: "seo-s-chego-nachat",
    date: "2026-12-13",
    category: "seo",
    service: { href: "/solutions/seo-opt", label: { ru: "SEO-оптимизация", en: "SEO optimization", kg: "SEO-оптималдаштыруу" } },
    locales: {
        ru: {
            title: "SEO: с чего начать и когда ждать результат",
            description:
                "Три шага SEO с ценами и сроками: аудит за 24 часа, настройка за 10 дней, ежемесячное продвижение. Плюс реальные правки заголовков на нашем сайте и чек-лист.",
            tldr: [
                "Начинайте с **аудита** (7 900 сом, 24 часа): он покажет, что мешает сайту.",
                "Потом — **разовая настройка** (39 000 сом, 10 рабочих дней) и, если нужно, **ежемесячное продвижение**.",
                "Первые изменения видны через несколько недель, заметный рост — через несколько месяцев.",
                "Место в Google не гарантирует никто. Гарантировать можно работу и отчёт.",
            ],
            cta: "Пришлите адрес сайта — за 24 часа покажем, что мешает ему расти в поиске.",
            blocks: [
                { type: "h2", id: "tri-shaga", text: "Три шага" },
                {
                    type: "table",
                    head: ["Шаг", "Что это", "Цена", "Срок"],
                    rows: [
                        ["**1. Аудит**", "Проверка индексации, ошибок и конкурентов. Нужен только адрес сайта, на сайте ничего не меняем", "7 900 сом", "24 часа"],
                        ["**2. Оптимизация**", "Метатеги, заголовки H1–H3, структура, sitemap и robots, скорость, Search Console и Analytics", "39 000 сом", "10 рабочих дней"],
                        ["**3. Продвижение**", "Ключевые запросы, работа со страницами и контентом, позиции, ежемесячный отчёт", "19 000 сом/мес.", "постоянно"],
                    ],
                    caption: "Для конкурентных ниш есть тариф MAX за 34 900 сом/мес.: расширенная семантика, SEO-контент и внешние ссылки.",
                },
                { type: "p", text: "Если сайт технически не настроен, продвигать его рано: сначала оптимизация, потом продвижение. Иначе вы платите за трафик, который сайт не сможет удержать." },
                { type: "h2", id: "primer", text: "Пример: что мы исправили у себя" },
                { type: "p", text: "Заголовок H1 — главная подсказка поисковику, о чём страница. На нашем сайте часть таких заголовков была красивой, но ничего не говорила Google:" },
                {
                    type: "table",
                    head: ["Страница", "Было", "Стало"],
                    rows: [
                        ["Решения", "ASMAN TECH", "**IT-решения под ключ**"],
                        ["Разработка сайтов", "Мы создаём сайты любого уровня сложности", "**Разработка сайтов в Бишкеке** любого уровня сложности"],
                        ["Мобильные приложения", "Mobile Apps. Built for Growth. (на английском на русской странице)", "**Мобильные приложения.** Созданы для роста."],
                    ],
                    caption: "Всего мы переписали заголовки на 16 страницах и добавили короткие FAQ: теперь они есть на 36 страницах вместо 21.",
                },
                { type: "h2", id: "sroki", text: "Когда ждать результат" },
                { type: "p", text: "Первые изменения в поиске — через несколько недель: поисковику нужно заново обойти и оценить страницы. Заметный рост — через несколько месяцев. Кто обещает первое место за неделю — обещает то, что от него не зависит." },
                { type: "h2", id: "chek-list", text: "Проверьте свой сайт сами" },
                {
                    type: "list",
                    items: [
                        "Введите в Google `site:вашсайт.kg` — сколько страниц в поиске и все ли важные среди них.",
                        "У каждой страницы свой заголовок (title) до ~60 символов.",
                        "На странице один H1, и в нём то, что ищут клиенты, а не слоган.",
                        "У каждой страницы своё описание (description) до ~160 символов.",
                        "Сайт быстро открывается на телефоне — как это проверить, мы разобрали в [статье про скорость](/career/blog/kak-my-uskorili-sajt).",
                    ],
                },
                { type: "callout", tone: "info", title: "Сайт на конструкторе?", text: "Его тоже можно оптимизировать: настраиваем всё, что позволяет платформа." },
            ],
        },
        en: {
            title: "SEO: Where to Start and When to Expect Results",
            description:
                "Three SEO steps with prices and timelines: a 24-hour audit, a 10-day setup, monthly promotion. Plus real heading fixes on our own site and a checklist.",
            tldr: [
                "Start with an **audit** (7,900 KGS, 24 hours): it shows what's holding the site back.",
                "Then a **one-time setup** (39,000 KGS, 10 working days) and, if needed, **monthly promotion**.",
                "First changes show up in a few weeks, noticeable growth in a few months.",
                "Nobody can guarantee a Google position. What can be guaranteed is the work and the report.",
            ],
            cta: "Send us your site's address — within 24 hours we'll show what's stopping it from growing in search.",
            blocks: [
                { type: "h2", id: "tri-shaga", text: "Three steps" },
                {
                    type: "table",
                    head: ["Step", "What it is", "Price", "Timeline"],
                    rows: [
                        ["**1. Audit**", "Indexing, errors and competitors. We only need the site's address and change nothing on it", "7,900 KGS", "24 hours"],
                        ["**2. Optimization**", "Meta tags, H1–H3 headings, structure, sitemap and robots, speed, Search Console and Analytics", "39,000 KGS", "10 working days"],
                        ["**3. Promotion**", "Keywords, work on pages and content, rankings, a monthly report", "19,000 KGS/mo", "ongoing"],
                    ],
                    caption: "For competitive niches there's the MAX plan at 34,900 KGS/mo: extended keywords, SEO content and external links.",
                },
                { type: "p", text: "If the site isn't technically set up, it's too early to promote it: optimization first, then promotion. Otherwise you pay for traffic the site can't keep." },
                { type: "h2", id: "primer", text: "Example: what we fixed on our own site" },
                { type: "p", text: "The H1 heading is the main hint to a search engine about what a page is about. On our site, some of these headings looked good but told Google nothing:" },
                {
                    type: "table",
                    head: ["Page", "Before", "After"],
                    rows: [
                        ["Solutions", "ASMAN TECH", "**Turnkey IT solutions**"],
                        ["Website development", "We build websites of any complexity", "**Web development in Bishkek** of any complexity"],
                        ["Mobile apps", "Mobile Apps. Built for Growth. (English text on the Russian page)", "**Mobile apps.** Built for growth. (now in Russian)"],
                    ],
                    caption: "Examples from the Russian version of the site, translated. In total we rewrote headings on 16 pages and added short FAQs: they're now on 36 pages instead of 21.",
                },
                { type: "h2", id: "sroki", text: "When to expect results" },
                { type: "p", text: "First changes in search appear within a few weeks: the search engine has to re-crawl and re-evaluate the pages. Noticeable growth takes a few months. Anyone promising first place in a week is promising something outside their control." },
                { type: "h2", id: "chek-list", text: "Check your own site" },
                {
                    type: "list",
                    items: [
                        "Type `site:yoursite.com` into Google — how many pages are indexed, and are the important ones there?",
                        "Every page has its own title of up to ~60 characters.",
                        "Each page has one H1, and it states what customers search for, not a slogan.",
                        "Every page has its own description of up to ~160 characters.",
                        "The site opens fast on a phone — we covered how to check that in our [article on speed](/career/blog/kak-my-uskorili-sajt).",
                    ],
                },
                { type: "callout", tone: "info", title: "Site on a website builder?", text: "It can be optimized too: we set up everything the platform allows." },
            ],
        },
        kg: {
            title: "SEO: эмнеден баштоо жана натыйжаны качан күтүү",
            description:
                "SEOнун баасы жана мөөнөтү менен үч кадамы: 24 сааттык аудит, 10 күндүк тууралоо, ай сайынкы илгерилетүү. Сайтыбыздагы чыныгы оңдоолор жана текшерүү тизмеси.",
            tldr: [
                "**Аудиттен** баштаңыз (7 900 сом, 24 саат): ал сайтка эмне тоскоол болуп жатканын көрсөтөт.",
                "Андан кийин — **бир жолку тууралоо** (39 000 сом, 10 иш күнү) жана керек болсо **ай сайынкы илгерилетүү**.",
                "Алгачкы өзгөрүүлөр бир нече жумада, байкалаарлык өсүш бир нече айда көрүнөт.",
                "Googleдагы орунга эч ким кепилдик бербейт. Ишке жана отчётко кепилдик берсе болот.",
            ],
            cta: "Сайтыңыздын дарегин жөнөтүңүз — 24 саатта анын издөөдө өсүшүнө эмне тоскоол экенин көрсөтөбүз.",
            blocks: [
                { type: "h2", id: "tri-shaga", text: "Үч кадам" },
                {
                    type: "table",
                    head: ["Кадам", "Бул эмне", "Баасы", "Мөөнөтү"],
                    rows: [
                        ["**1. Аудит**", "Индекстөөнү, каталарды жана атаандаштарды текшерүү. Сайттын дареги гана керек, сайтта эч нерсе өзгөртпөйбүз", "7 900 сом", "24 саат"],
                        ["**2. Оптималдаштыруу**", "Метатегдер, H1–H3 аталыштар, түзүлүш, sitemap жана robots, ылдамдык, Search Console жана Analytics", "39 000 сом", "10 иш күнү"],
                        ["**3. Илгерилетүү**", "Ачкыч сурамдар, баракчалар жана контент менен иштөө, позициялар, ай сайынкы отчёт", "19 000 сом/ай", "туруктуу"],
                    ],
                    caption: "Атаандаштык жогору тармактар үчүн айына 34 900 сомдук MAX тарифи бар: кеңейтилген семантика, SEO-контент жана тышкы шилтемелер.",
                },
                { type: "p", text: "Эгер сайт техникалык жактан туураланбаса, аны илгерилетүүгө эрте: адегенде оптималдаштыруу, андан кийин илгерилетүү. Болбосо сайт кармап кала албаган трафик үчүн төлөйсүз." },
                { type: "h2", id: "primer", text: "Мисал: өзүбүздө эмнени оңдодук" },
                { type: "p", text: "H1 аталышы — баракча эмне жөнүндө экенин издөө системасына билдирген негизги белги. Биздин сайтта мындай аталыштардын бир бөлүгү кооз болгону менен Googleга эч нерсе айтчу эмес:" },
                {
                    type: "table",
                    head: ["Баракча", "Мурда", "Азыр"],
                    rows: [
                        ["Чечимдер", "ASMAN TECH", "**IT-решения под ключ**"],
                        ["Сайт иштеп чыгуу", "Мы создаём сайты любого уровня сложности", "**Разработка сайтов в Бишкеке** любого уровня сложности"],
                        ["Мобилдик тиркемелер", "Mobile Apps. Built for Growth. (орусча баракчада англисче)", "**Мобильные приложения.** Созданы для роста."],
                    ],
                    caption: "Мисалдар сайттын орусча версиясынан. Жалпысынан 16 баракчанын аталыштарын кайра жазып, кыска FAQ коштук: азыр алар 21 эмес, 36 баракчада бар.",
                },
                { type: "h2", id: "sroki", text: "Натыйжаны качан күтүү керек" },
                { type: "p", text: "Издөөдөгү алгачкы өзгөрүүлөр бир нече жумада болот: издөө системасы баракчаларды кайра карап, баалашы керек. Байкалаарлык өсүш бир нече айда болот. Бир жумада биринчи орунду убада кылгандар өздөрүнө көз каранды эмес нерсени убада кылып жатышат." },
                { type: "h2", id: "chek-list", text: "Сайтыңызды өзүңүз текшериңиз" },
                {
                    type: "list",
                    items: [
                        "Googleга `site:сиздинсайт.kg` деп жазыңыз — издөөдө канча баракча бар жана маанилүүлөрү алардын арасындабы.",
                        "Ар бир баракчанын ~60 белгиге чейинки өз аталышы (title) бар.",
                        "Баракчада бир H1 бар, анда ураан эмес, кардарлар издеген нерсе жазылган.",
                        "Ар бир баракчанын ~160 белгиге чейинки өз сыпаттамасы (description) бар.",
                        "Сайт телефондо тез ачылат — муну кантип текшерүүнү [ылдамдык жөнүндө макалада](/career/blog/kak-my-uskorili-sajt) талдадык.",
                    ],
                },
                { type: "callout", tone: "info", title: "Сайт конструктордобу?", text: "Аны да оптималдаштырса болот: платформа мүмкүндүк берген баарын тууралайбыз." },
            ],
        },
    },
};
