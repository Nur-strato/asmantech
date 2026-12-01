/* ============================================================
   ЖИВЫЕ 3D-МОДЕЛИ — витрина на странице «3D Interactive» (три в ряд на десктопе)

   КАК ДОБАВИТЬ МОДЕЛЬ
   1. Скачайте модель в формате GLB (лучше средние текстуры 1–2K, до ~300 тыс. треугольников).
   2. Положите файл в public/models/3d/<имя>.glb
   3. Добавьте запись ниже. title — по-русски; перевод — в messages/en.json и kg.json → "Tr".
   Модели со сжатием Draco поддерживаются (декодер лежит в public/draco/).

   ИНТЕРАКТИВ (feature) — у каждой модели своя «фишка»:
   - paint   — перекраска обивки (кресло). Работает на любой модели с тёплой обивкой и нейтральным каркасом.
   - explode — разбор на слои. Нужен файл, где слои — отдельные узлы layer_0…layer_N (снизу вверх).
   - poses   — позы робота. Нужен файл с суставами: body, hip_rear, knee_rear_l/r, shoulder_front_l/r,
               knee_front_r и метками стоп foot_*. Исходники подготовлены скриптами из одной сетки Rodin.
   ============================================================ */

export type ModelFeature = "paint" | "explode" | "poses";

export interface ThreeModel {
    id: string;
    /** Путь к файлу в public: "/models/3d/<имя>.glb" */
    file: string;
    title: string;
    /** Цвет мягкого свечения за моделью, "R G B" */
    tint: string;
    feature: ModelFeature;
}

export const THREE_MODELS: ThreeModel[] = [
    { id: "robodog", file: "/models/3d/robodog.glb", title: "Робот-пёс", tint: "110 150 200", feature: "poses" },
    { id: "sofa", file: "/models/3d/sofa.glb", title: "Кресло", tint: "190 135 95", feature: "paint" },
    { id: "burger", file: "/models/3d/burger.glb", title: "Бургер", tint: "240 125 55", feature: "explode" },
];

/** Обивка кресла: color — цвет материала (темнее, т.к. студийный свет его высветляет), dot — как цвет выглядит в итоге.
    null — исходная текстура (коньячная кожа) */
export const SWATCHES: { id: string; label: string; color: string | null; dot: string }[] = [
    { id: "original", label: "Коньяк", color: null, dot: "#7b5a44" },
    { id: "ivory", label: "Молочный", color: "#c9bfae", dot: "#e6ddce" },
    { id: "graphite", label: "Графит", color: "#38383b", dot: "#3a3a3d" },
    { id: "sage", label: "Шалфей", color: "#646d5c", dot: "#8b9a7a" },
    { id: "terracotta", label: "Терракота", color: "#8a4430", dot: "#b3573a" },
    { id: "indigo", label: "Индиго", color: "#292f42", dot: "#2f3c5a" },
];

export type PoseId = "stand" | "sit" | "down" | "paw";

export const POSES: { id: PoseId; label: string }[] = [
    { id: "stand", label: "Стоять" },
    { id: "sit", label: "Сидеть" },
    { id: "down", label: "Лежать" },
    { id: "paw", label: "Дай лапу" },
];
