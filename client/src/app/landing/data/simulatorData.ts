export type RoleProfile = "coordinator" | "teacher" | "parent";
export type AttendanceStatus =
    | "Asistió"
    | "Llegó tarde"
    | "Ausente"
    | "Inasistencia justificada";
export type SubjectFilterKey = "general" | "ciencias" | "matematicas" | "lenguaje";
export type CalendarViewMode = "month" | "week" | "day";

export interface StudentRecord {
    id: "a" | "b";
    name: string;
    initials: string;
    avatarBg: string;
    attendance: AttendanceStatus;
    grade: number;
    comment: string;
    otherSubjects: {
        subject: string;
        grade: number;
        comment: string;
    }[];
}

export interface CourseDemo {
    id: "701" | "802";
    name: string;
    shortCourse: string;
    subject: string;
    students: Record<"a" | "b", StudentRecord>;
}

export interface SubjectCourseBar {
    code: string;
    value: number;
    prev: number;
    students: number;
}

export interface CalendarEventItem {
    day: number;
    time: string;
    title: string;
    detail: string;
    color: string;
}

export const ATTENDANCE_OPTIONS: {
    value: AttendanceStatus;
    color: string;
    bg: string;
    shortText: (subject: string) => string;
}[] = [
    {
        value: "Asistió",
        color: "#3DD479",
        bg: "#ECFDF5",
        shortText: (s) => `Asistió a clase de ${s}`,
    },
    {
        value: "Llegó tarde",
        color: "#FF9E02",
        bg: "#FFF7ED",
        shortText: (s) => `Llegó tarde a ${s}`,
    },
    {
        value: "Ausente",
        color: "#EF4444",
        bg: "#FEF2F2",
        shortText: (s) => `Ausente en clase de ${s}`,
    },
    {
        value: "Inasistencia justificada",
        color: "#17A1FA",
        bg: "#EFF6FF",
        shortText: (s) => `Inasistencia justificada (${s})`,
    },
];

export const ATTENDANCE_WEIGHTS: Record<AttendanceStatus, number> = {
    Asistió: 100,
    "Llegó tarde": 95,
    "Inasistencia justificada": 90,
    Ausente: 82,
};

export const INITIAL_COURSES: Record<"701" | "802", CourseDemo> = {
    "701": {
        id: "701",
        name: "7° A · Ciencias Naturales",
        shortCourse: "7° A",
        subject: "Ciencias Naturales",
        students: {
            a: {
                id: "a",
                name: "Estudiante A",
                initials: "SA",
                avatarBg: "#03236D",
                attendance: "Asistió",
                grade: 4.2,
                comment: "Participación activa en el laboratorio de ecosistemas.",
                otherSubjects: [
                    {
                        subject: "Matemáticas",
                        grade: 4.5,
                        comment: "Excelente resolución de problemas algebraicos.",
                    },
                ],
            },
            b: {
                id: "b",
                name: "Estudiante B",
                initials: "SB",
                avatarBg: "#6952e0",
                attendance: "Ausente",
                grade: 3.4,
                comment: "Pendiente entrega de guía práctica de laboratorio.",
                otherSubjects: [
                    {
                        subject: "Matemáticas",
                        grade: 3.1,
                        comment: "Reforzar operaciones con fracciones.",
                    },
                ],
            },
        },
    },
    "802": {
        id: "802",
        name: "8° B · Física",
        shortCourse: "8° B",
        subject: "Física",
        students: {
            a: {
                id: "a",
                name: "Estudiante A",
                initials: "SA",
                avatarBg: "#03236D",
                attendance: "Llegó tarde",
                grade: 4.6,
                comment: "Muy buen análisis en cinemática y movimiento rectilíneo.",
                otherSubjects: [
                    {
                        subject: "Química",
                        grade: 4.0,
                        comment: "Buen desempeño en balanceo de ecuaciones.",
                    },
                ],
            },
            b: {
                id: "b",
                name: "Estudiante B",
                initials: "SB",
                avatarBg: "#6952e0",
                attendance: "Inasistencia justificada",
                grade: 3.7,
                comment: "Excusa médica radicada en coordinación.",
                otherSubjects: [
                    {
                        subject: "Química",
                        grade: 3.5,
                        comment: "Cumple con las actividades propuestas en clase.",
                    },
                ],
            },
        },
    },
};

