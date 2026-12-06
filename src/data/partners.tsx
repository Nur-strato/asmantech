import React from "react";

export interface PartnerData {
    slug: string;
    name: string;
    subName?: string;
    category: string;
    websiteUrl: string;
    summary: string;
    history: string[];
    images: string[];
    logo: React.ReactNode;
}

/** Настоящий логотип партнёра (файл в /public/images/partners). Название партнёра выводится рядом текстом, поэтому alt пустой */
function PartnerLogo({ src, width, height, className }: { src: string; width: number; height: number; className: string }) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} width={width} height={height} alt="" loading="lazy" decoding="async" draggable={false} className={`max-w-full object-contain ${className}`} />;
}

export const PARTNERS_DATA: PartnerData[] = [
    {
        slug: "auca",
        name: "AUCA",
        category: "University",
        websiteUrl: "https://auca.kg",
        summary: "Американский Университет в Центральной Азии — ведущий международный либеральный университет в регионе. В рамках сотрудничества команда Asman Tech разрабатывает и масштабирует внутренние цифровые сервисы, порталы для студентов и модули оценки курсов.",
        history: [
            "2026: Запуск академических модулей и сервисов анализа учебных курсов для студентов бакалавриата.",
            "2026: Интеграция платформ мониторинга расписаний и калькуляторов академического рейтинга (GPA).",
            "2026: Поддержка студенческих инициатив и внедрение внутренних IT-инструментов в университетскую экосистему."
        ],
        images: [
            "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1200&q=80"
        ],
        logo: <PartnerLogo src="/images/partners/auca.png" width={157} height={160} className="h-16 w-auto" />
    },
    {
        slug: "konurat-construction",
        name: "KONURAT",
        subName: "CONSTRUCTION",
        category: "Real Estate",
        websiteUrl: "https://konurat.kg",
        summary: "Konurat Construction — девелоперская компания, возводящая современные жилые комплексы и коммерческие объекты. Asman Tech спроектировал для застройщика интерактивные веб-платформы с интерактивным выбором планировок и сквозной аналитикой обращений.",
        history: [
            "Разработка современного каталога недвижимости с фильтрацией объектов и 3D-планировками.",
            "Интеграция CRM-системы для мгновенной обработки входящих заявок из цифровых каналов.",
            "Технический консалтинг по автоматизации строительного документооборота."
        ],
        images: [
            "https://images.unsplash.com/photo-1541888946425-d0fbb1861593?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
        ],
        logo: <PartnerLogo src="/images/partners/konurat.png" width={337} height={237} className="h-12 w-auto" />
    },
    {
        slug: "proquizkg",
        name: "ProQuizKG",
        category: "Education",
        websiteUrl: "https://proquiz.kg",
        summary: "ProQuizKG — межвузовская интеллектуальная турнирная платформа Кыргызстана. Asman Tech разработал серверную архитектуру, панель управления раундами и интерфейс реального времени для синхронного проведения матчей.",
        history: [
            "Разработка масштабируемого бекенда на FastAPI для обработки ответов тысяч участников в реальном времени.",
            "Создание личных кабинетов команд и автоматического подсчёта рейтинговых баллов турнира.",
            "Успешное проведение серий межвузовских сезонов на базе платформы."
        ],
        images: [
            "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80"
        ],
        logo: (
            <svg viewBox="0 0 64 64" className="w-14 h-14" fill="none">
                <path d="M16 26C14 34 18 44 26 50M48 26C50 34 46 44 38 50" stroke="#0A0A0A" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1 4" />
                <path d="M12 28C11 36 15 47 24 53M52 28C53 36 49 47 40 53" stroke="#B91C1C" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 4" />
                <path d="M24 16H40V30C40 34.4 36.4 38 32 38C27.6 38 24 34.4 24 30V16Z" fill="#B91C1C" />
                <path d="M24 20H18C16.9 20 16 20.9 16 22V24C16 27.3 18.7 30 22 30H24V20Z" stroke="#B91C1C" strokeWidth="2" />
                <path d="M40 20H46C47.1 20 48 20.9 48 22V24C48 27.3 45.3 30 42 30H40V20Z" stroke="#B91C1C" strokeWidth="2" />
                <path d="M30 38V44H34V38" stroke="#B91C1C" strokeWidth="2.5" />
                <path d="M26 44H38" stroke="#B91C1C" strokeWidth="3" strokeLinecap="round" />
                <path d="M32 21L33.2 24.5H37L34 26.6L35.2 30L32 27.8L28.8 30L30 26.6L27 24.5H30.8L32 21Z" fill="#ffffff" />
            </svg>
        )
    },
    {
        slug: "alfapark",
        name: "AlfaPark",
        category: "Taxopark",
        websiteUrl: "https://alfapark.kg",
        summary: "AlfaPark — крупный логистический и таксомоторный парк. Команда Asman Tech автоматизировала процессы регистрации водителей, контроль балансов и вывод выплат.",
        history: [
            "Проектирование и внедрение веб-панели администрирования выплат и комиссий парка.",
            "Интеграция шлюзов мгновенных банковских переводов для снижения кассовых разрывов.",
            "Оптимизация базы данных для быстрой генерации финансовых отчётов за отчётный период."
        ],
        images: [
            "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=1200&q=80"
        ],
        logo: <PartnerLogo src="/images/partners/alfapark.png" width={139} height={160} className="h-16 w-auto" />
    },
    {
        slug: "knopka",
        name: "KNOPKA",
        category: "Finance",
        websiteUrl: "https://knopka.kg",
        summary: "Knopka — аутсорсинг бухгалтерского и налогового учёта для малого и среднего бизнеса. В рамках сотрудничества Asman Tech выполнил комплексный аудит производительности, оптимизировал фронтенд-архитектуру и поднял показатели конверсии сайта.",
        history: [
            "Проведение глубокого аудита PageSpeed Insights и устранение узких мест производительности.",
            "Рефакторинг компонентов посадочной страницы и ускорение первичной отрисовки интерфейса.",
            "Подключение сквозной аналитики и настройка трекинга лидогенерации."
        ],
        images: [
            "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80"
        ],
        logo: <PartnerLogo src="/images/partners/knopka.svg" width={120} height={28} className="h-auto w-[118px]" />
    },
    {
        slug: "auca-quiz-club",
        name: "AUCA QUIZ",
        subName: "CLUB",
        category: "Club",
        websiteUrl: "https://instagram.com/aucaquizclub",
        summary: "AUCA Quiz Club — официальное интеллектуальное студенческое сообщество. Asman Tech обеспечивает технологическую инфраструктуру проведения клубных игр, автоматизирует тайминг раундов и публикацию турнирных таблиц.",
        history: [
            "Разработка веб-табло для отображения текущих счётов в лекционных аудиториях.",
            "Создание Telegram-бота для сбора ответов от капитанов команд во время раунда.",
            "Автоматический экспорт итоговых результатов в сезонный рейтинг клубов."
        ],
        images: [
            "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80"
        ],
        logo: <PartnerLogo src="/images/partners/auca-quiz-club.svg" width={426} height={295} className="h-16 w-auto" />
    },
    {
        slug: "all-quiz",
        name: "ALL QUIZ",
        category: "Education",
        websiteUrl: "https://allquiz.org",
        summary: "All Quiz — масштабная экосистема интеллектуальных викторин и турниров. Мы разработали кросс-платформенное приложение и модули мультимедийных вопросов для проведения массовых офлайн- и онлайн-игр.",
        history: [
            "Проектирование медиа-хранилища для быстрой синхронизации аудио- и видео-вопросов.",
            "Внедрение системы защиты от задержек сети и античит-проверок таймингов отправки ответов.",
            "Запуск интерактивного портала с архивом сыгранных сезонов и статистикой участников."
        ],
        images: [
            "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80"
        ],
        logo: <PartnerLogo src="/images/partners/all-quiz.svg" width={64} height={64} className="h-14 w-auto" />
    }
];