import type { CSSProperties } from "react";

export type CSSVars = CSSProperties & Record<`--${string}`, string | number>;

export type ShowcaseViewId = "table" | "bars" | "radar" | "heatmap" | "alerts";

export interface ShowcaseStep {
    id: ShowcaseViewId;
    tabLabel: string;
    title: string;
    windowTitle: string;
    description: string;
    bg: string;
}

export const SHOWCASE_STEPS: ShowcaseStep[] = [
    {
        id: "table",
        tabLabel: "Estudiantes",
        title: "Listado de estudiantes",
        windowTitle: "BABEL · Curso 701 — Seguimiento individual",
        description:
            "Consulta promedios, porcentaje de asistencia y nivel de alerta de cada estudiante en una sola vista.",
        bg: "#ffffff",
    },
    {
        id: "bars",
        tabLabel: "Promedios",
        title: "Desempeño por curso",
        windowTitle: "BABEL · Comparativo de promedios por grupo",
        description:
            "Compara el rendimiento entre grupos y periodos para enfocar planes de refuerzo donde más impactan.",
        bg: "#F8F6FF",
    },
    {
        id: "radar",
        tabLabel: "Áreas",
        title: "Balance por asignaturas",
        windowTitle: "BABEL · Promedio del curso vs. meta institucional",
        description:
            "Visualiza qué áreas están superando la meta del colegio y cuáles necesitan acompañamiento docente.",
        bg: "#F4F6FF",
    },
    {
        id: "heatmap",
        tabLabel: "Asistencia",
        title: "Mapa de asistencia",
        windowTitle: "BABEL · Registro diario por semana (últimos 14 días)",
        description:
            "Detecta patrones de inasistencia o retardos recurrentes antes de que afecten el cierre del periodo.",
        bg: "#F7F7FA",
    },
    {
        id: "alerts",
        tabLabel: "Alertas",
        title: "Alertas tempranas",
        windowTitle: "BABEL · Distribución de alertas académicas y convivencia",
        description:
            "Prioriza casos por severidad para coordinar acciones oportunas entre directivos, docentes y familias.",
        bg: "#FBF9FF",
    },
];

export const SHOWCASE_STUDENTS = [
    { name: "Sofía Gómez", grade: "4,6", gradeBg: "#E8FBF0", gradeColor: "#147D3F", attendance: 98, alertColor: "#3ecf70" },
    { name: "Mateo Torres", grade: "3,9", gradeBg: "#FEF9E7", gradeColor: "#9A6700", attendance: 92, alertColor: "#ffd60a" },
    { name: "Valeria Ruiz", grade: "3,5", gradeBg: "#FFF4E5", gradeColor: "#B25E09", attendance: 84, alertColor: "#ff9f0a" },
    { name: "Samuel Díaz", grade: "3,0", gradeBg: "#FFECEB", gradeColor: "#C81E1E", attendance: 74, alertColor: "#ff3b30" },
    { name: "Camila Rojas", grade: "4,3", gradeBg: "#E8FBF0", gradeColor: "#147D3F", attendance: 96, alertColor: "#3ecf70" },
];

export const SHOWCASE_BARS = [
    { label: "601", grade: "4,1", value: 82 },
    { label: "701", grade: "3,6", value: 72 },
    { label: "801", grade: "3,9", value: 78 },
    { label: "901", grade: "4,3", value: 86 },
    { label: "1001", grade: "3,8", value: 76 },
    { label: "1101", grade: "4,5", value: 90 },
];

export const SHOWCASE_HEATMAP_ROWS = [
    { day: "Lun", cells: [3, 3, 3, 2, 3, 3, 1, 3, 3, 3, 3, 2, 3, 3] },
    { day: "Mar", cells: [3, 3, 2, 3, 3, 3, 3, 2, 3, 3, 3, 3, 3, 2] },
    { day: "Mié", cells: [3, 1, 3, 3, 2, 3, 3, 3, 1, 3, 3, 3, 2, 3] },
    { day: "Jue", cells: [3, 3, 3, 3, 3, 2, 3, 3, 3, 3, 2, 3, 3, 3] },
    { day: "Vie", cells: [2, 3, 1, 3, 2, 3, 1, 3, 2, 3, 3, 1, 3, 2] },
];

