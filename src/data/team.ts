import type { Locale } from "@/i18n/routing";

/**
 * Команда Asman Tech: блок «Developers» внизу /career и личные страницы /career/team/<slug>.
 * Имена — латиницей, как их пишут сами люди; так же их стоит указывать в LinkedIn/GitHub,
 * чтобы поисковики связали профили. slug — якорь на странице: /career#<slug>.
 * sameAs — ссылки на профили (LinkedIn, GitHub, Telegram), когда человек их даст.
 */
/** Текст: одна строка для всех языков (название вуза, курса) или перевод на каждый */
export type Text = string | Record<Locale, string>;

export type Education = {
    school: Text;
    /** Направление / степень */
    program?: Text;
    /** «2023 — 2027» */
    years?: string;
    /** Логотип: файл в public/team/, например "/team/auca.png" (квадратный, от 96×96) */
    logo?: string;
    url?: string;
};

export type Course = { title: Text; provider?: string; year?: string; url?: string };

export type Achievement = { title: Text; note?: Text; year?: string; url?: string };

export type TeamMember = {
    slug: string;
    name: string;
    role: Record<Locale, string>;
    /** Роль на английском для Schema.org (jobTitle) */
    jobTitle: string;
    founder?: boolean;
    /**
     * Имя кириллицей — люди ищут и так («Нурмухамед Абдумомун уулу»).
     * Порядок слов задаёт displayName: ru — фамилия, затем имя; kg и en — имя, затем фамилия.
     */
    cyrillic: { given: string; family?: string };
    /** Телефон в международном формате (для ссылки tel: и Schema.org) */
    phone?: string;
    /** Этот же номер есть в WhatsApp — рядом с телефоном появится ссылка wa.me */
    whatsapp?: boolean;
    /** Другие компании человека, кроме Asman Tech (Schema.org worksFor) */
    organizations?: string[];
    /** Профили в соцсетях: показываются на карточке и попадают в sameAs */
    sameAs?: string[];

    // ---- Личная страница. Пустые разделы не показываются. Только правда: что не подтверждено — не пишем ----
    /** Фото: файл в public/team/, например "/team/nurmukhamed.jpg" (квадратное, 800×800) — оно же превью ссылки */
    photo?: string;
    /** 1–2 предложения о человеке */
    bio?: Record<Locale, string>;
    education?: Education[];
    courses?: Course[];
    achievements?: Achievement[];
    skills?: string[];
};

export const TEAM: TeamMember[] = [
    {
        slug: "nurmukhamed-abdumomun-uulu",
        name: "Nurmukhamed Abdumomun uulu",
        cyrillic: { given: "Нурмухамед", family: "Абдумомун уулу" },
        role: { ru: "Основатель и CEO", en: "Founder & CEO", kg: "Негиздөөчү жана CEO" },
        jobTitle: "Founder & CEO",
        organizations: ["Asman Group"],
        founder: true,
        phone: "+996778300405",
        whatsapp: true,
        bio: {
            ru: "Основатель и CEO Asman Group и Asman Tech в Кыргызстане.",
            en: "Founder & CEO of Asman Group and Asman Tech in Kyrgyzstan.",
            kg: "Кыргызстандагы Asman Group жана Asman Tech компанияларынын негиздөөчүсү жана CEO.",
        },
        education: [
            {
                school: {
                    ru: "Американский университет в Центральной Азии (АУЦА)",
                    en: "American University of Central Asia (AUCA)",
                    kg: "Борбордук Азиядагы Америка университети (АУЦА)",
                },
                program: {
                    ru: "Прикладная математика и информатика",
                    en: "Applied Mathematics & Informatics",
                    kg: "Колдонмо математика жана информатика",
                },
                url: "https://auca.kg",
                logo: "/images/partners/auca.png",
            },
            { school: "MITx", program: "MicroMasters · Data Science", url: "https://micromasters.mit.edu" },
        ],
    },
    {
        slug: "nurmukhammed-umarov",
        name: "Nurmukhammed Umarov",
        cyrillic: { given: "Нурмухаммед", family: "Умаров" },
        role: { ru: "Сооснователь", en: "Co-founder", kg: "Тең негиздөөчү" },
        jobTitle: "Co-founder",
        founder: true,
    },
    {
        slug: "azat-nurbekov",
        name: "Azat Nurbekov",
        cyrillic: { given: "Азат", family: "Нурбеков" },
        role: { ru: "Senior-разработчик", en: "Senior Developer", kg: "Senior-иштеп чыгуучу" },
        jobTitle: "Senior Developer",
    },
    {
        slug: "nursultan-elemanov",
        name: "Nursultan Elemanov",
        cyrillic: { given: "Нурсултан", family: "Элеманов" },
        role: { ru: "Специалист по машинному обучению", en: "Machine Learning Specialist", kg: "Машиналык окутуу боюнча адис" },
        jobTitle: "Machine Learning Specialist",
    },
    {
        slug: "adil-akhmetov",
        name: "Adil Akhmetov",
        cyrillic: { given: "Адил", family: "Ахметов" },
        role: { ru: "Frontend-разработчик", en: "Frontend Developer", kg: "Frontend-иштеп чыгуучу" },
        jobTitle: "Frontend Developer",
    },
    {
        slug: "aktan-asankulov",
        name: "Aktan Asankulov",
        cyrillic: { given: "Актан", family: "Асанкулов" },
        role: { ru: "Backend-разработчик", en: "Backend Developer", kg: "Backend-иштеп чыгуучу" },
        jobTitle: "Backend Developer",
    },
    {
        slug: "temirmyrza",
        name: "Temirmyrza",
        cyrillic: { given: "Темирмырза" },
        role: { ru: "Frontend-разработчик", en: "Frontend Developer", kg: "Frontend-иштеп чыгуучу" },
        jobTitle: "Frontend Developer",
    },
];

