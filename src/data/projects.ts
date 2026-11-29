/* ============================================================
   ПРОЕКТЫ — один список на весь сайт:
     · /projects             — сетка карточек
     · /projects/<slug>      — страница проекта с Interactive Demo
     · главная, SELECTED WORK — проекты с featured: true

   КАК ДОБАВИТЬ ПРОЕКТ С INTERACTIVE DEMO
   1. Положите файлы в public/projects/<slug>/
          cover.jpg           — обложка 2000×1700 (у всех карточек одни пропорции)
          shots/01.jpg, ...   — скриншоты для галереи (необязательно)
          demo/index.html     — готовый сайт: всё содержимое папки сборки (dist / build / out)
   2. Скопируйте любую запись в PROJECTS ниже и поменяйте поля:
          demo: "/projects/<slug>/demo/index.html"
   Готово: карточка появится на /projects, страница — по адресу /projects/<slug>.

   ЧТОБЫ ГОТОВЫЙ САЙТ ЗАРАБОТАЛ ВНУТРИ ДЕМО
   · Пути к файлам в сборке должны быть относительными (./assets/app.js), а не /assets/app.js:
        Vite         — в vite.config: base: "./"
        Create React — в package.json: "homepage": "."
        Next.js      — output: "export", basePath: "/projects/<slug>/demo", trailingSlash: true
        Обычный HTML — ничего не нужно, если ссылки вида "css/style.css", а не "/css/style.css"
   · В одностраничных приложениях лучше HashRouter (адреса вида #/about):
     тогда кнопка «Обновить» в демо не уведёт на несуществующую страницу.

   ДРУГИЕ ВИДЫ ДЕМО (поле demo)
        "/embed/<slug>"        — React-компонент, подключённый в src/app/embed/[project]/page.tsx
        "https://example.kg"   — уже опубликованный сайт (если он разрешает показ во фрейме)
   Без поля demo страница проекта покажет обложку и пометку «Демо готовится».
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
    /** Одна фраза — под карточкой и под заголовком страницы */
    summary: string;
    /** Абзацы «О проекте» на странице проекта */
    about?: string[];
    /** Обложка: "/projects/<slug>/cover.jpg" или https://images.unsplash.com/... */
    cover: string;
    /** Цвет проекта: свечение, кнопки */
    accent: string;
    year?: string;
    /** Что делали: «UX/UI», «Next.js», «Админ-панель» */
    services?: string[];
    /** Живой сайт проекта (кнопка «Открыть сайт» и строка адреса в демо) */
    link?: string;
    /** Что открывать в Interactive Demo (см. шапку файла) */
    demo?: string;
    /** Скриншоты: ["/projects/<slug>/shots/01.jpg", ...] */
    shots?: string[];
    /** Показывать в слайдере SELECTED WORK на главной */
    featured?: boolean;
}

