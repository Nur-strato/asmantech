/* ============================================================
   ПРОЕКТЫ — один список на весь сайт:
     · /projects             — сетка карточек
     · /projects/<slug>      — страница кейса с описанием и Interactive Demo
     · главная, SELECTED WORK — проекты с featured: true
   ============================================================ */

export type ProjectCategory = "websites" | "applications" | "branding";

export interface Project {
    /** Адрес страницы: /projects/<slug>. Латиница, цифры и дефис */
    slug: string;
    title: string;
    /** Для фильтров и подписи */
    category: ProjectCategory;
    /** Короткий тип проекта: «Сайт строительной компании» */
    type: string;
    /** Одна фраза — под карточкой и под заголовком страницы (на русском, переводы в messages/en.json и kg.json) */
    summary: string;
    /** Абзацы «О проекте» (задача, решение, результат) на странице кейса */
    about: string[];
    /** Обложка: "/projects/<slug>/cover.jpg" или https://images.unsplash.com/... */
    cover: string;
    /** Цвет проекта: свечение, кнопки */
    accent: string;
    year: string;
    /** Что делали: «UX/UI», «Next.js», «Админ-панель» */
    services: string[];
    /** Связанная страница услуги для внутренней перелинковки */
    relatedServiceHref: string;
    relatedServiceLabel: string;
    /** Живой сайт проекта (кнопка «Открыть сайт» и строка адреса в демо) */
    link?: string;
    /** Что открывать в Interactive Demo */
    demo?: string;
    /** Скриншоты: ["/projects/<slug>/shots/01.jpg", ...] */
    shots?: string[];
    /** Показывать в слайдере SELECTED WORK на главной */
    featured?: boolean;
}