export const SUBJECT_AVERAGES_BASE: Record<
    SubjectFilterKey,
    { label: string; title: string; avg: number; courses: SubjectCourseBar[] }
> = {
    general: {
        label: "General",
        title: "Promedio General Institucional",
        avg: 3.8,
        courses: [
            { code: "6° A", value: 3.9, prev: 3.7, students: 34 },
            { code: "7° A", value: 3.8, prev: 3.9, students: 36 },
            { code: "8° B", value: 3.6, prev: 3.5, students: 32 },
            { code: "9° A", value: 4.1, prev: 3.8, students: 35 },
            { code: "10° B", value: 3.7, prev: 3.7, students: 31 },
        ],
    },
    ciencias: {
        label: "Ciencias",
        title: "Ciencias Naturales",
        avg: 3.9,
        courses: [
            { code: "6° A", value: 4.0, prev: 3.8, students: 34 },
            { code: "7° A", value: 3.8, prev: 3.6, students: 36 },
            { code: "8° B", value: 3.7, prev: 3.8, students: 32 },
            { code: "9° A", value: 4.2, prev: 4.0, students: 35 },
            { code: "10° B", value: 3.8, prev: 3.7, students: 31 },
        ],
    },
    matematicas: {
        label: "Matemáticas",
        title: "Matemáticas",
        avg: 3.6,
        courses: [
            { code: "6° A", value: 3.7, prev: 3.5, students: 34 },
            { code: "7° A", value: 3.8, prev: 3.7, students: 36 },
            { code: "8° B", value: 3.3, prev: 3.6, students: 32 },
            { code: "9° A", value: 3.9, prev: 3.7, students: 35 },
            { code: "10° B", value: 3.4, prev: 3.5, students: 31 },
        ],
    },
    lenguaje: {
        label: "Lenguaje",
        title: "Lengua Castellana",
        avg: 4.0,
        courses: [
            { code: "6° A", value: 4.1, prev: 4.0, students: 34 },
            { code: "7° A", value: 4.0, prev: 3.9, students: 36 },
            { code: "8° B", value: 3.9, prev: 3.8, students: 32 },
            { code: "9° A", value: 4.3, prev: 4.1, students: 35 },
            { code: "10° B", value: 3.8, prev: 3.9, students: 31 },
        ],
    },
};

export const COMM_TARGETS = [
    "Toda la comunidad",
    "Padres y acudientes",
    "Docentes",
    "Familia de Estudiante A",
    "Familia de Estudiante B",
    "Grado 7°",
] as const;

export const CALENDAR_MONTHS = [
    { label: "octubre 2026", short: "Oct", days: 31, leadingEmpty: 3 },
    { label: "noviembre 2026", short: "Nov", days: 30, leadingEmpty: 6 },
    { label: "diciembre 2026", short: "Dic", days: 31, leadingEmpty: 1 },
] as const;

export const CALENDAR_EVENTS: CalendarEventItem[] = [
    {
        day: 5,
        time: "07:30 a.m.",
        title: "Comité de convivencia escolar",
        detail: "Sala de juntas · Coordinación",
        color: "#06B6D4",
    },
    {
        day: 10,
        time: "09:00 a.m.",
        title: "Evaluación parcial Ciencias",
        detail: "Grado 7° A · Aula 204",
        color: "#EC4899",
    },
    {
        day: 14,
        time: "08:00 a.m.",
        title: "Entrega de informes académicos",
        detail: "Reunión general con familias",
        color: "#6952e0",
    },
    {
        day: 18,
        time: "10:30 a.m.",
        title: "Jornada pedagógica docente",
        detail: "Planeación Periodo III",
        color: "#14B8A6",
    },
    {
        day: 24,
        time: "02:00 p.m.",
        title: "Cierre de plataforma y notas",
        detail: "Todos los niveles educativos",
        color: "#a391fa",
    },
];

export const formatComma = (num: number): string =>
    Number(num).toFixed(1).replace(".", ",");

export const getGradeIndicator = (grade: number) => {
    if (grade >= 4.6) return { color: "#3DD479", label: "Desempeño Superior" };
    if (grade >= 4.1) return { color: "#FACC15", label: "Desempeño Alto" };
    if (grade >= 3.6) return { color: "#FF9E02", label: "Desempeño Básico" };
    return { color: "#EF4444", label: "Desempeño Bajo" };
};