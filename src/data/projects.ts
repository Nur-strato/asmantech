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
    /** Три коротких фразы на странице кейса: Задача / Что сделали / Итог (без слов-префиксов) */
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

// Порядок здесь = порядок на /projects: сильные проекты сверху. Первые 4 с featured — на главной.
export const PROJECTS: Project[] = [
    {
        slug: "putevka",
        title: "Путёвка",
        category: "websites",
        type: "Сайт туристического агентства",
        summary: "Новый сайт турагентства в Бишкеке: туры, отели, онлайн-заявки и админка вместо WordPress.",
        about: [
            "Старый сайт на WordPress устарел, а терять позиции в Google при переезде было нельзя.",
            "Сайт на Next.js и Payload CMS: каталог туров и отелей, галереи, заявки с сайта, карта филиалов, все адреса и тексты для поиска сохранены 1:1.",
            "Сайт стал быстрым и современным, а менеджеры сами ведут туры и отели в удобной админке.",
        ],
        cover: "/projects/putevka/cover.jpg",
        accent: "#EB5400",
        year: "2026",
        services: ["UX/UI", "Next.js", "Payload CMS", "Перенос с WordPress", "SEO"],
        relatedServiceHref: "/solutions/web-dev",
        relatedServiceLabel: "Разработка сайтов",
        link: "https://putevka.kg",
        demo: "/projects/putevka/demo/index.html",
        featured: true,
    },
    {
        slug: "turistan",
        title: "Turistan",
        category: "websites",
        type: "Сайт туристической компании",
        summary: "Сайт туров по Кыргызстану: программы по дням, заявки и админка на двух языках.",
        about: [
            "Турфирме нужен был сайт на русском и английском, который показывает туры и приводит заявки.",
            "Сайт на Next.js: каталог туров с фильтрами, программы по дням, заявки на почту и в Telegram, админка с переводом на английский.",
            "Компания сама добавляет туры и тексты, заявки сразу приходят менеджеру.",
        ],
        cover: "/projects/turistan/cover.jpg",
        accent: "#C9772B",
        year: "2026",
        services: ["UX/UI", "Next.js", "Админ-панель", "SEO-база"],
        relatedServiceHref: "/solutions/web-dev",
        relatedServiceLabel: "Разработка сайтов",
        link: "https://www.turistan.kg",
        demo: "/projects/turistan/demo/index.html",
        featured: true,
    },
    {
        slug: "konurat",
        title: "Konurat Construction",
        category: "websites",
        type: "Сайт строительной компании",
        summary: "Сайт строительной компании: объекты, каталог и заявки в отдел продаж.",
        about: [
            "Компании нужен был сайт, который показывает объекты и приводит заявки.",
            "Быстрый сайт на Next.js: страницы объектов, каталог, формы заявок и аналитика.",
            "Сайт удобно смотреть с телефона, заявки сразу попадают в отдел продаж.",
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
        slug: "knopka",
        title: "Knopka",
        category: "websites",
        type: "Сайт бухгалтерской компании",
        summary: "Сайт бухгалтерской компании в Бишкеке: страницы услуг, калькулятор и SEO.",
        about: [
            "Нужно было больше заявок из Google и быстрый расчёт стоимости для клиента.",
            "Сайт на Nuxt 3: своя страница под каждую услугу, калькулятор с отправкой в WhatsApp, техническое SEO.",
            "Страницы грузятся быстро, клиент получает расчёт за минуту.",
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
    {
        slug: "aucahack",
        title: "AUCAHACK",
        category: "applications",
        type: "Образовательная платформа для студентов АУЦА",
        summary: "Сайт для студентов АУЦА: расписание, отзывы о преподавателях и калькулятор GPA.",
        about: [
            "Студенты собирали расписание и считали GPA в таблицах и чатах.",
            "Веб-приложение: конструктор расписания, отзывы о курсах и преподавателях, расчёт GPA. Удобно с телефона.",
            "Расписание, отзывы и GPA теперь в одном месте.",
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
        slug: "alfapark",
        title: "Alfa Park",
        category: "websites",
        type: "Сайт таксопарка WB Такси",
        summary: "Сайт таксопарка WB Такси: калькулятор дохода и регистрация водителей онлайн.",
        about: [
            "Менеджеры тратили много времени на анкеты и проверку документов водителей.",
            "Сайт с калькулятором заработка, анкета с загрузкой документов и CRM на Supabase.",
            "Водитель оставляет заявку за несколько минут, все анкеты — в одной системе.",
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
        slug: "proquiz",
        title: "ProQuizKG",
        category: "websites",
        type: "Платформа межвузовской лиги",
        summary: "Платформа межвузовской лиги: счёт в реальном времени и кабинеты команд.",
        about: [
            "Турниры с десятками команд считали вручную, результаты выходили с задержкой.",
            "Панель для организаторов, кабинеты команд и подсчёт баллов в реальном времени.",
            "Таблица обновляется сразу после раунда, ручного подсчёта больше нет.",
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
        slug: "quizclub",
        title: "AUCA Quiz Club",
        category: "websites",
        type: "Сайт интеллектуальной лиги АУЦА",
        summary: "Сайт клуба АУЦА: регистрация команд, турнирные таблицы и панель организатора.",
        about: [
            "Регистрация, расписание и рейтинг жили в разных формах и таблицах.",
            "Сайт на Next.js и Prisma: регистрация команд, таблицы по этапам, админка с выгрузкой в Excel.",
            "Организаторы готовятся к игре быстрее, участники видят результаты сразу.",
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
        summary: "Платформа для квизов в формате «Своей игры»: конструктор поля и вход по коду.",
        about: [
            "Ведущим нужен был простой способ собрать и провести квиз без презентаций.",
            "Веб-приложение: конструктор игрового поля, редактор вопросов, вход в игру по коду и статистика.",
            "Игру можно собрать и запустить за несколько минут.",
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