export const PROJECTS: Project[] = [
    {
        slug: "aucahack",
        title: "AUCAHACK",
        category: "applications",
        type: "Образовательная платформа для студентов АУЦА",
        summary:
            "Интеллектуальная академическая платформа для студентов АУЦА: планирование расписания, рейтинг преподавателей и калькулятор GPA.",
        about: [
            "Задача: студентам Американского Университета в Центральной Азии требовалась единая цифровая экосистема для подбора курсов, анализа нагрузки по семестрам и прогнозирования академического рейтинга GPA без разрозненных таблиц.",
            "Решение: команда Asman Tech спроектировала и разработала веб-приложение с конструктором расписания, базой отзывов о курсах и преподавателях, мгновенным расчётом GPA и адаптивным интерфейсом под смартфоны.",
            "Результат: платформа стала повседневным академическим инструментом студентов, сократив время на составление расписания и упростив навигацию по учебным программам.",
        ],
        cover: "/projects/aucahack/cover.jpg",
        accent: "#FACC15",
        year: "2025",
        services: ["UX/UI", "Next.js", "TypeScript", "Веб-приложение"],
        relatedServiceHref: "/solutions/web-dev",
        relatedServiceLabel: "Разработка сайтов",
        link: "https://aucahack.com",
        demo: "/projects/aucahack/demo/index.html",
        featured: true,
    },
    {
        slug: "konurat",
        title: "Konurat Construction",
        category: "websites",
        type: "Сайт строительной компании",
        summary:
            "Корпоративный сайт и система привлечения клиентов для строительно-девелоперского холдинга с каталогом объектов и заявками.",
        about: [
            "Задача: создать статусный цифровой образ для строительной компании Konurat Construction, презентовать жилые и коммерческие объекты и выстроить стабильный поток обращений в отдел продаж.",
            "Решение: разработали быстрый корпоративный сайт с презентацией проектов, интерактивной структурой каталога, формами консультации и сквозной аналитикой лидов.",
            "Результат: компания получила современную цифровую витрину, адаптированную под мобильный трафик из рекламы и поисковых систем Google и Яндекса.",
        ],
        cover: "/projects/konurat/cover.jpg",
        accent: "#22C55E",
        year: "2025",
        services: ["UX/UI", "Next.js", "Корпоративный сайт", "SEO-база"],
        relatedServiceHref: "/solutions/web-dev",
        relatedServiceLabel: "Разработка сайтов",
        link: "https://Konurat-Construction.kg",
        demo: "/projects/konurat/demo/index.html",
        featured: true,
    },
    {
        slug: "proquiz",
        title: "ProQuizKG",
        category: "websites",
        type: "Платформа межвузовской лиги",
        summary:
            "Турнирная платформа в реальном времени с синхронизацией счёта и личными кабинетами команд для более чем 20 университетов.",
        about: [
            "Задача: автоматизировать проведение масштабных межвузовских интеллектуальных турниров в Кыргызстане с одновременным участием десятков команд и мгновенным обновлением таблицы лидеров.",
            "Решение: спроектировали высоконагруженный бекенд, панель управления раундами для организаторов, личные кабинеты команд и систему подсчёта рейтинговых баллов в реальном времени.",
            "Результат: платформа успешно обслуживает серии межвузовских сезонов, полностью устранив ручной подсчёт и задержки в публикации результатов.",
        ],
        cover: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2000&auto=format&fit=crop",
        accent: "#3B82F6",
        year: "2025",
        services: ["UX/UI", "Next.js", "FastAPI", "Админ-панель"],
        relatedServiceHref: "/solutions/additional/admin-panel",
        relatedServiceLabel: "Админ-панель",
        link: "https://proquiz.kg",
        demo: "/embed/proquiz",
        featured: true,
    },
    {
        slug: "alfapark",
        title: "Alfa Park",
        category: "websites",
        type: "Сайт таксопарка WB Такси",
        summary:
            "Платформа привлечения водителей для официального партнёра WB Такси: калькулятор дохода, онлайн-регистрация с документами и CRM.",
        about: [
            "Задача: ускорить набор и подключение новых водителей для крупного таксопарка, снизив нагрузку на менеджеров при проверке документов и расчёте условий работы.",
            "Решение: создали конверсионный сайт с интерактивным калькулятором заработка, пошаговой онлайн-анкетой с загрузкой документов и встроенной CRM-панелью менеджера на Supabase.",
            "Результат: путь водителя от первого визита до заявки сократился до нескольких минут, а все анкеты и статусы обрабатываются в единой системе.",
        ],
        cover: "/projects/alfapark/cover.jpg",
        accent: "#EC4899",
        year: "2026",
        services: ["UX/UI", "Next.js", "Supabase", "Админ-панель"],
        relatedServiceHref: "/solutions/web-dev",
        relatedServiceLabel: "Разработка сайтов",
        demo: "/projects/alfapark/demo/index.html",
        featured: true,
    },
    {
        slug: "quizclub",
        title: "AUCA Quiz Club",
        category: "websites",
        type: "Сайт интеллектуальной лиги АУЦА",
        summary:
            "Турнирный портал студенческой интеллектуальной лиги: регистрация команд, таблицы по этапам и закрытая панель организатора с экспортом Excel.",
        about: [
            "Задача: перевести регистрацию команд, расписание игр и сезонный рейтинг AUCA Quiz Club из разрозненных форм в единый удобный веб-портал.",
            "Решение: реализовали сайт на Next.js и Prisma с онлайн-регистрацией команд с выбором капитана, поэтапными турнирными таблицами и защищённой админ-панелью с выгрузкой в Excel.",
            "Результат: организаторы экономят часы ручной подготовки к каждой игре, а участники видят актуальные результаты и расписание в один клик.",
        ],
        cover: "/projects/quizclub/cover.jpg",
        accent: "#0097B2",
        year: "2026",
        services: ["UX/UI", "Next.js", "Prisma", "Админ-панель"],
        relatedServiceHref: "/solutions/additional/admin-panel",
        relatedServiceLabel: "Админ-панель",
        demo: "/projects/quizclub/demo/index.html",
        featured: true,
    },
    {
        slug: "allquiz",
        title: "AllQuiz",
        category: "applications",
        type: "Платформа для квиз-турниров",
        summary:
            "Интерактивный движок для квиз-турниров формата Jeopardy: drag-and-drop конструктор игрового поля, лобби по ключу доступа и аналитика.",
        about: [
            "Задача: разработать масштабируемый SaaS-инструмент для проведения командных квизов и викторин в университетах и компаниях с гибкой настройкой раундов и тарифов.",
            "Решение: создали веб-приложение на Next.js с визуальным drag-and-drop конструктором игровых досок, редактором мультимедийных вопросов, входом в турнирные лобби по коду и аналитикой игр.",
            "Результат: ведущие собирают и запускают полноценные интерактивные игры за минуты без сторонних презентаций.",
        ],
        cover: "/projects/allquiz/cover.jpg",
        accent: "#D4AF37",
        year: "2026",
        services: ["UX/UI", "Next.js", "Framer Motion", "Админ-панель"],
        relatedServiceHref: "/solutions/web-dev",
        relatedServiceLabel: "Разработка сайтов",
        demo: "/projects/allquiz/demo/index.html",
        featured: true,
    },
    {
        slug: "knopka",
        title: "Knopka",
        category: "websites",
        type: "Сайт бухгалтерской компании",
        summary:
            "Лидогенерирующий сайт бухгалтерской компании в Бишкеке: посадочные страницы услуг, калькулятор тарифов в WhatsApp и локальное SEO.",
        about: [
            "Задача: увеличить поток целевых B2B-заявок на бухгалтерский и налоговый аутсорсинг в Бишкеке через органический поиск Google и быстрый расчёт стоимости.",
            "Решение: разработали сайт на Nuxt 3 с выделенными SEO-страницами под каждую услугу, интерактивным калькулятором стоимости с отправкой расчёта в WhatsApp и глубокой технической SEO-оптимизацией.",
            "Результат: ускорили загрузку страниц, выстроили чистую поисковую структуру под локальные запросы и упростили получение коммерческого предложения.",
        ],
        cover: "/projects/knopka/cover.jpg",
        accent: "#46A5AF",
        year: "2025",
        services: ["UX/UI", "Nuxt 3", "Tailwind CSS", "Техническое SEO"],
        relatedServiceHref: "/solutions/seo-opt",
        relatedServiceLabel: "SEO-оптимизация",
        link: "https://knopka.kg",
        demo: "/projects/knopka/demo/index.html",
        featured: true,
    },
];

export const PROJECTS_BASE = "/projects";

export function findProject(slug: string) {
    return PROJECTS.find((p) => p.slug === slug);
}

/** Следующий проект по кругу — для блока «Следующий проект» */
export function nextProject(slug: string) {
    const i = PROJECTS.findIndex((p) => p.slug === slug);
    return PROJECTS[(i + 1) % PROJECTS.length];
}

/** Что показать в строке адреса демо: домен живого сайта или адрес страницы у нас */
export function projectDomain(p: Project) {
    if (p.link) return p.link.replace(/^https?:\/\//, "").replace(/\/$/, "").toLowerCase();
    return `asmantech.com${PROJECTS_BASE}/${p.slug}`;
}
