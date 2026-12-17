import type { Locale } from "@/i18n/routing";

/**
 * Команда Asman Tech (блок «Developers» внизу /career + разметка Person для поиска по имени).
 * Имена — латиницей, как их пишут сами люди; так же их стоит указывать в LinkedIn/GitHub,
 * чтобы поисковики связали профили. slug — якорь на странице: /career#<slug>.
 * sameAs — ссылки на профили (LinkedIn, GitHub, Telegram), когда человек их даст.
 */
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
    /** Профили в соцсетях: показываются на карточке и попадают в sameAs */
    sameAs?: string[];
};

export const TEAM: TeamMember[] = [
    {
        slug: "nurmukhamed-abdumomun-uulu",
        name: "Nurmukhamed Abdumomun uulu",
        cyrillic: { given: "Нурмухамед", family: "Абдумомун уулу" },
        role: { ru: "Основатель", en: "Founder", kg: "Негиздөөчү" },
        jobTitle: "Founder",
        founder: true,
        phone: "+996778300405",
        sameAs: ["https://www.instagram.com/nurmukhamed_ab/"],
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
        slug: "azaz-nurbekov",
        name: "Azaz Nurbekov",
        cyrillic: { given: "Азаз", family: "Нурбеков" },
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