export const PROJECTS: Project[] = [
    // ── С интерактивным демо (они же на главной) ──────────────────
    {
        slug: "aucahack",
        title: "AUCAHACK",
        category: "applications",
        type: "AUCA Student Hub",
        summary:
            "Building an intelligent academic ecosystem where schedule planning, tutor evaluations, and GPA forecasting feel effortless.",
        cover: "/projects/aucahack/cover.jpg",
        accent: "#FACC15",
        link: "https://aucahack.com",
        demo: "/projects/aucahack/demo/index.html",
        featured: true,
    },
    {
        slug: "konurat",
        title: "Konurat Construction",
        category: "websites",
        type: "Сайт Строительной компании",
        summary:
            "Architecting a high-end digital presence and enterprise acquisition system for a premier regional development holding.",
        cover: "/projects/konurat/cover.jpg",
        accent: "#22C55E",
        link: "https://Konurat-Construction.kg",
        demo: "/projects/konurat/demo/index.html",
        featured: true,
    },
    {
        slug: "proquiz",
        title: "ProQuizKG",
        category: "websites",
        type: "Сайт для Межвузовской лиги",
        summary: "Engineering a real-time tournament engine and live scoring synchronization platform across 20+ universities.",
        cover: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2000&auto=format&fit=crop",
        accent: "#3B82F6",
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
            "Driver acquisition platform for an official WB Taxi partner — live earnings calculator, online onboarding with document upload, and a manager CRM.",
        cover: "/projects/alfapark/cover.jpg",
        accent: "#EC4899",
        year: "2026",
        services: ["UX/UI", "Next.js", "Supabase", "Админ-панель"],
        demo: "/projects/alfapark/demo/index.html",
        featured: true,
    },
    {
        slug: "quizclub",
        title: "AUCA Quiz Club",
        category: "websites",
        type: "Сайт интеллектуальной лиги АУЦА",
        summary:
            "Tournament hub for the AUCA intellectual league — team registration with captain selection, stage-by-stage standings, and a hidden organizer dashboard with Excel export.",
        cover: "/projects/quizclub/cover.jpg",
        accent: "#0097B2",
        year: "2026",
        services: ["UX/UI", "Next.js", "Prisma", "Админ-панель"],
        demo: "/projects/quizclub/demo/index.html",
        featured: true,
    },
    {
        slug: "allquiz",
        title: "AllQuiz",
        category: "applications",
        type: "Платформа для квиз-турниров",
        summary:
            "Jeopardy-style quiz engine for university leagues — a drag-and-drop board builder with a rich question editor, tournament lobbies by access key, analytics, and tiered plans.",
        cover: "/projects/allquiz/cover.jpg",
        accent: "#D4AF37",
        year: "2026",
        services: ["UX/UI", "Next.js", "Framer Motion", "Админ-панель"],
        demo: "/projects/allquiz/demo/index.html",
        featured: true,
    },
    {
        slug: "knopka",
        title: "Knopka",
        category: "websites",
        type: "Сайт бухгалтерской компании",
        summary:
            "Lead-generating website for a Bishkek accounting firm — dedicated service pages, a pricing calculator that sends quotes to WhatsApp, and local technical SEO.",
        cover: "/projects/knopka/cover.jpg",
        accent: "#46A5AF",
        services: ["UX/UI", "Nuxt 3", "Tailwind CSS", "Technical SEO"],
        link: "https://knopka.kg",
        demo: "/projects/knopka/demo/index.html",
        featured: true,
    },

    // ── Без демо (были на /projects раньше) ───────────────────────
    {
        slug: "punto-pago",
        title: "Punto Pago",
        category: "applications",
        type: "Мобильное приложение",
        summary: "Building a connected ecosystem where discovering, learning and buying feels effortless.",
        cover: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85",
        accent: "#F97316",
    },
    {
        slug: "lumiere",
        title: "Lumière Real Estate",
        category: "websites",
        type: "Сайт недвижимости",
        summary: "Architectural visual storytelling and high-converting investment platform for premium residences.",
        cover: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
        accent: "#EAB308",
    },
    {
        slug: "aurora",
        title: "Aurora Banking",
        category: "applications",
        type: "Цифровой банк",
        summary: "Next-generation digital banking experience with biometric security and automated cashflows.",
        cover: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=85",
        accent: "#06B6D4",
    },
    {
        slug: "zenith",
        title: "Zenith Identity",
        category: "branding",
        type: "Брендинг",
        summary: "Complete brand design system, physical stationery, and minimalist digital guidelines.",
        cover: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=85",
        accent: "#A3A3A3",
    },
    {
        slug: "strato",
        title: "Strato Platform",
        category: "websites",
        type: "Облачная платформа",
        summary: "High-load cloud orchestration and developer analytics portal with sub-second response times.",
        cover: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
        accent: "#6366F1",
    },
    {
        slug: "kura",
        title: "Kura Studio",
        category: "branding",
        type: "Брендинг и 3D",
        summary: "Tactile identity, custom typography and 3D product rendering for Scandinavian furniture lab.",
        cover: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=85",
        accent: "#D97706",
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
