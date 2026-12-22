import type { BlogPost } from "../types";

// Источники (проверено 22.12.2026):
// цены — https://www.cctld.kg/ru/tariffs (сом, с налогами): .kg 2612,88 / 2351,82; третий уровень 261,06;
// правила — https://www.cctld.kg/ru/service-regulations (п. 1.7, 3.2, 3.4, 4.5, 4.6, 5.1, 7.2), шаги — https://www.cctld.kg/ru/support.
// Asman Tech домены .kg не оформляет (см. /solutions/additional/domains), только подключает: Domain Setup от 1 899 сом.
// Тарифы реестра меняются — перепроверять при обновлении статьи.
export const kgDomain: BlogPost = {
    slug: "domen-kg-kak-zaregistrirovat",
    date: "2026-12-22",
    category: "infra",
    service: { href: "/solutions/additional/domains", label: { ru: "Домены", en: "Domains", kg: "Домендер" } },
    locales: {
        ru: {
            title: "Домен .kg: как зарегистрировать и сколько стоит",
            description: "Домен .kg стоит 2 613 сом за первый год. Как зарегистрировать его самому на cctld.kg, чем он отличается от .com.kg и .com и как не потерять адрес.",
            tldr: [
                "Домен .kg — **2 613 сом** за первый год, продление — **2 352 сома** в год.",
                "Регистрируете сами на [cctld.kg](https://www.cctld.kg/) — это официальный реестр.",
                "Оформляйте домен **на себя или свою компанию**, а не на подрядчика.",
                "Не продлили за 30 дней после окончания срока — регистрацию аннулируют.",
            ],
            cta: "Уже купили домен? Подключим его к сайту и почте.",
            blocks: [
                { type: "h2", id: "ceny", text: "Сколько стоит домен .kg" },
                {
                    type: "table",
                    head: ["Адрес", "Первый год", "Продление"],
                    rows: [
                        ["**brand.kg**", "2 613 сом", "2 352 сома"],
                        ["**brand.com.kg**", "261 сом", "261 сом"],
                    ],
                    caption: "Тарифы реестра cctld.kg с налогами, округлены до сома. Проверено 22 декабря 2026.",
                },
                { type: "h2", id: "kg-ili-com", text: ".kg, .com.kg или .com" },
                {
                    type: "list",
                    items: [
                        "**.kg** — клиенты в Кыргызстане. Короткий местный адрес, а Google понимает, для какой страны сайт.",
                        "**.com.kg** — в 10 раз дешевле, но длиннее, и его чаще путают.",
                        "**.com** — работаете на несколько стран. Такой домен [оформим мы](/solutions/additional/domains).",
                    ],
                },
                { type: "p", text: "Сам по себе домен .kg не поднимет сайт в поиске: решают содержание и [SEO](/career/blog/seo-s-chego-nachat)." },
                { type: "h2", id: "kak-zaregistrirovat", text: "Как зарегистрировать: 5 шагов" },
                {
                    type: "list",
                    ordered: true,
                    items: [
                        "**Проверьте имя** в [WHOIS](https://www.cctld.kg/ru/whois). Можно латиницу, цифры и дефис, минимум 2 символа.",
                        "**Создайте аккаунт** (PID) на cctld.kg и подтвердите почту.",
                        "**Заполните карточку владельца** — паспортные данные и ИНН. Без неё домен не купить.",
                        "**Пополните баланс:** MegaPay, О! Деньги, Balance, карта или банковский перевод.",
                        "**Выберите имя и укажите два DNS-сервера** — их даст ваш хостинг. Затем оплатите с баланса.",
                    ],
                },
                { type: "h2", id: "kak-ne-poteryat", text: "Как не потерять домен" },
                {
                    type: "list",
                    items: [
                        "**Владелец — вы.** Если домен записан на подрядчика, передать его можно только по его официальному письму.",
                        "**Продлевайте заранее.** Срок вышел — домен отключают. Ещё 30 дней его можно вернуть, потом регистрацию аннулируют.",
                        "**Включите автоплатёж** и держите деньги на балансе.",
                    ],
                },
                { type: "callout", tone: "info", title: "Чем поможем мы", text: "Домены .kg мы пока не оформляем. Зато подключим купленный к сайту и настроим почту — от 1 899 сом, один раз." },
            ],
        },
        en: {
            title: "The .kg Domain: How to Register and What It Costs",
            description: "A .kg domain costs 2,613 KGS for the first year. How to register it yourself at cctld.kg, how it differs from .com.kg and .com, and how not to lose it.",
            tldr: [
                "A .kg domain costs **2,613 KGS** for the first year and **2,352 KGS** a year to renew.",
                "You register it yourself at [cctld.kg](https://www.cctld.kg/), the official registry.",
                "Register the domain **to yourself or your company**, not to a contractor.",
                "If you don't renew within 30 days after expiry, the registration is cancelled.",
            ],
            cta: "Already bought a domain? We'll connect it to your site and email.",
            blocks: [
                { type: "h2", id: "ceny", text: "What a .kg domain costs" },
                {
                    type: "table",
                    head: ["Address", "First year", "Renewal"],
                    rows: [
                        ["**brand.kg**", "2,613 KGS", "2,352 KGS"],
                        ["**brand.com.kg**", "261 KGS", "261 KGS"],
                    ],
                    caption: "cctld.kg registry prices including taxes, rounded to the nearest som. Checked on December 22, 2026.",
                },
                { type: "h2", id: "kg-ili-com", text: ".kg, .com.kg or .com" },
                {
                    type: "list",
                    items: [
                        "**.kg** — your customers are in Kyrgyzstan. A short local address, and Google can tell which country the site is for.",
                        "**.com.kg** — ten times cheaper, but longer and easier to mix up.",
                        "**.com** — you work in several countries. This one [we can register for you](/solutions/additional/domains).",
                    ],
                },
                { type: "p", text: "A .kg domain won't lift your site in search by itself: content and [SEO](/career/blog/seo-s-chego-nachat) do that." },
                { type: "h2", id: "kak-zaregistrirovat", text: "How to register: 5 steps" },
                {
                    type: "list",
                    ordered: true,
                    items: [
                        "**Check the name** in [WHOIS](https://www.cctld.kg/ru/whois). Latin letters, digits and hyphens are allowed, 2 characters minimum.",
                        "**Create an account** (PID) at cctld.kg and confirm your email.",
                        "**Fill in the owner card** — passport details and tax ID (INN). You can't buy a domain without it.",
                        "**Top up the balance:** MegaPay, O!Dengi, Balance, bank card or bank transfer.",
                        "**Choose the name and enter two DNS servers** — your hosting provides them. Then pay from the balance.",
                    ],
                },
                { type: "h2", id: "kak-ne-poteryat", text: "How not to lose the domain" },
                {
                    type: "list",
                    items: [
                        "**You are the owner.** If the domain is registered to a contractor, it can only be transferred with their official letter.",
                        "**Renew early.** Once the term ends, the domain is switched off. You have 30 more days to restore it, then the registration is cancelled.",
                        "**Turn on autopay** and keep money on the balance.",
                    ],
                },
                { type: "callout", tone: "info", title: "Where we can help", text: "We don't register .kg domains yet. But we'll connect the one you bought to your site and set up email — from 1,899 KGS, one-time." },
            ],
        },
        kg: {
            title: ".kg домени: кантип каттоо керек жана канча турат",
            description: ".kg домени биринчи жылга 2 613 сом турат. Аны cctld.kg сайтында өзүңүз кантип каттайсыз, .com.kg жана .com менен айырмасы жана даректи кантип жоготпоо керек.",
            tldr: [
                ".kg домени биринчи жылга **2 613 сом**, узартуу — жылына **2 352 сом**.",
                "Аны расмий реестрде — [cctld.kg](https://www.cctld.kg/) сайтында өзүңүз каттайсыз.",
                "Доменди подрядчикке эмес, **өзүңүзгө же компанияңызга** каттаңыз.",
                "Мөөнөтү бүткөндөн кийин 30 күндө узартпасаңыз, каттоо жокко чыгарылат.",
            ],
            cta: "Доменди сатып алдыңызбы? Аны сайтка жана почтага туташтырабыз.",
            blocks: [
                { type: "h2", id: "ceny", text: ".kg домени канча турат" },
                {
                    type: "table",
                    head: ["Дарек", "Биринчи жыл", "Узартуу"],
                    rows: [
                        ["**brand.kg**", "2 613 сом", "2 352 сом"],
                        ["**brand.com.kg**", "261 сом", "261 сом"],
                    ],
                    caption: "cctld.kg реестринин салык кошулган баалары, сомго чейин тегеректелген. 2026-жылдын 22-декабрында текшерилди.",
                },
                { type: "h2", id: "kg-ili-com", text: ".kg, .com.kg же .com" },
                {
                    type: "list",
                    items: [
                        "**.kg** — кардарларыңыз Кыргызстанда. Кыска жергиликтүү дарек, Google да сайт кайсы өлкө үчүн экенин түшүнөт.",
                        "**.com.kg** — 10 эсе арзан, бирок узунураак жана көбүрөөк чаташтырылат.",
                        "**.com** — бир нече өлкөдө иштейсиз. Мындай доменди [биз каттап беребиз](/solutions/additional/domains).",
                    ],
                },
                { type: "p", text: ".kg домени өзү эле сайтты издөөдө көтөрбөйт: мазмун жана [SEO](/career/blog/seo-s-chego-nachat) чечет." },
                { type: "h2", id: "kak-zaregistrirovat", text: "Кантип каттоо керек: 5 кадам" },
                {
                    type: "list",
                    ordered: true,
                    items: [
                        "**Атты текшериңиз** — [WHOIS](https://www.cctld.kg/ru/whois) аркылуу. Латын тамгалары, сандар жана дефис болот, эң аз 2 белги.",
                        "**Аккаунт (PID) ачыңыз** — cctld.kg сайтында, анан почтаңызды ырастаңыз.",
                        "**Ээсинин карточкасын толтуруңуз** — паспорт маалыматы жана ИНН. Ансыз домен сатып алууга болбойт.",
                        "**Балансты толуктаңыз:** MegaPay, О! Деньги, Balance, карта же банк которуусу.",
                        "**Атты тандап, эки DNS-серверди жазыңыз** — аларды хостингиңиз берет. Анан баланстан төлөңүз.",
                    ],
                },
                { type: "h2", id: "kak-ne-poteryat", text: "Доменди кантип жоготпоо керек" },
                {
                    type: "list",
                    items: [
                        "**Ээси — сиз.** Домен подрядчикке катталса, аны анын расмий каты менен гана өткөрүп алса болот.",
                        "**Алдын ала узартыңыз.** Мөөнөтү бүтсө, домен өчүрүлөт. Дагы 30 күн ичинде кайтарса болот, андан кийин каттоо жокко чыгарылат.",
                        "**Автотөлөмдү күйгүзүп**, баланста акча кармаңыз.",
                    ],
                },
                { type: "callout", tone: "info", title: "Биз эмне менен жардам беребиз", text: ".kg домендерин азырынча каттабайбыз. Бирок сатып алган доменди сайтка туташтырып, почтаны тууралайбыз — 1 899 сомдон, бир жолу." },
            ],
        },
    },
};
