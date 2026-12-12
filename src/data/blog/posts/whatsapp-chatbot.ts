import type { BlogPost } from "../types";

// Источник: страница /solutions/ai-chatbots/whatsapp и тарифы AI-чатботов.
export const whatsappChatbot: BlogPost = {
    slug: "chatbot-dlya-whatsapp",
    date: "2026-12-13",
    category: "ai",
    service: { href: "/solutions/ai-chatbots/whatsapp", label: { ru: "AI-чатбот для WhatsApp", en: "AI chatbot for WhatsApp", kg: "WhatsApp үчүн AI-чатбот" } },
    locales: {
        ru: {
            title: "AI-чатбот для WhatsApp: что нужно и сколько стоит",
            description:
                "Как работает AI-чатбот в WhatsApp, что нужно от бизнеса для запуска, сколько стоит разработка и ежемесячный тариф и что бот делает, если не знает ответа.",
            tldr: [
                "Бот отвечает клиентам в WhatsApp **24/7** по базе знаний вашей компании, принимает заказы и записывает на услуги.",
                "Нужен номер в **официальном WhatsApp Business API** — поможем подключить и пройти проверку.",
                "Запуск — **29 000 сом**, дальше тариф от **4 900 сом в месяц**.",
                "Не знает ответа — передаёт диалог менеджеру или берёт контакты клиента.",
            ],
            blocks: [
                { type: "p", text: "Клиенты пишут в WhatsApp ночью, в выходные и в час пик — когда менеджеру некогда. Часть таких сообщений остаётся без ответа, и клиент уходит туда, где ответили быстрее. AI-чатбот закрывает эту дыру." },
                { type: "h2", id: "chto-umeet", text: "Что умеет бот" },
                {
                    type: "list",
                    items: [
                        "Понимает вопросы в свободной форме — клиенту не нужно нажимать кнопки по меню.",
                        "Отвечает по **базе знаний вашей компании**: услуги, цены, адреса, частые вопросы.",
                        "Принимает заказы и записывает на услуги.",
                        "Если не знает ответа — **передаёт диалог менеджеру** или собирает контакты клиента.",
                    ],
                },
                { type: "p", text: "Работает на современных AI-моделях: OpenAI, Claude, Gemini, DeepSeek." },
                { type: "h2", id: "chto-nuzhno", text: "Что нужно от вас" },
                {
                    type: "list",
                    ordered: true,
                    items: [
                        "**Номер в WhatsApp Business API.** Это официальный канал Meta для бизнеса, а не обычное приложение WhatsApp Business. Поможем подключить и пройти проверку.",
                        "**Материалы для базы знаний:** услуги, цены, условия, ответы на частые вопросы. Соберём базу вместе с вами.",
                        "**Участие в тестировании:** бота проверяем на реальных вопросах ваших клиентов и донастраиваем.",
                    ],
                },
                { type: "h2", id: "etapy", text: "Как проходит запуск" },
                { type: "p", text: "Обсуждение → сбор базы знаний → разработка → тестирование на реальных вопросах → запуск → сопровождение. Точный срок зависит от сценариев и интеграций — называем его после обсуждения, а не «на глаз»." },
                { type: "h2", id: "cena", text: "Сколько стоит" },
                {
                    type: "table",
                    head: ["", "Разработка и запуск", "Standard / мес.", "Pro / мес."],
                    rows: [
                        ["**Чатбот для WhatsApp**", "29 000 сом", "4 900 сом", "8 900 сом"],
                        ["**All-in-One** — сайт, WhatsApp и Instagram сразу", "59 000 сом", "9 900 сом", "19 900 сом"],
                    ],
                    caption: "Разработка оплачивается один раз, тариф — ежемесячно. В тариф входят работа бота 24/7, сопровождение и обновление базы знаний.",
                },
                { type: "callout", tone: "info", title: "Поменялись цены или условия?", text: "Обновим базу знаний по вашему запросу. В All-in-One изменения сразу действуют во всех каналах." },
                { type: "h2", id: "komu", text: "Кому это особенно полезно" },
                { type: "p", text: "Бизнесу, где много однотипных вопросов в мессенджере: «сколько стоит», «есть ли в наличии», «как записаться», «где вы находитесь». Типовые вопросы закрывает бот, а команда занимается сложными заявками." },
                { type: "callout", tone: "good", title: "Начнём?", text: "Расскажите, какие вопросы клиенты задают чаще всего, — покажем, как бот будет на них отвечать." },
            ],
        },
        en: {
            title: "AI Chatbot for WhatsApp: What You Need and the Cost",
            description:
                "How an AI chatbot works in WhatsApp, what you need to launch it, what development and the monthly plan cost, and what the bot does when it doesn't know.",
            tldr: [
                "The bot answers customers in WhatsApp **24/7** using your company's knowledge base, takes orders and books appointments.",
                "You need a number on the **official WhatsApp Business API** — we'll help connect it and pass verification.",
                "Launch is **29,000 KGS**, then a plan from **4,900 KGS per month**.",
                "If it doesn't know the answer, it hands the chat to a manager or collects the customer's contacts.",
            ],
            blocks: [
                { type: "p", text: "Customers message on WhatsApp at night, on weekends and at rush hour — when managers are busy. Some of those messages go unanswered, and the customer leaves for whoever replied faster. An AI chatbot closes that gap." },
                { type: "h2", id: "chto-umeet", text: "What the bot can do" },
                {
                    type: "list",
                    items: [
                        "Understands free-form questions — customers don't have to tap through menus.",
                        "Answers from **your company's knowledge base**: services, prices, addresses, FAQs.",
                        "Takes orders and books appointments.",
                        "If it doesn't know the answer, it **hands the chat to a manager** or collects the customer's contacts.",
                    ],
                },
                { type: "p", text: "It runs on modern AI models: OpenAI, Claude, Gemini, DeepSeek." },
                { type: "h2", id: "chto-nuzhno", text: "What we need from you" },
                {
                    type: "list",
                    ordered: true,
                    items: [
                        "**A number on the WhatsApp Business API.** This is Meta's official business channel, not the regular WhatsApp Business app. We'll help connect it and pass verification.",
                        "**Material for the knowledge base:** services, prices, terms, answers to common questions. We'll build the knowledge base together with you.",
                        "**A part in testing:** we check the bot on your customers' real questions and fine-tune it.",
                    ],
                },
                { type: "h2", id: "etapy", text: "How the launch goes" },
                { type: "p", text: "Discussion → knowledge base → development → testing on real questions → launch → ongoing support. The exact timeline depends on scenarios and integrations — we name it after the discussion, not by guesswork." },
                { type: "h2", id: "cena", text: "What it costs" },
                {
                    type: "table",
                    head: ["", "Development & launch", "Standard / mo", "Pro / mo"],
                    rows: [
                        ["**WhatsApp chatbot**", "29,000 KGS", "4,900 KGS", "8,900 KGS"],
                        ["**All-in-One** — website, WhatsApp and Instagram at once", "59,000 KGS", "9,900 KGS", "19,900 KGS"],
                    ],
                    caption: "Development is paid once, the plan monthly. The plan covers the bot running 24/7, support and knowledge base updates.",
                },
                { type: "callout", tone: "info", title: "Prices or terms changed?", text: "We update the knowledge base on request. With All-in-One, changes apply across all channels at once." },
                { type: "h2", id: "komu", text: "Who benefits most" },
                { type: "p", text: "Businesses that get lots of repetitive questions in messengers: \"how much\", \"is it in stock\", \"how do I book\", \"where are you\". The bot handles the routine questions, and the team focuses on complex requests." },
                { type: "callout", tone: "good", title: "Shall we start?", text: "Tell us which questions customers ask most often — we'll show you how the bot will answer them." },
            ],
        },
        kg: {
            title: "WhatsApp үчүн AI-чатбот: эмне керек жана канча турат",
            description:
                "WhatsApp'тагы AI-чатбот кантип иштейт, бизнеске ишке киргизүү үчүн эмне керек, иштеп чыгуу жана ай сайынкы тариф канча турат жана бот жоопту билбесе эмне кылат.",
            tldr: [
                "Бот кардарларга WhatsApp'та компанияңыздын билим базасы боюнча **24/7** жооп берет, буйрутмаларды кабыл алат жана кызматтарга жазат.",
                "**Расмий WhatsApp Business API'деги** номер керек — туташтырууга жана текшерүүдөн өтүүгө жардам беребиз.",
                "Ишке киргизүү — **29 000 сом**, андан кийин тариф айына **4 900 сомдон**.",
                "Жоопту билбесе — диалогду менеджерге өткөрөт же кардардын байланыштарын алат.",
            ],
            blocks: [
                { type: "p", text: "Кардарлар WhatsApp'ка түнү, дем алыш күндөрү жана эң бош эмес убакта жазышат — менеджерге убакыт жок кезде. Мындай билдирүүлөрдүн бир бөлүгү жоопсуз калат, кардар тезирээк жооп берген жакка кетет. AI-чатбот ушул боштукту жабат." },
                { type: "h2", id: "chto-umeet", text: "Бот эмнелерди жасай алат" },
                {
                    type: "list",
                    items: [
                        "Эркин формадагы суроолорду түшүнөт — кардарга меню баскычтарын басуунун кереги жок.",
                        "**Компанияңыздын билим базасы** боюнча жооп берет: кызматтар, баалар, даректер, көп берилүүчү суроолор.",
                        "Буйрутмаларды кабыл алат жана кызматтарга жазат.",
                        "Жоопту билбесе — **диалогду менеджерге өткөрөт** же кардардын байланыштарын чогултат.",
                    ],
                },
                { type: "p", text: "Заманбап AI-моделдеринде иштейт: OpenAI, Claude, Gemini, DeepSeek." },
                { type: "h2", id: "chto-nuzhno", text: "Сизден эмне керек" },
                {
                    type: "list",
                    ordered: true,
                    items: [
                        "**WhatsApp Business API'деги номер.** Бул кадимки WhatsApp Business тиркемеси эмес, Meta'нын бизнес үчүн расмий каналы. Туташтырууга жана текшерүүдөн өтүүгө жардам беребиз.",
                        "**Билим базасы үчүн материалдар:** кызматтар, баалар, шарттар, көп берилүүчү суроолорго жооптор. Базаны сиз менен бирге чогултабыз.",
                        "**Тестирлөөгө катышуу:** ботту кардарларыңыздын чыныгы суроолорунда текшерип, тактайбыз.",
                    ],
                },
                { type: "h2", id: "etapy", text: "Ишке киргизүү кантип өтөт" },
                { type: "p", text: "Талкуулоо → билим базасын чогултуу → иштеп чыгуу → чыныгы суроолордо текшерүү → ишке киргизүү → колдоо. Так мөөнөт сценарийлерге жана интеграцияларга жараша болот — аны «көз менен» эмес, талкуулагандан кийин айтабыз." },
                { type: "h2", id: "cena", text: "Канча турат" },
                {
                    type: "table",
                    head: ["", "Иштеп чыгуу жана ишке киргизүү", "Standard / ай", "Pro / ай"],
                    rows: [
                        ["**WhatsApp үчүн чатбот**", "29 000 сом", "4 900 сом", "8 900 сом"],
                        ["**All-in-One** — сайт, WhatsApp жана Instagram бирден", "59 000 сом", "9 900 сом", "19 900 сом"],
                    ],
                    caption: "Иштеп чыгуу бир жолу төлөнөт, тариф — ай сайын. Тарифке боттун 24/7 иштеши, колдоо жана билим базасын жаңылоо кирет.",
                },
                { type: "callout", tone: "info", title: "Баалар же шарттар өзгөрдүбү?", text: "Билим базасын сиздин суроо-талабыңыз боюнча жаңылайбыз. All-in-One'до өзгөрүүлөр дароо бардык каналдарда иштейт." },
                { type: "h2", id: "komu", text: "Бул кимге өзгөчө пайдалуу" },
                { type: "p", text: "Мессенджерде бир түрдүү суроолор көп болгон бизнеске: «канча турат», «барбы», «кантип жазылам», «кайда жайгашкансыздар». Типтүү суроолорду бот жабат, ал эми команда татаал өтүнмөлөр менен алектенет." },
                { type: "callout", tone: "good", title: "Баштайлыбы?", text: "Кардарлар эң көп кандай суроолорду беришерин айтыңыз — бот аларга кантип жооп берерин көрсөтөбүз." },
            ],
        },
    },
};
