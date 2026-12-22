import type { BlogPost } from "../types";

// Источник: /solutions/additional/hosting-server (PLANS, MIGRATION_PRICE = 500, FAQ «Домен входит в цену?»).
export const hostingPlan: BlogPost = {
    slug: "hosting-kakoj-tarif-vybrat",
    date: "2026-12-13",
    category: "infra",
    service: { href: "/solutions/additional/hosting-server", label: { ru: "Хостинг", en: "Hosting", kg: "Хостинг" } },
    locales: {
        ru: {
            title: "Хостинг для сайта: какой тариф выбрать",
            description: "Три тарифа хостинга от 360 сом в месяц: что входит, какой подходит вашему сайту и как перенести сайт бесплатно.",
            tldr: [
                "Хостинг — от **360 сом в месяц**. SSL, ежедневные бэкапы и мониторинг 24/7 есть во всех тарифах.",
                "Тариф зависит от сайта: лендинг, каталог или магазин.",
                "При оплате за полгода платите как за 5 месяцев, а перенос сайта — **бесплатно**.",
            ],
            cta: "Пришлите адрес сайта — подскажем тариф и перенесём сайт сами.",
            blocks: [
                { type: "h2", id: "tarify", text: "Три тарифа" },
                {
                    type: "table",
                    head: ["Тариф", "Для какого сайта", "В месяц", "За полгода"],
                    rows: [
                        ["**Простой**", "Лендинг или визитка", "360 сом", "1 800 сом"],
                        ["**Средний**", "Корпоративный сайт или каталог", "560 сом", "2 800 сом"],
                        ["**Большой**", "Интернет-магазин или сервис", "760 сом", "3 800 сом"],
                    ],
                    caption: "Во всех тарифах: SSL-сертификат, бэкапы каждый день, мониторинг 24/7.",
                },
                { type: "p", text: "**Средний** добавляет ресурсы и базу данных. **Большой** — максимум ресурсов и приоритетную поддержку." },
                { type: "h2", id: "perenos", text: "Перенос с другого хостинга" },
                { type: "p", text: "Переносим сайт сами. Стоимость — 500 сом, а при оплате за полгода — бесплатно." },
                { type: "callout", tone: "info", title: "Домен — отдельно", text: "Домен в тариф не входит и оплачивается по цене регистратора. Нет домена — [зарегистрируем](/solutions/additional/domains). Нужен .kg — [как оформить самому](/career/blog/domen-kg-kak-zaregistrirovat)." },
            ],
        },
        en: {
            title: "Website Hosting: Which Plan to Choose",
            description: "Three hosting plans from 360 KGS a month: what's included, which one fits your site, and how to move your site for free.",
            tldr: [
                "Hosting starts at **360 KGS a month**. SSL, daily backups and 24/7 monitoring come with every plan.",
                "The plan depends on the site: landing page, catalog or store.",
                "Pay for six months and you pay for five — and site migration is **free**.",
            ],
            cta: "Send us your site's address — we'll suggest a plan and move the site for you.",
            blocks: [
                { type: "h2", id: "tarify", text: "Three plans" },
                {
                    type: "table",
                    head: ["Plan", "For which site", "Per month", "Per 6 months"],
                    rows: [
                        ["**Simple**", "Landing page or business card", "360 KGS", "1,800 KGS"],
                        ["**Medium**", "Corporate site or catalog", "560 KGS", "2,800 KGS"],
                        ["**Large**", "Online store or service", "760 KGS", "3,800 KGS"],
                    ],
                    caption: "Every plan includes an SSL certificate, daily backups and 24/7 monitoring.",
                },
                { type: "p", text: "**Medium** adds resources and a database. **Large** gives maximum resources and priority support." },
                { type: "h2", id: "perenos", text: "Moving from another host" },
                { type: "p", text: "We move the site ourselves. It costs 500 KGS, or nothing if you pay for six months." },
                { type: "callout", tone: "info", title: "The domain is separate", text: "The domain isn't included and is paid at the registrar's price. No domain yet? [We'll register one](/solutions/additional/domains). Need .kg? [How to register it yourself](/career/blog/domen-kg-kak-zaregistrirovat)." },
            ],
        },
        kg: {
            title: "Сайт үчүн хостинг: кайсы тарифти тандоо",
            description: "Айына 360 сомдон баштаган үч хостинг тарифи: эмне кирет, сайтыңызга кайсынысы ылайык жана сайтты кантип акысыз көчүрүү.",
            tldr: [
                "Хостинг — **айына 360 сомдон**. SSL, күнүмдүк бэкаптар жана 24/7 мониторинг бардык тарифтерде бар.",
                "Тариф сайтка жараша: лендинг, каталог же дүкөн.",
                "Жарым жылга төлөсөңүз 5 айдыкындай төлөйсүз, сайтты көчүрүү — **акысыз**.",
            ],
            cta: "Сайтыңыздын дарегин жөнөтүңүз — тариф сунуштап, сайтты өзүбүз көчүрөбүз.",
            blocks: [
                { type: "h2", id: "tarify", text: "Үч тариф" },
                {
                    type: "table",
                    head: ["Тариф", "Кандай сайт үчүн", "Айына", "Жарым жылга"],
                    rows: [
                        ["**Жөнөкөй**", "Лендинг же визитка", "360 сом", "1 800 сом"],
                        ["**Орто**", "Корпоративдик сайт же каталог", "560 сом", "2 800 сом"],
                        ["**Чоң**", "Интернет-дүкөн же кызмат", "760 сом", "3 800 сом"],
                    ],
                    caption: "Бардык тарифтерде: SSL-сертификат, күн сайын бэкап, 24/7 мониторинг.",
                },
                { type: "p", text: "**Орто** тариф ресурстарды жана маалымат базасын кошот. **Чоң** — максималдуу ресурстар жана артыкчылыктуу колдоо." },
                { type: "h2", id: "perenos", text: "Башка хостингден көчүрүү" },
                { type: "p", text: "Сайтты өзүбүз көчүрөбүз. Баасы — 500 сом, жарым жылга төлөсөңүз — акысыз." },
                { type: "callout", tone: "info", title: "Домен — өзүнчө", text: "Домен тарифке кирбейт жана регистратордун баасы менен төлөнөт. Домен жокпу — [каттап беребиз](/solutions/additional/domains). .kg керекпи — [өзүңүз кантип каттайсыз](/career/blog/domen-kg-kak-zaregistrirovat)." },
            ],
        },
    },
};
