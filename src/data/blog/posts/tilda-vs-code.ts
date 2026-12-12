import type { BlogPost } from "../types";

// Позиция студии: сайты пишем кодом (Next.js), на конструкторах не собираем; SEO для сайтов на конструкторах делаем.
export const tildaVsCode: BlogPost = {
    slug: "tilda-ili-razrabotka",
    date: "2026-12-13",
    category: "choice",
    service: { href: "/solutions/web-dev", label: { ru: "Разработка сайтов", en: "Website development", kg: "Сайт иштеп чыгуу" } },
    locales: {
        ru: {
            title: "Tilda или сайт на коде: честное сравнение",
            description:
                "Когда конструктор вроде Tilda — разумный выбор, а когда сайт лучше писать кодом. Без страшилок: плюсы и минусы обоих вариантов, таблица для решения за минуту.",
            tldr: [
                "Конструктор хорош, чтобы **быстро проверить идею** и обойтись без разработчика.",
                "Код выигрывает, когда важны **скорость, своя логика, интеграции и владение сайтом**.",
                "Мы пишем сайты кодом — но если у вас уже Tilda, мы всё равно можем настроить её SEO.",
                "Таблица ниже поможет решить за минуту.",
            ],
            blocks: [
                { type: "p", text: "Мы студия разработки, поэтому от нас ждут ответа «только код». Но честный ответ — «зависит от задачи». Конструкторы появились не зря, и в некоторых ситуациях они правда удобнее." },
                { type: "h2", id: "kogda-konstruktor", text: "Когда конструктор — нормальный выбор" },
                {
                    type: "list",
                    items: [
                        "Нужно **проверить идею** за пару дней и не тратить бюджет на разработку.",
                        "Простой лендинг на одну акцию или мероприятие.",
                        "Вы хотите собирать и менять страницы сами, в визуальном редакторе.",
                    ],
                },
                { type: "h2", id: "kogda-kod", text: "Когда лучше код" },
                {
                    type: "list",
                    items: [
                        "**Скорость важна для продаж и SEO.** В коде мы контролируем каждый байт — поэтому гарантируем 90+ баллов в Google PageSpeed в договоре.",
                        "**Нужна своя логика:** калькулятор, личный кабинет, каталог с фильтрами, онлайн-оплата, CRM.",
                        "**Несколько языков** с правильной разметкой для Google.",
                        "**Вы хотите владеть сайтом:** код лежит в вашем GitHub, его можно перенести куда угодно.",
                    ],
                },
                { type: "callout", tone: "info", title: "А менять тексты самому?", text: "Это главный довод за конструктор. В сайте на коде ту же задачу решает [админ-панель](/solutions/additional/admin-panel): тексты, цены и фото меняются без программиста — даже с телефона." },
                { type: "h2", id: "tablica", text: "Решение за минуту" },
                {
                    type: "table",
                    head: ["Ваша ситуация", "Что выбрать"],
                    rows: [
                        ["Проверяю идею, бюджет минимальный", "Конструктор"],
                        ["Лендинг на одну акцию", "Конструктор или базовый сайт"],
                        ["Сайт — главный источник заявок", "Код"],
                        ["Каталог, оплата, личный кабинет", "Код"],
                        ["Нужно 2–3 языка и SEO", "Код"],
                        ["Уже есть сайт на Tilda, нужен трафик", "Оставить и настроить SEO"],
                    ],
                },
                { type: "h2", id: "pochemu-my-kod", text: "Почему мы сами пишем только кодом" },
                { type: "p", text: "Наши гарантии — скорость 90+, передача кода, исправление ошибок 365 дней — возможны только когда мы контролируем весь код. На чужой платформе мы не можем за это отвечать. Поэтому сайты на конструкторах мы не собираем, но **SEO-оптимизацию уже готового сайта на конструкторе** делаем: настраиваем всё, что позволяет платформа." },
                { type: "callout", tone: "good", title: "Не уверены?", text: "Расскажите о задаче — на бесплатной консультации разберём, что выгоднее именно вам. Базовый сайт на коде у нас стоит от 15 000 сом." },
            ],
        },
        en: {
            title: "Tilda or a Coded Website: An Honest Comparison",
            description:
                "When a builder like Tilda is a sensible choice and when a site is better coded. Pros and cons of both, no scare tactics, plus a table to decide in a minute.",
            tldr: [
                "A builder is great for **testing an idea quickly** without a developer.",
                "Code wins when **speed, custom logic, integrations and ownership** matter.",
                "We build sites in code — but if you already have Tilda, we can still set up its SEO.",
                "The table below helps you decide in a minute.",
            ],
            blocks: [
                { type: "p", text: "We're a development studio, so people expect us to say \"code only\". The honest answer is \"it depends on the task\". Website builders exist for a reason, and in some situations they really are more convenient." },
                { type: "h2", id: "kogda-konstruktor", text: "When a builder is a fine choice" },
                {
                    type: "list",
                    items: [
                        "You need to **test an idea** in a couple of days without spending on development.",
                        "A simple landing page for one promotion or event.",
                        "You want to build and edit pages yourself in a visual editor.",
                    ],
                },
                { type: "h2", id: "kogda-kod", text: "When code is better" },
                {
                    type: "list",
                    items: [
                        "**Speed matters for sales and SEO.** In code we control every byte — which is why we guarantee 90+ in Google PageSpeed in the contract.",
                        "**You need custom logic:** a calculator, user accounts, a filtered catalog, online payments, CRM.",
                        "**Several languages** with correct markup for Google.",
                        "**You want to own the site:** the code lives in your GitHub and can be moved anywhere.",
                    ],
                },
                { type: "callout", tone: "info", title: "What about editing texts yourself?", text: "That's the main argument for a builder. On a coded site the same need is covered by an [admin panel](/solutions/additional/admin-panel): texts, prices and photos change without a programmer — even from a phone." },
                { type: "h2", id: "tablica", text: "Decide in a minute" },
                {
                    type: "table",
                    head: ["Your situation", "What to choose"],
                    rows: [
                        ["Testing an idea on a minimal budget", "Builder"],
                        ["A landing page for one promotion", "Builder or a basic site"],
                        ["The site is your main source of leads", "Code"],
                        ["Catalog, payments, user accounts", "Code"],
                        ["2–3 languages and SEO", "Code"],
                        ["Already on Tilda and need traffic", "Keep it and set up SEO"],
                    ],
                },
                { type: "h2", id: "pochemu-my-kod", text: "Why we only build in code ourselves" },
                { type: "p", text: "Our guarantees — 90+ speed, code handover, 365 days of bug fixes — are only possible when we control all of the code. On someone else's platform we can't stand behind them. So we don't build sites on builders, but we do **SEO optimization for existing builder sites**: we set up everything the platform allows." },
                { type: "callout", tone: "good", title: "Not sure?", text: "Tell us about your task — in a free consultation we'll work out what's better for you. A basic coded site with us starts at 15,000 KGS." },
            ],
        },
        kg: {
            title: "Tilda же код менен жазылган сайт: чынчыл салыштыруу",
            description:
                "Tilda сыяктуу конструктор качан акылдуу тандоо, сайтты качан код менен жазуу жакшы. Эки варианттын жакшы жана жаман жактары, бир мүнөттө чечүү таблицасы.",
            tldr: [
                "Конструктор **идеяны тез текшерүү** жана иштеп чыгуучусуз иштөө үчүн жакшы.",
                "**Ылдамдык, өз логикасы, интеграциялар жана сайтка ээлик кылуу** маанилүү болсо, код утат.",
                "Биз сайттарды код менен жазабыз — бирок сизде Tilda болсо, анын SEOсун баары бир тууралай алабыз.",
                "Төмөнкү таблица бир мүнөттө чечүүгө жардам берет.",
            ],
            blocks: [
                { type: "p", text: "Биз иштеп чыгуу студиясыбыз, ошондуктан бизден «код гана» деген жоопту күтүшөт. Бирок чынчыл жооп — «тапшырмага жараша». Конструкторлор бекеринен пайда болгон эмес, айрым учурларда алар чындап ыңгайлуураак." },
                { type: "h2", id: "kogda-konstruktor", text: "Конструктор качан жакшы тандоо" },
                {
                    type: "list",
                    items: [
                        "Иштеп чыгууга бюджет коротпостон, **идеяны** бир-эки күндө **текшерүү** керек.",
                        "Бир акция же иш-чара үчүн жөнөкөй лендинг.",
                        "Баракчаларды визуалдык редактордо өзүңүз түзүп, өзгөрткүңүз келет.",
                    ],
                },
                { type: "h2", id: "kogda-kod", text: "Код качан жакшы" },
                {
                    type: "list",
                    items: [
                        "**Ылдамдык сатуу жана SEO үчүн маанилүү.** Коддо ар бир байтты көзөмөлдөйбүз — ошондуктан келишимде Google PageSpeed'те 90+ баллга кепилдик беребиз.",
                        "**Өз логикасы керек:** калькулятор, жеке кабинет, чыпкалары бар каталог, онлайн төлөм, CRM.",
                        "Google үчүн туура белгилөөлөрү бар **бир нече тил**.",
                        "**Сайтка ээлик кылгыңыз келет:** код сиздин GitHub'та турат, аны каалаган жерге көчүрсө болот.",
                    ],
                },
                { type: "callout", tone: "info", title: "Тексттерди өзүм өзгөртсөмчү?", text: "Бул конструктордун пайдасына негизги далил. Код менен жазылган сайтта ушул эле маселени [админ-панель](/solutions/additional/admin-panel) чечет: тексттер, баалар жана сүрөттөр программистсиз өзгөрөт — телефондон да." },
                { type: "h2", id: "tablica", text: "Бир мүнөттө чечим" },
                {
                    type: "table",
                    head: ["Сиздин абалыңыз", "Эмнени тандоо керек"],
                    rows: [
                        ["Идеяны текшерип жатам, бюджет минималдуу", "Конструктор"],
                        ["Бир акция үчүн лендинг", "Конструктор же базалык сайт"],
                        ["Сайт — өтүнмөлөрдүн негизги булагы", "Код"],
                        ["Каталог, төлөм, жеке кабинет", "Код"],
                        ["2–3 тил жана SEO керек", "Код"],
                        ["Tilda'да сайт бар, трафик керек", "Калтырып, SEO тууралоо"],
                    ],
                },
                { type: "h2", id: "pochemu-my-kod", text: "Эмне үчүн биз өзүбүз код менен гана жазабыз" },
                { type: "p", text: "Биздин кепилдиктер — 90+ ылдамдык, кодду өткөрүп берүү, 365 күн каталарды оңдоо — бүт кодду көзөмөлдөгөндө гана мүмкүн. Башканын платформасында биз буга жооп бере албайбыз. Ошондуктан конструкторлордо сайт курбайбыз, бирок **конструктордогу даяр сайттын SEO-оптималдаштыруусун** жасайбыз: платформа мүмкүндүк берген баарын тууралайбыз." },
                { type: "callout", tone: "good", title: "Ишенбей турасызбы?", text: "Тапшырма жөнүндө айтып бериңиз — акысыз кеңешүүдө сизге эмне пайдалуу экенин талдайбыз. Бизде код менен жазылган базалык сайт 15 000 сомдон баштап турат." },
            ],
        },
    },
};