export const TEAM_COPY: Record<Locale, { title: string; lead: string }> = {
    ru: { title: "Developers", lead: "Люди, которые делают проекты Asman Tech." },
    en: { title: "Developers", lead: "The people who build Asman Tech projects." },
    kg: { title: "Developers", lead: "Asman Tech долбоорлорун жасаган адамдар." },
};

export const TEAM_BASE = "/career/team";

export const getMember = (slug: string) => TEAM.find((m) => m.slug === slug);

export const profilePath = (m: TeamMember) => `${TEAM_BASE}/${m.slug}`;

export const text = (t: Text, locale: Locale) => (typeof t === "string" ? t : t[locale]);

/** Есть ли на странице что-то кроме имени и роли. Пустые профили закрыты от индексации и не попадают в sitemap */
export const hasProfile = (m: TeamMember) =>
    Boolean(m.bio || m.education?.length || m.courses?.length || m.achievements?.length || m.skills?.length);

export const PROFILE_UI: Record<
    Locale,
    { education: string; courses: string; achievements: string; skills: string; team: string; soon: string; description: (name: string, role: string) => string }
> = {
    ru: {
        education: "Образование",
        courses: "Курсы и сертификаты",
        achievements: "Достижения",
        skills: "Навыки",
        team: "Команда",
        soon: "Профиль скоро дополним.",
        description: (name, role) => `${name} — ${role[0].toLowerCase() + role.slice(1)} в Asman Tech, студии разработки в Бишкеке.`,
    },
    en: {
        education: "Education",
        courses: "Courses & certificates",
        achievements: "Achievements",
        skills: "Skills",
        team: "Team",
        soon: "More on this profile soon.",
        description: (name, role) => `${name}, ${role} at Asman Tech, a development studio in Bishkek.`,
    },
    kg: {
        education: "Билими",
        courses: "Курстар жана сертификаттар",
        achievements: "Жетишкендиктер",
        skills: "Көндүмдөр",
        team: "Команда",
        soon: "Профиль жакында толукталат.",
        description: (name, role) => `${name} — Asman Tech студиясында ${role[0].toLowerCase() + role.slice(1)}, Бишкек.`,
    },
};

/** Имя для страницы: en — латиницей; ru — «Абдумомун уулу Нурмухамед»; kg — «Нурмухамед Абдумомун уулу» */
export function displayName(m: TeamMember, locale: Locale): string {
    if (locale === "en") return m.name;
    const { given, family } = m.cyrillic;
    if (!family) return given;
    return locale === "ru" ? `${family} ${given}` : `${given} ${family}`;
}

/** Другие написания имени для Schema.org alternateName (оба порядка кириллицей) */
export function alternateNames(m: TeamMember): string[] {
    return [...new Set([displayName(m, "kg"), displayName(m, "ru")])].filter((n) => n !== m.name);
}

/** Инициалы для аватара без фото: «Nurmukhamed Abdumomun uulu» → «NA» */
export function initials(name: string): string {
    return name
        .split(/\s+/)
        .filter((w) => /^[A-ZА-ЯЁ]/.test(w))
        .slice(0, 2)
        .map((w) => w[0])
        .join("");
}

/** Ссылка на чат в WhatsApp по номеру телефона */
export const whatsappUrl = (phone: string) => `https://wa.me/${phone.replace(/\D/g, "")}`;

/** «+996778300405» → «+996 778 300 405» */
export function formatPhone(phone: string): string {
    const m = /^\+996(\d{3})(\d{3})(\d{3})$/.exec(phone);
    return m ? `+996 ${m[1]} ${m[2]} ${m[3]}` : phone;
}

/** Подпись ссылки на профиль по домену */
export function profileLabel(url: string): string {
    const host = new URL(url).hostname.replace(/^www\./, "");
    const known: Record<string, string> = { "instagram.com": "Instagram", "linkedin.com": "LinkedIn", "github.com": "GitHub", "t.me": "Telegram" };
    return known[host] ?? host;
}
