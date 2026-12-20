import type { BlogPost } from "../types";

// Источник цифр: тарифы на /solutions/web-dev, гарантии на /guarantee, хостинг на /solutions/additional/hosting-server.
export const websiteCost: BlogPost = {
    slug: "skolko-stoit-sajt",
    date: "2026-12-13",
    updated: "2026-12-19",
    category: "prices",
    service: { href: "/solutions/web-dev", label: { ru: "Разработка сайтов", en: "Website development", kg: "Сайт иштеп чыгуу" } },
    locales: {
        ru: {
            title: "Сколько стоит сайт в Бишкеке: цены и сроки",
            description:
                "Цены на сайты в Бишкеке: от 15 000 сом за лендинг до 100 000+ за платформу. Сроки, что входит в цену, содержание и как сравнить предложения.",
            tldr: [
                "Сайт у нас стоит от **15 000 сом** (лендинг) до **100 000+ сом** (платформа с личными кабинетами).",
                "Цену определяет функциональность, а не количество «красивостей»: каталог, база данных, кабинеты, интеграции.",
                "Срочно можно в 2 раза быстрее — это **+20%** к цене.",
                "После договора цена не меняется, а за каждый день нашей просрочки — **скидка 10%**.",
            ],
            cta: "Опишите задачу в двух предложениях — оценим бесплатно и назовём точную цену и срок.",
            blocks: [
                { type: "p", text: "Вопрос «сколько стоит сайт» похож на «сколько стоит машина»: зависит от того, куда вы собираетесь ехать. Поэтому вместо «от и до» мы покажем, **за что именно** вы платите и где можно сэкономить без вреда для бизнеса." },
                { type: "h2", id: "tarify", text: "Три уровня сайтов" },
                {
                    type: "table",
                    head: ["Тип сайта", "Кому подходит", "Цена", "Срок"],
                    rows: [
                        ["**Базовый** — визитка, лендинг", "Малый бизнес, стартап, частный специалист", "15 000–45 000 сом", "до 7 дней"],
                        ["**Бизнес-сайт** — каталог, портфолио, заявки, база данных", "Средний бизнес, интернет-магазин", "45 000–100 000 сом", "14 дней"],
                        ["**Сложный** — личные кабинеты, своя логика, большие базы", "Крупный бизнес, нестандартные задачи", "от 100 000 сом", "до 28 дней"],
                    ],
                    caption: "Цены — стартовые. Точная сумма фиксируется в договоре после бесплатной консультации.",
                },
                { type: "h2", id: "chto-menyaet-cenu", text: "Что на самом деле двигает цену" },
                {
                    type: "list",
                    ordered: true,
                    items: [
                        "**Функциональность.** Лендинг рассказывает о вас. Каталог с фильтрами, корзиной и базой данных — уже работающий инструмент. Личный кабинет с ролями и своей логикой — целый продукт.",
                        "**Интеграции.** Онлайн-оплата, CRM, сторонние API — каждая подключается и тестируется отдельно.",
                        "**Срочность.** Нужно быстрее — делаем без очереди: лендинг за 3 дня, корпоративный сайт за 7, платформу за 14. Это **+20%**.",
                    ],
                },
                { type: "callout", tone: "info", title: "Как сэкономить без вреда", text: "Начните с базового сайта и добавляйте функции, когда они реально понадобятся. Хороший код позволяет расти без переделки с нуля." },
                { type: "h2", id: "chto-vhodit", text: "Что входит в цену — всегда" },
                {
                    type: "list",
                    items: [
                        "Скорость: сайт набирает **не меньше 90 баллов** в Google PageSpeed — это одна из наших гарантий в договоре.",
                        "Адаптивность: телефоны, планшеты, компьютеры.",
                        "SEO-база: метатеги, структура, карта сайта — сайт готов к Google с первого дня.",
                        "Код — ваш: заливаем его в ваш GitHub, права переходят к вам по договору.",
                        "По желанию — [админ-панель](/solutions/additional/admin-panel), чтобы менять тексты, цены и фото без программиста.",
                    ],
                },
                { type: "h2", id: "soderzhanie", text: "Сколько стоит содержать сайт" },
                { type: "p", text: "После запуска остаются два платежа. **Хостинг** — от 360 сом в месяц, SSL и ежедневные бэкапы уже включены. **Домен** — раз в год, по официальной цене реестра, без нашей наценки. Больше обязательных платежей нет." },
                { type: "h2", id: "kak-sravnit", text: "Как сравнить предложения в Бишкеке" },
                { type: "p", text: "Сайт в Бишкеке можно заказать у фрилансера, в студии или собрать самому на конструкторе — цены сильно отличаются. Чтобы сравнивать честно, задайте каждому исполнителю пять вопросов:" },
                {
                    type: "list",
                    ordered: true,
                    items: [
                        "**Цена итоговая или «от»?** Сумма — в сомах и закреплена в договоре.",
                        "**Чей домен и код?** Домен оформлен на вас, код передан вам — иначе вы привязаны к исполнителю.",
                        "**Что со сроками?** Срок и ответственность за просрочку — в договоре, а не на словах.",
                        "**Сколько стоит содержание?** Хостинг, домен и поддержка оплачиваются каждый год — узнайте суммы заранее.",
                        "**Где живые проекты?** Откройте сайты из портфолио и проверьте их в Google PageSpeed. Наши — в разделе [проекты](/projects).",
                    ],
                },
                { type: "callout", tone: "info", title: "Конструктор или разработка?", text: "Разобрали отдельно: [Tilda или разработка с нуля](/career/blog/tilda-ili-razrabotka)." },
                { type: "h2", id: "riski", text: "Почему цена не вырастет" },
                {
                    type: "stats",
                    items: [
                        { value: "0 сом", label: "доплат после подписания договора" },
                        { value: "−10%", label: "за каждый день просрочки по нашей вине" },
                        { value: "365 дней", label: "бесплатно исправляем технические ошибки" },
                    ],
                },
                { type: "p", text: "Если мы ошиблись в оценке — это наши расходы, не ваши. Если продукт окажется некачественным — вернём деньги полностью. Все условия — на странице [гарантий](/guarantee)." },
            ],
        },
        en: {
            title: "Website Cost in Bishkek: Prices and Timelines",
            description:
                "Website prices in Bishkek: from 15,000 KGS for a landing page to 100,000+ for a platform. Timelines, what's included, running costs and how to compare offers.",
            tldr: [
                "A website with us costs from **15,000 KGS** (landing page) to **100,000+ KGS** (a platform with user accounts).",
                "Functionality drives the price — catalog, database, accounts, integrations — not decoration.",
                "Urgent delivery is twice as fast for **+20%**.",
                "Once signed, the price is fixed, and every day of delay on our side gives you a **10% discount**.",
            ],
            cta: "Describe your task in two sentences — we'll estimate it for free and give you an exact price and timeline.",
            blocks: [
                { type: "p", text: "Asking what a website costs is like asking what a car costs: it depends on where you're going. So instead of a vague range, here's **exactly what you pay for** and where you can save without hurting the business." },
                { type: "h2", id: "tarify", text: "Three levels of websites" },
                {
                    type: "table",
                    head: ["Website type", "Best for", "Price", "Timeline"],
                    rows: [
                        ["**Basic** — business card, landing page", "Small business, startup, freelancer", "15,000–45,000 KGS", "up to 7 days"],
                        ["**Business site** — catalog, portfolio, leads, database", "Mid-size business, online store", "45,000–100,000 KGS", "14 days"],
                        ["**Complex** — user accounts, custom logic, large databases", "Large business, non-standard tasks", "from 100,000 KGS", "up to 28 days"],
                    ],
                    caption: "Starting prices. The exact amount is fixed in the contract after a free consultation.",
                },
                { type: "h2", id: "chto-menyaet-cenu", text: "What really moves the price" },
                {
                    type: "list",
                    ordered: true,
                    items: [
                        "**Functionality.** A landing page tells your story. A catalog with filters, a cart and a database is a working tool. User accounts with roles and custom logic are a product in their own right.",
                        "**Integrations.** Online payments, CRM, third-party APIs — each one is connected and tested separately.",
                        "**Urgency.** Need it sooner? We skip the queue: a landing page in 3 days, a corporate site in 7, a platform in 14. That's **+20%**.",
                    ],
                },
                { type: "callout", tone: "info", title: "How to save without harm", text: "Start with a basic site and add features when you actually need them. Good code lets you grow without rebuilding from scratch." },
                { type: "h2", id: "chto-vhodit", text: "Always included in the price" },
                {
                    type: "list",
                    items: [
                        "Speed: the site scores **at least 90** in Google PageSpeed — one of the guarantees in our contract.",
                        "Responsive design: phones, tablets, desktops.",
                        "SEO basics: meta tags, structure, sitemap — ready for Google from day one.",
                        "The code is yours: we push it to your GitHub, and the rights pass to you under the contract.",
                        "Optionally — an [admin panel](/solutions/additional/admin-panel) to edit texts, prices and photos without a programmer.",
                    ],
                },
                { type: "h2", id: "soderzhanie", text: "What it costs to keep a site running" },
                { type: "p", text: "After launch, two payments remain. **Hosting** — from 360 KGS per month, with SSL and daily backups included. **Domain** — once a year at the official registry price, with no markup from us. There are no other mandatory payments." },
                { type: "h2", id: "kak-sravnit", text: "How to compare offers in Bishkek" },
                { type: "p", text: "In Bishkek you can order a website from a freelancer or a studio, or build it yourself on a website builder — prices vary a lot. To compare fairly, ask every contractor five questions:" },
                {
                    type: "list",
                    ordered: true,
                    items: [
                        "**Is it the final price or a “from” price?** The amount should be in KGS and fixed in the contract.",
                        "**Who owns the domain and the code?** The domain is registered to you and the code is handed over — otherwise you're tied to the contractor.",
                        "**What about deadlines?** The deadline and the penalty for delay are in the contract, not just promised.",
                        "**What does upkeep cost?** Hosting, domain and support are paid every year — get the numbers up front.",
                        "**Where are the live projects?** Open the portfolio sites and test them in Google PageSpeed. Ours are in [projects](/projects).",
                    ],
                },
                { type: "callout", tone: "info", title: "Website builder or custom build?", text: "We covered it separately: [Tilda or custom development](/career/blog/tilda-ili-razrabotka)." },
                { type: "h2", id: "riski", text: "Why the price won't grow" },
                {
                    type: "stats",
                    items: [
                        { value: "0 KGS", label: "extra charges after the contract is signed" },
                        { value: "−10%", label: "for every day of delay caused by us" },
                        { value: "365 days", label: "of free technical bug fixes" },
                    ],
                },
                { type: "p", text: "If we underestimated the work, that's our cost, not yours. If the product turns out poor quality, we refund in full. All terms are on the [guarantees](/guarantee) page." },
            ],
        },
        kg: {
            title: "Бишкекте сайт канча турат: баалар жана мөөнөттөр",
            description:
                "Бишкектеги сайттардын баалары: лендинг 15 000 сомдон, платформа 100 000+ сомдон. Мөөнөттөр, баага эмне кирет, кармоо чыгымы жана сунуштарды салыштыруу.",
            tldr: [
                "Бизде сайт **15 000 сомдон** (лендинг) **100 000+ сомго** чейин (жеке кабинеттери бар платформа) турат.",
                "Бааны кооздук эмес, функционал аныктайт: каталог, маалымат базасы, кабинеттер, интеграциялар.",
                "Шашылыш — эки эсе тез, баага **+20%**.",
                "Келишимден кийин баа өзгөрбөйт, ал эми биздин күнөөбүз менен кечиккен ар бир күн үчүн — **10% арзандатуу**.",
            ],
            cta: "Тапшырманы эки сүйлөм менен жазыңыз — акысыз баалап, так баасын жана мөөнөтүн айтабыз.",
            blocks: [
                { type: "p", text: "«Сайт канча турат?» деген суроо «унаа канча турат?» дегенге окшош: кайда барасыз, ошого жараша. Ошондуктан «тиги-бул» деп айтпастан, **эмне үчүн так төлөйсүз** жана бизнеске зыян келтирбей кайсы жерден үнөмдөөгө болорун көрсөтөбүз." },
                { type: "h2", id: "tarify", text: "Сайттардын үч деңгээли" },
                {
                    type: "table",
                    head: ["Сайттын түрү", "Кимге ылайыктуу", "Баасы", "Мөөнөтү"],
                    rows: [
                        ["**Базалык** — визитка, лендинг", "Чакан бизнес, стартап, жеке адис", "15 000–45 000 сом", "7 күнгө чейин"],
                        ["**Бизнес-сайт** — каталог, портфолио, өтүнмөлөр, маалымат базасы", "Орто бизнес, интернет-дүкөн", "45 000–100 000 сом", "14 күн"],
                        ["**Татаал** — жеке кабинеттер, өз логикасы, чоң базалар", "Ири бизнес, стандарттуу эмес тапшырмалар", "100 000 сомдон", "28 күнгө чейин"],
                    ],
                    caption: "Баштапкы баалар. Так сумма акысыз кеңешүүдөн кийин келишимде бекитилет.",
                },
                { type: "h2", id: "chto-menyaet-cenu", text: "Бааны чындыгында эмне өзгөртөт" },
                {
                    type: "list",
                    ordered: true,
                    items: [
                        "**Функционал.** Лендинг сиз жөнүндө айтып берет. Чыпкалары, себети жана маалымат базасы бар каталог — иштеген курал. Ролдору жана өз логикасы бар жеке кабинет — толук продукт.",
                        "**Интеграциялар.** Онлайн төлөм, CRM, башка API — ар бири өзүнчө туташтырылып, текшерилет.",
                        "**Шашылыштык.** Тезирээк керек болсо — кезексиз жасайбыз: лендинг 3 күндө, корпоративдик сайт 7 күндө, платформа 14 күндө. Бул **+20%**.",
                    ],
                },
                { type: "callout", tone: "info", title: "Зыянсыз кантип үнөмдөөгө болот", text: "Базалык сайттан баштап, функцияларды чындап керек болгондо кошуңуз. Сапаттуу код сайтты нөлдөн кайра жасабай өстүрүүгө мүмкүндүк берет." },
                { type: "h2", id: "chto-vhodit", text: "Баага ар дайым эмне кирет" },
                {
                    type: "list",
                    items: [
                        "Ылдамдык: сайт Google PageSpeed'те **90 баллдан кем эмес** алат — бул келишимдеги кепилдиктерибиздин бири.",
                        "Ыңгайлашуу: телефондор, планшеттер, компьютерлер.",
                        "SEO-база: метатегдер, түзүлүш, сайттын картасы — сайт биринчи күндөн Googleга даяр.",
                        "Код — сиздики: аны сиздин GitHub'ка жүктөйбүз, укуктар келишим боюнча сизге өтөт.",
                        "Каалоо боюнча — тексттерди, бааларды жана сүрөттөрдү программистсиз өзгөртүү үчүн [админ-панель](/solutions/additional/admin-panel).",
                    ],
                },
                { type: "h2", id: "soderzhanie", text: "Сайтты кармоо канча турат" },
                { type: "p", text: "Ишке киргизгенден кийин эки төлөм калат. **Хостинг** — айына 360 сомдон, SSL жана күнүмдүк бэкаптар кошулган. **Домен** — жылына бир жолу, реестрдин расмий баасы менен, биздин үстөк баасыз. Башка милдеттүү төлөмдөр жок." },
                { type: "h2", id: "kak-sravnit", text: "Бишкекте сунуштарды кантип салыштыруу керек" },
                { type: "p", text: "Бишкекте сайтты фрилансерден же студиядан буйрутма кылса болот, же конструктордо өзү жасаса болот — баалар абдан ар түрдүү. Адилет салыштыруу үчүн ар бир аткаруучуга беш суроо бериңиз:" },
                {
                    type: "list",
                    ordered: true,
                    items: [
                        "**Баа акыркыбы же «...дан башталат»?** Сумма сом менен жазылып, келишимде бекитилиши керек.",
                        "**Домен жана код кимдики?** Домен сиздин атыңызга катталып, код сизге берилиши керек — болбосо аткаруучуга байланып каласыз.",
                        "**Мөөнөттөр кандай?** Мөөнөт жана кечиктирүү үчүн жоопкерчилик оозеки эмес, келишимде жазылышы керек.",
                        "**Кармоо канча турат?** Хостинг, домен жана колдоо жыл сайын төлөнөт — суммаларды алдын ала билип алыңыз.",
                        "**Иштеп жаткан долбоорлор кайда?** Портфолиодогу сайттарды ачып, Google PageSpeed аркылуу текшериңиз. Биздикилер — [долбоорлор](/projects) бөлүмүндө.",
                    ],
                },
                { type: "callout", tone: "info", title: "Конструкторбу же иштеп чыгуубу?", text: "Өзүнчө талдадык: [Tilda же нөлдөн иштеп чыгуу](/career/blog/tilda-ili-razrabotka)." },
                { type: "h2", id: "riski", text: "Эмне үчүн баа өспөйт" },
                {
                    type: "stats",
                    items: [
                        { value: "0 сом", label: "келишимге кол коюлгандан кийин кошумча төлөм" },
                        { value: "−10%", label: "биздин күнөөбүз менен кечиккен ар бир күн үчүн" },
                        { value: "365 күн", label: "техникалык каталарды акысыз оңдойбуз" },
                    ],
                },
                { type: "p", text: "Эгер биз баалоодо жаңылсак — бул биздин чыгым, сиздики эмес. Эгер продукт сапатсыз болсо — акчаны толук кайтарабыз. Бардык шарттар [кепилдиктер](/guarantee) баракчасында." },
            ],
        },
    },
};