export const SHOWCASE_ALERTS = [
    { label: "Sin novedades", count: 142, color: "#3ecf70", pct: 58 },
    { label: "Seguimiento preventivo", count: 56, color: "#ffd60a", pct: 23 },
    { label: "Riesgo académico", count: 31, color: "#ff9f0a", pct: 13 },
    { label: "Atención prioritaria", count: 15, color: "#ff3b30", pct: 6 },
];

export interface ModuleItem {
    id: string;
    title: string;
    iconPath: string;
}

export const MODULES_LIST: ModuleItem[] = [
    {
        id: "grades",
        title: "Calificaciones y escalas",
        iconPath: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z",
    },
    {
        id: "attendance",
        title: "Control de asistencia",
        iconPath: "M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M8.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17 11l2 2 4-4",
    },
    {
        id: "coexistence",
        title: "Observador y convivencia",
        iconPath: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8",
    },
    {
        id: "schedules",
        title: "Horarios de clase",
        iconPath: "M3 4h18v18H3zM16 2v4M8 2v4M3 10h18",
    },
    {
        id: "announcements",
        title: "Comunicados y circulares",
        iconPath: "M3 11l18-5v12L3 13v-2zM11.6 16.8a3 3 0 1 1-5.8-1.6",
    },
    {
        id: "reports",
        title: "Acumulados y boletines",
        iconPath: "M18 20V10M12 20V4M6 20v-6",
    },
    {
        id: "alerts",
        title: "Alertas tempranas",
        iconPath: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01",
    },
    {
        id: "community",
        title: "Comunidad y roles",
        iconPath: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
    },
    {
        id: "notifications",
        title: "Resúmenes a familias",
        iconPath: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6",
    },
];

export interface ProcessOption {
    id: string;
    label: string;
    answerLead: string;
    answerBody: string;
}

export const PROCESS_OPTIONS: ProcessOption[] = [
    {
        id: "grades",
        label: "Consolidación de notas y boletines",
        answerLead: "Cálculo automático sin hojas sueltas:",
        answerBody:
            " los docentes registran actividades según la escala del colegio y BABEL consolida acumulados y promedios al instante.",
    },
    {
        id: "attendance",
        label: "Control diario de asistencia y retardos",
        answerLead: "Seguimiento en tiempo real:",
        answerBody:
            " registra asistencia por clase o jornada, identifica estudiantes con fallas reiteradas y notifica oportunamente a las familias.",
    },
    {
        id: "coexistence",
        label: "Observador y seguimiento de convivencia",
        answerLead: "Trazabilidad clara por estudiante:",
        answerBody:
            " documenta anotaciones según el manual de convivencia, lleva bitácoras de seguimiento y publica solo lo autorizado para acudientes.",
    },
    {
        id: "communication",
        label: "Comunicación institucional con familias",
        answerLead: "Un canal ordenado para toda la comunidad:",
        answerBody:
            " envía comunicados por colegio o por curso y resúmenes periódicos del progreso de cada estudiante.",
    },
];

export interface FaqItem {
    question: string;
    answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
    {
        question: "¿BABEL se adapta a la escala de evaluación de nuestro colegio?",
        answer:
            "Sí. Puedes configurar periodos académicos, plantillas de evaluación, ponderaciones y escalas de desempeño propias de tu institución sin cambiar tu modelo pedagógico.",
    },
    {
        question: "¿Qué roles tienen acceso a la plataforma?",
        answer:
            "BABEL separa accesos y permisos para directivos, coordinadores, docentes, estudiantes y familias. Cada persona ve únicamente la información que le corresponde.",
    },
    {
        question: "¿Incluye capacitación para docentes y directivos?",
        answer:
            "Sí. La puesta en marcha incluye sesiones de inducción, acompañamiento durante los primeros periodos y soporte continuo para el equipo institucional.",
    },
    {
        question: "¿Los padres pueden ver anotaciones sin publicar en el observador?",
        answer:
            "No. Las anotaciones y seguimientos solo son visibles para las familias cuando coordinación o el docente responsable los publica explícitamente.",
    },
    {
        question: "¿Se necesita instalar algún programa en los computadores del colegio?",
        answer:
            "No. BABEL funciona completamente en la nube desde cualquier navegador en computador, tablet o celular.",
    },
    {
        question: "¿Cómo podemos solicitar una demostración para nuestra institución?",
        answer:
            "Déjanos tus datos en el formulario de contacto indicando el proceso que más te interesa optimizar y un asesor coordinará una demostración con tu equipo.",
    },
];