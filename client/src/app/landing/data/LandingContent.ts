import type { CSSProperties } from "react";

export type CSSVars = CSSProperties & Record<`--${string}`, string | number>;

export type ShowcaseViewId = "table" | "bars" | "radar" | "heatmap" | "alerts";

export interface ShowcaseStep {
    id: ShowcaseViewId;
    tabLabel: string;
    title: string;
    windowTitle: string;
    description: string;
    tip: string;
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
        tip: "Filtra por curso, periodo o nivel de alerta en un solo clic.",
        bg: "#ffffff",
    },
    {
        id: "bars",
        tabLabel: "Promedios",
        title: "Desempeño por curso",
        windowTitle: "BABEL · Comparativo de promedios por grupo",
        description:
            "Compara el rendimiento entre grupos y periodos para enfocar planes de refuerzo donde más impactan.",
        tip: "Detecta brechas entre grupos antes del cierre de boletines.",
        bg: "#F8F6FF",
    },
    {
        id: "radar",
        tabLabel: "Áreas",
        title: "Balance por asignaturas",
        windowTitle: "BABEL · Promedio del curso vs. meta institucional",
        description:
            "Visualiza qué áreas están superando la meta del colegio y cuáles necesitan acompañamiento docente.",
        tip: "Contrasta cada área frente a la meta académica institucional.",
        bg: "#F4F6FF",
    },
    {
        id: "heatmap",
        tabLabel: "Asistencia",
        title: "Mapa de asistencia",
        windowTitle: "BABEL · Registro diario por semana (últimos 14 días)",
        description:
            "Detecta patrones de inasistencia o retardos recurrentes antes de que afecten el cierre del periodo.",
        tip: "Identifica días críticos de inasistencia o retardos por curso.",
        bg: "#F7F7FA",
    },
    {
        id: "alerts",
        tabLabel: "Alertas",
        title: "Alertas tempranas",
        windowTitle: "BABEL · Distribución de alertas académicas y convivencia",
        description:
            "Prioriza casos por severidad para coordinar acciones oportunas entre directivos, docentes y familias.",
        tip: "Prioriza intervenciones por nivel de riesgo académico o convivencia.",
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
    { day: "Lun", cells: [3, 3, 3, 2, 3, 3, 1, 3, 3, 3, 3, 4, 3, 3] },
    { day: "Mar", cells: [3, 3, 2, 3, 3, 3, 3, 2, 3, 3, 3, 3, 3, 2] },
    { day: "Mié", cells: [3, 1, 3, 3, 2, 3, 4, 3, 1, 3, 3, 3, 2, 3] },
    { day: "Jue", cells: [3, 3, 3, 3, 3, 2, 3, 3, 3, 3, 2, 3, 3, 3] },
    { day: "Vie", cells: [2, 3, 1, 3, 2, 3, 1, 3, 2, 3, 3, 1, 3, 2] },
];

export const SHOWCASE_ALERTS = [
    { label: "Bajo", count: 142, color: "#3ecf70", pct: 58 },
    { label: "Moderado", count: 56, color: "#ffd60a", pct: 23 },
    { label: "Alto", count: 31, color: "#ff9f0a", pct: 13 },
    { label: "Critico", count: 15, color: "#ff3b30", pct: 6 },
];

export interface ModuleItem {
    id: string;
    title: string;
    description: string;
    placeholder: string;
    iconPath: string;
    image?: string;
}

export const MODULES_LIST: ModuleItem[] = [
    {
        id: "module_image_1",
        title: "Gestión docente",
        description:
            "Registro rápido de calificaciones y seguimiento del estudiante, con una operación docente simple.",
        placeholder: "Imagen: Gestión docente (m1)",
        iconPath:
            "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
    },
    {
        id: "module_image_2",
        title: "Configuración y roles",
        description:
            "Configura la plataforma y los roles para que cada usuario vea la información que necesita.",
        placeholder: "Imagen: Configuración y roles (m2)",
        iconPath:
            "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM4 12H2M22 12h-2M12 4V2M12 22v-2M6 6 4.6 4.6M19.4 19.4 18 18M18 6l1.4-1.4M4.6 19.4 6 18",
    },
    {
        id: "module_image_3",
        title: "Comunicación",
        description:
            "Facilita el intercambio de información entre los integrantes de la comunidad educativa.",
        placeholder: "Imagen: Comunicación (m3)",
        iconPath: "M4 5h16v11H9l-5 4z",
    },
    {
        id: "module_image_4",
        title: "BABEL Acompaña",
        description:
            "Capacitación y acompañamiento: formación práctica para los usuarios en el manejo de BABEL.",
        placeholder: "Imagen: BABEL Acompaña (m4)",
        iconPath:
            "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z",
    },
    {
        id: "module_image_5",
        title: "Inclusividad",
        description:
            "Gestiona ajustes razonables, apoyos pedagógicos y seguimiento estudiantil personalizado.",
        placeholder: "Imagen: Inclusividad (m5)",
        iconPath:
            "M12 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM5 22v-7l7-3 7 3v7M9 22v-4h6v4",
    },
    {
        id: "module_image_6",
        title: "Tesorería",
        description:
            "Cartera y procesos administrativos de la institución, en el mismo entorno que lo académico.",
        placeholder: "Imagen: Tesorería (m6)",
        iconPath: "M3 6h18v12H3zM3 10h18M7 15h3",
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