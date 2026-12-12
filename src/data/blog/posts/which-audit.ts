import type { BlogPost } from "../types";

// Источник: src/app/[locale]/solutions/security-audit/audit-data.ts — цены, сроки (сумма дней по этапам), «когда нужен», результат.
export const whichAudit: BlogPost = {
    slug: "kakoj-audit-nuzhen",
    date: "2026-12-13",
    category: "audit",
    service: { href: "/solutions/security-audit", label: { ru: "Аудит сайтов", en: "Website audits", kg: "Сайттардын аудити" } },
    locales: {
        ru: {
            title: "Какой аудит нужен вашему сайту",
            description: "Четыре аудита за 2–10 дней: скорость, интерфейс, код и безопасность. Как выбрать по симптому, сколько стоит и что вы получите.",
            tldr: [
                "Выбирайте аудит **по симптому**: медленно, мало заявок, тяжело развивать, важна защита.",
                "Цены — от **9 900 до 29 900 сом**, сроки — от 2 до 10 дней.",
                "В проекте ничего не меняем: доступ только на чтение.",
            ],
            cta: "Опишите, что беспокоит в проекте, — подскажем, какой аудит нужен.",
            blocks: [
                { type: "h2", id: "vybor", text: "Выбор по симптому" },
                {
                    type: "table",
                    head: ["Что беспокоит", "Аудит", "Цена", "Срок"],
                    rows: [
                        ["Сайт долго грузится, низкие оценки PageSpeed", "[Скорости](/solutions/security-audit/performance-audit)", "9 900 сом", "2 дня"],
                        ["Трафик есть, а заявок мало", "[UI/UX](/solutions/security-audit/ui-ux-audit)", "11 900 сом", "3 дня"],
                        ["Проект достался от другой команды, новые функции добавляются всё медленнее", "[Кода](/solutions/security-audit/code-audit)", "11 900 сом", "3 дня"],
                        ["Храните данные клиентов и платежи, партнёры требуют проверку", "[Безопасности](/solutions/security-audit/security-audit)", "29 900 сом", "10 дней"],
                    ],
                },
                { type: "h2", id: "rezultat", text: "Что вы получите" },
                {
                    type: "list",
                    items: [
                        "Отчёт: найденные проблемы по приоритетам — сначала то, что мешает сильнее всего.",
                        "План исправлений, который можно передать вашим разработчикам.",
                        "Разбор результатов с вашей командой.",
                        "После аудита безопасности — повторная проверка исправлений.",
                    ],
                },
                { type: "callout", tone: "info", title: "Исправлять будете сами?", text: "Можно: план написан для разработчиков. Или исправления сделаем мы — отдельной работой." },
            ],
        },
        en: {
            title: "Which Audit Does Your Website Need",
            description: "Four audits in 2–10 days: speed, interface, code and security. How to choose by symptom, what it costs, and what you get.",
            tldr: [
                "Choose the audit **by symptom**: slow, few leads, hard to develop, security matters.",
                "Prices range from **9,900 to 29,900 KGS**, timelines from 2 to 10 days.",
                "We change nothing in the project: read-only access.",
            ],
            cta: "Tell us what worries you about the project — we'll tell you which audit you need.",
            blocks: [
                { type: "h2", id: "vybor", text: "Choose by symptom" },
                {
                    type: "table",
                    head: ["What worries you", "Audit", "Price", "Timeline"],
                    rows: [
                        ["The site loads slowly, low PageSpeed scores", "[Speed](/solutions/security-audit/performance-audit)", "9,900 KGS", "2 days"],
                        ["There's traffic but few leads", "[UI/UX](/solutions/security-audit/ui-ux-audit)", "11,900 KGS", "3 days"],
                        ["Inherited the project, new features take longer and longer", "[Code](/solutions/security-audit/code-audit)", "11,900 KGS", "3 days"],
                        ["You store customer data and payments, partners require a check", "[Security](/solutions/security-audit/security-audit)", "29,900 KGS", "10 days"],
                    ],
                },
                { type: "h2", id: "rezultat", text: "What you get" },
                {
                    type: "list",
                    items: [
                        "A report: issues ranked by priority — what hurts most comes first.",
                        "A fix plan you can hand to your developers.",
                        "A walkthrough of the results with your team.",
                        "After a security audit — a re-check of the fixes.",
                    ],
                },
                { type: "callout", tone: "info", title: "Fixing it yourselves?", text: "You can: the plan is written for developers. Or we can do the fixes as separate work." },
            ],
        },
        kg: {
            title: "Сайтыңызга кайсы аудит керек",
            description: "2–10 күндүк төрт аудит: ылдамдык, интерфейс, код жана коопсуздук. Белгиси боюнча кантип тандоо, баасы канча жана эмне аласыз.",
            tldr: [
                "Аудитти **белгиси боюнча** тандаңыз: жай, өтүнмө аз, өнүктүрүү кыйын, коргоо маанилүү.",
                "Баалар — **9 900 сомдон 29 900 сомго** чейин, мөөнөттөр — 2ден 10 күнгө чейин.",
                "Долбоордо эч нерсе өзгөртпөйбүз: кирүү окуу үчүн гана.",
            ],
            cta: "Долбоордо эмне тынчсыздандырып жатканын жазыңыз — кайсы аудит керек экенин айтабыз.",
            blocks: [
                { type: "h2", id: "vybor", text: "Белгиси боюнча тандоо" },
                {
                    type: "table",
                    head: ["Эмне тынчсыздандырат", "Аудит", "Баасы", "Мөөнөтү"],
                    rows: [
                        ["Сайт жай жүктөлөт, PageSpeed баалары төмөн", "[Ылдамдык](/solutions/security-audit/performance-audit)", "9 900 сом", "2 күн"],
                        ["Трафик бар, бирок өтүнмө аз", "[UI/UX](/solutions/security-audit/ui-ux-audit)", "11 900 сом", "3 күн"],
                        ["Долбоор башка командадан калган, жаңы функциялар барган сайын жай кошулат", "[Код](/solutions/security-audit/code-audit)", "11 900 сом", "3 күн"],
                        ["Кардарлардын маалыматын жана төлөмдөрүн сактайсыз, өнөктөштөр текшерүү талап кылат", "[Коопсуздук](/solutions/security-audit/security-audit)", "29 900 сом", "10 күн"],
                    ],
                },
                { type: "h2", id: "rezultat", text: "Эмне аласыз" },
                {
                    type: "list",
                    items: [
                        "Отчёт: табылган көйгөйлөр артыкчылыгы боюнча — адегенде эң көп тоскоол болгону.",
                        "Иштеп чыгуучуларыңызга өткөрүп берсе боло турган оңдоо планы.",
                        "Натыйжаларды командаңыз менен талкуулоо.",
                        "Коопсуздук аудитинен кийин — оңдоолорду кайра текшерүү.",
                    ],
                },
                { type: "callout", tone: "info", title: "Өзүңүз оңдойсузбу?", text: "Болот: план иштеп чыгуучулар үчүн жазылган. Же оңдоолорду өзүнчө иш катары биз жасайбыз." },
            ],
        },
    },
};
