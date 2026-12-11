import { useMemo, useRef, useState } from "react";
import logo from "../../../../public/logo.png"
import {
    LuCircleAlert,
    LuArrowLeft,
    LuArrowRight,
    LuBookOpen,
    LuCalendar,
    LuCheck,
    LuChevronLeft,
    LuChevronRight,
    LuClock,
    LuInfo,
    LuLayoutGrid,
    LuMail,
    LuMenu,
    LuPlus,
    LuUsers,
    LuX,
} from "react-icons/lu";
import {
    ATTENDANCE_OPTIONS,
    ATTENDANCE_WEIGHTS,
    CALENDAR_EVENTS,
    CALENDAR_MONTHS,
    COMM_TARGETS,
    INITIAL_COURSES,
    SUBJECT_AVERAGES_BASE,
    formatComma,
    getGradeIndicator,
    type AttendanceStatus,
    type CalendarViewMode,
    type CourseDemo,
    type RoleProfile,
    type SubjectFilterKey,
} from "../data/simulatorData.ts";

interface CalendarRoleState {
    monthIdx: number;
    view: CalendarViewMode;
    selectedDay: number;
}

export const AppSimulatorSection = () => {
    const [courses, setCourses] = useState<Record<"701" | "802", CourseDemo>>(INITIAL_COURSES);
    const [activeCourseId, setActiveCourseId] = useState<"701" | "802">("701");
    const [parentChildId, setParentChildId] = useState<"a" | "b">("a");

    const [draftGrades, setDraftGrades] = useState<Record<"a" | "b", string>>({
        a: INITIAL_COURSES["701"].students.a.grade.toFixed(1),
        b: INITIAL_COURSES["701"].students.b.grade.toFixed(1),
    });
    const [draftComments, setDraftComments] = useState<Record<"a" | "b", string>>({
        a: INITIAL_COURSES["701"].students.a.comment,
        b: INITIAL_COURSES["701"].students.b.comment,
    });
    const [openCommentBox, setOpenCommentBox] = useState<Record<"a" | "b", boolean>>({
        a: false,
        b: false,
    });
    const [teacherFeedback, setTeacherFeedback] = useState<{ text: string; success: boolean }>({
        text: "Marca asistencia, nota u observación y guarda los cambios.",
        success: false,
    });
    const [parentJustSynced, setParentJustSynced] = useState(false);

    const [chartMode, setChartMode] = useState<"average" | "attendance" | null>(null);
    const [subjectFilter, setSubjectFilter] = useState<SubjectFilterKey>("general");
    const [selectedBarIdx, setSelectedBarIdx] = useState(1);

    const [commTitleInput, setCommTitleInput] = useState(
        "Reunión de familias – entrega de informes"
    );
    const [commTargetInput, setCommTargetInput] = useState<string>(COMM_TARGETS[0]);
    const [publishedComm, setPublishedComm] = useState({
        title: "Reunión de familias – entrega de informes",
        target: "Toda la comunidad",
        sent: false,
    });

    const [screens, setScreens] = useState<Record<RoleProfile, "home" | "calendar">>({
        coordinator: "home",
        teacher: "home",
        parent: "home",
    });
    const [calState, setCalState] = useState<Record<RoleProfile, CalendarRoleState>>({
        coordinator: { monthIdx: 1, view: "month", selectedDay: 14 },
        teacher: { monthIdx: 1, view: "month", selectedDay: 10 },
        parent: { monthIdx: 1, view: "month", selectedDay: 14 },
    });

    const [mobileRole, setMobileRole] = useState<RoleProfile>("teacher");
    const [updatedBadges, setUpdatedBadges] = useState<Record<RoleProfile, boolean>>({
        coordinator: false,
        teacher: false,
        parent: false,
    });

    const commInputRef = useRef<HTMLInputElement>(null);
    const courseSelectRef = useRef<HTMLSelectElement>(null);
    const parentGradesRef = useRef<HTMLDivElement>(null);

    const activeCourse = courses[activeCourseId];
    const parentStudent = activeCourse.students[parentChildId];

    const liveMetrics = useMemo(() => {
        const a = activeCourse.students.a;
        const b = activeCourse.students.b;
        const dynamicAvg = Number(((a.grade + b.grade) / 2).toFixed(1));
        const attendancePct = Math.round(
            (ATTENDANCE_WEIGHTS[a.attendance] + ATTENDANCE_WEIGHTS[b.attendance]) / 2
        );
        return { dynamicAvg, attendancePct };
    }, [activeCourse]);

    const currentSubjectChart = useMemo(() => {
        const base = SUBJECT_AVERAGES_BASE[subjectFilter];
        const updatedCourses = base.courses.map((item, idx) =>
            idx === 1 && (subjectFilter === "general" || subjectFilter === "ciencias")
                ? { ...item, value: liveMetrics.dynamicAvg }
                : item
        );
        return { ...base, courses: updatedCourses };
    }, [subjectFilter, liveMetrics.dynamicAvg]);

    const handleSelectMobileRole = (role: RoleProfile) => {
        setMobileRole(role);
        setUpdatedBadges((prev) => ({ ...prev, [role]: false }));
    };

    const handleCourseChange = (nextCourseId: "701" | "802") => {
        setActiveCourseId(nextCourseId);
        const nextCourse = courses[nextCourseId];
        setDraftGrades({
            a: nextCourse.students.a.grade.toFixed(1),
            b: nextCourse.students.b.grade.toFixed(1),
        });
        setDraftComments({
            a: nextCourse.students.a.comment,
            b: nextCourse.students.b.comment,
        });
        setParentJustSynced(false);
    };

    const handleAttendanceClick = (sid: "a" | "b", status: AttendanceStatus) => {
        setCourses((prev) => ({
            ...prev,
            [activeCourseId]: {
                ...prev[activeCourseId],
                students: {
                    ...prev[activeCourseId].students,
                    [sid]: {
                        ...prev[activeCourseId].students[sid],
                        attendance: status,
                    },
                },
            },
        }));
    };

    const handleSaveRecords = () => {
        const parseClamped = (raw: string) => {
            const parsed = Number.parseFloat(raw);
            if (Number.isNaN(parsed)) return 3.0;
            return Math.min(5.0, Math.max(1.0, Number(parsed.toFixed(1))));
        };

        const gradeA = parseClamped(draftGrades.a);
        const gradeB = parseClamped(draftGrades.b);

        setDraftGrades({ a: gradeA.toFixed(1), b: gradeB.toFixed(1) });
        setCourses((prev) => ({
            ...prev,
            [activeCourseId]: {
                ...prev[activeCourseId],
                students: {
                    a: {
                        ...prev[activeCourseId].students.a,
                        grade: gradeA,
                        comment: draftComments.a.trim(),
                    },
                    b: {
                        ...prev[activeCourseId].students.b,
                        grade: gradeB,
                        comment: draftComments.b.trim(),
                    },
                },
            },
        }));

        setTeacherFeedback({
            text: `✓ Registros guardados para ${activeCourse.name}. Sincronizado con familias.`,
            success: true,
        });
        setParentJustSynced(true);
        setUpdatedBadges((prev) => ({
            ...prev,
            coordinator: mobileRole !== "coordinator",
            parent: mobileRole !== "parent",
        }));
    };

    const handleSendComm = () => {
        const title = commTitleInput.trim() || "Comunicado institucional";
        setPublishedComm({ title, target: commTargetInput, sent: true });
        setUpdatedBadges((prev) => ({
            ...prev,
            teacher:
                mobileRole !== "teacher" &&
                (commTargetInput === "Docentes" || commTargetInput === "Toda la comunidad"),
            parent: mobileRole !== "parent" && commTargetInput !== "Docentes",
        }));
    };

    const teacherReceivesComm =
        publishedComm.sent &&
        (publishedComm.target === "Docentes" || publishedComm.target === "Toda la comunidad");

    const parentReceivesComm =
        publishedComm.target === "Toda la comunidad" ||
        publishedComm.target === "Padres y acudientes" ||
        publishedComm.target === `Familia de ${parentStudent.name}` ||
        (publishedComm.target === "Grado 7°" && activeCourseId === "701");

    const parentAttendanceMeta =
        ATTENDANCE_OPTIONS.find((opt) => opt.value === parentStudent.attendance) ??
        ATTENDANCE_OPTIONS[0];

    const renderAttendanceIcon = (status: AttendanceStatus) => {
        if (status === "Asistió") return <LuCheck className="h-4 w-4" />;
        if (status === "Llegó tarde") return <LuClock className="h-4 w-4" />;
        if (status === "Ausente") return <LuCircleAlert className="h-4 w-4" />;
        return <LuInfo className="h-4 w-4" />;
    };

    const updateCalendar = (
        profile: RoleProfile,
        updater: (prev: CalendarRoleState) => CalendarRoleState
    ) => {
        setCalState((prev) => ({ ...prev, [profile]: updater(prev[profile]) }));
    };

    return (
        <section className="bg-white py-16 md:py-24" id="vistazo">
            <div className="mx-auto max-w-[1200px] px-5 sm:px-7">
                <div className="mx-auto mb-10 max-w-2xl text-center lg:mb-12" data-reveal>
                    <span className="mb-3.5 inline-flex items-center gap-1.5 rounded-full bg-primary-shadow px-3.5 py-1 text-xs font-bold text-primary">
                        Explora BABEL
                    </span>
                    <h2 className="mb-3.5">Un vistazo a BABEL</h2>
                    <p className="text-base text-[#62627A] sm:text-lg">
                        Interactúa con cada perfil. Registra asistencia, calificaciones u
                        observaciones como docente y observa cómo se actualiza en tiempo real para
                        coordinación y familias.
                    </p>
                    <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#E6E3F2] bg-[#F7F7FA] px-4 py-2 text-xs font-medium text-[#03236D] sm:text-sm">
                        <span className="h-2 w-2 shrink-0 rounded-full bg-[#3DD479]" />
                        Prueba los controles y abre el Calendario desde la barra inferior de cada
                        teléfono.
                    </div>
                </div>

                <div className="mx-auto mb-6 flex max-w-md items-center justify-center gap-1.5 rounded-2xl border border-[#E6E3F2] bg-[#F7F7FA] p-1.5 lg:hidden">
                    {(
                        [
                            { id: "coordinator", label: "Coordinador" },
                            { id: "teacher", label: "Docente" },
                            { id: "parent", label: "Familia" },
                        ] as const
                    ).map((tab) => {
                        const isActive = mobileRole === tab.id;
                        return (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => handleSelectMobileRole(tab.id)}
                                className={`relative flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-all ${
                                    isActive
                                        ? "bg-[#6952e0] text-white shadow-sm"
                                        : "text-[#62627A] hover:text-[#03236D]"
                                }`}
                            >
                                <span>{tab.label}</span>
                                {updatedBadges[tab.id] && !isActive && (
                                    <span
                                        className="h-2 w-2 rounded-full bg-[#3DD479]"
                                        title="Actualizado"
                                    />
                                )}
                            </button>
                        );
                    })}
                </div>

                <div className="mx-auto grid max-w-[420px] grid-cols-1 items-start gap-7 lg:max-w-none lg:grid-cols-3">
                    <article
                        className={`flex-col gap-3.5 ${
                            mobileRole === "coordinator" ? "flex" : "hidden lg:flex"
                        }`}
                    >
                        <div className="flex items-center justify-start px-1">
                            <div>
                                <span className="mb-0.5 text-sm block font-bold text-primary">
                                    Gestión Institucional
                                </span>
                                <h3 className="!text-xl font-bold text-[#03236D]">Coordinador</h3>
                            </div>
                        </div>

                        <PhoneFrame>
                            {screens.coordinator === "calendar" ? (
                                <PhoneCalendarView
                                    state={calState.coordinator}
                                    onBack={() =>
                                        setScreens((s) => ({ ...s, coordinator: "home" }))
                                    }
                                    onChange={(fn) => updateCalendar("coordinator", fn)}
                                />
                            ) : (
                                <>
                                    <PhoneTopBar subtitle="Panel institucional" />
                                    <div className="flex flex-1 flex-col gap-3 bg-white p-3.5">
                                        <div>
                                            <span className="block text-[10px] font-bold tracking-wider text-[#62627A]">
                                                COLEGIO DEMOSTRACIÓN
                                            </span>
                                            <p className="font-['Bricolage_Grotesque'] text-lg font-bold text-[#03236D]">
                                                Resumen general
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-2 gap-2">
                                            <div className="flex flex-col gap-0.5 rounded-xl border border-[#E6E3F2] bg-[#F7F7FA] px-3 py-2.5">
                                                <span className="text-[11px] font-semibold text-[#62627A]">
                                                    Estudiantes
                                                </span>
                                                <strong className="font-['Bricolage_Grotesque'] text-xl leading-tight font-extrabold text-[#03236D]">
                                                    1.248
                                                </strong>
                                                <span className="text-[10px] text-[#62627A]">
                                                    Matriculados
                                                </span>
                                            </div>

                                            <div className="flex flex-col gap-0.5 rounded-xl border border-[#E6E3F2] bg-[#F7F7FA] px-3 py-2.5">
                                                <span className="text-[11px] font-semibold text-[#62627A]">
                                                    Docentes
                                                </span>
                                                <strong className="font-['Bricolage_Grotesque'] text-xl leading-tight font-extrabold text-[#03236D]">
                                                    68
                                                </strong>
                                                <span className="text-[10px] text-[#62627A]">
                                                    Vinculados
                                                </span>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setChartMode((m) =>
                                                        m === "attendance" ? null : "attendance"
                                                    )
                                                }
                                                className={`flex cursor-pointer flex-col gap-0.5 rounded-xl border px-3 py-2.5 text-left transition-all ${
                                                    chartMode === "attendance"
                                                        ? "border-[#6952e0] bg-[#e0e7ff]/70 shadow-sm"
                                                        : "border-slate-300 bg-white hover:border-[#6952e0] hover:bg-[#e0e7ff]/40"
                                                }`}
                                            >
                                                <span className="text-[11px] font-bold text-[#6952e0]">
                                                    Asistencia hoy ↗
                                                </span>
                                                <strong className="font-['Bricolage_Grotesque'] text-xl leading-tight font-extrabold text-[#03236D]">
                                                    {liveMetrics.attendancePct}%
                                                </strong>
                                                <span className="text-[10px] text-[#62627A]">
                                                    Ver dona institucional
                                                </span>
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setChartMode((m) =>
                                                        m === "average" ? null : "average"
                                                    )
                                                }
                                                className={`flex cursor-pointer flex-col gap-0.5 rounded-xl border px-3 py-2.5 text-left transition-all ${
                                                    chartMode === "average"
                                                        ? "border-[#6952e0] bg-[#e0e7ff]/70 shadow-sm"
                                                        : "border-slate-300 bg-white hover:border-[#6952e0] hover:bg-[#e0e7ff]/40"
                                                }`}
                                            >
                                                <span className="text-[11px] font-bold text-[#6952e0]">
                                                    Promedio general ↗
                                                </span>
                                                <strong className="font-['Bricolage_Grotesque'] text-xl leading-tight font-extrabold text-[#03236D]">
                                                    {formatComma(liveMetrics.dynamicAvg)}
                                                </strong>
                                                <span className="text-[10px] text-[#62627A]">
                                                    Ver promedio por curso
                                                </span>
                                            </button>
                                        </div>

                                        {/* Expandable Analytics Panel */}
                                        {chartMode && (
                                            <div className="flex flex-col gap-2.5 rounded-xl border border-slate-300 bg-white p-3 shadow-xs">
                                                <div className="flex items-center justify-between border-b border-[#E6E3F2] pb-2">
                                                    <b className="font-['Bricolage_Grotesque'] text-xs text-[#03236D]">
                                                        {chartMode === "average"
                                                            ? "Promedio académico por curso"
                                                            : "Distribución de asistencia hoy"}
                                                    </b>
                                                    <button
                                                        type="button"
                                                        onClick={() => setChartMode(null)}
                                                        aria-label="Cerrar panel de análisis"
                                                        className="grid h-6 w-6 cursor-pointer place-items-center rounded-md bg-[#F7F7FA] text-[#62627A] hover:bg-red-100 hover:text-red-600"
                                                    >
                                                        <LuX className="h-3.5 w-3.5" />
                                                    </button>
                                                </div>

                                                {chartMode === "average" ? (
                                                    <CoordinatorBarChart
                                                        subjectFilter={subjectFilter}
                                                        onSelectSubject={setSubjectFilter}
                                                        selectedBarIdx={selectedBarIdx}
                                                        onSelectBar={setSelectedBarIdx}
                                                        chartData={currentSubjectChart}
                                                    />
                                                ) : (
                                                    <CoordinatorDonutChart
                                                        presentPct={liveMetrics.attendancePct}
                                                    />
                                                )}
                                            </div>
                                        )}

                                        {/* Announcements Form */}
                                        <div className="mt-1 flex items-center justify-between text-xs font-bold text-[#03236D]">
                                            <span>Comunicados institucionales</span>
                                            <span className="text-[11px] font-semibold text-[#6952e0]">
                                                + Nuevo
                                            </span>
                                        </div>

                                        <div>
                                            <span className="mb-1 block text-[11px] font-semibold text-[#62627A]">
                                                Asunto del comunicado
                                            </span>
                                            <input
                                                ref={commInputRef}
                                                type="text"
                                                value={commTitleInput}
                                                onChange={(e) => setCommTitleInput(e.target.value)}
                                                className="w-full rounded-lg border border-[#E6E3F2] bg-[#F7F7FA] px-2.5 py-2 text-xs font-medium text-[#03236D] transition-colors focus:border-[#6952e0] focus:bg-white focus:outline-none"
                                            />
                                        </div>

                                        <div>
                                            <span className="mb-1 block text-[11px] font-semibold text-[#62627A]">
                                                Enviar a
                                            </span>
                                            <select
                                                value={commTargetInput}
                                                onChange={(e) => setCommTargetInput(e.target.value)}
                                                className="w-full rounded-lg border border-[#E6E3F2] bg-[#F7F7FA] px-2.5 py-2 text-xs font-medium text-[#03236D] transition-colors focus:border-[#6952e0] focus:bg-white focus:outline-none"
                                            >
                                                {COMM_TARGETS.map((target) => (
                                                    <option key={target} value={target}>
                                                        {target}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={handleSendComm}
                                            className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#6952e0] px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#5740cf]"
                                        >
                                            <span>Asignar comunicado</span>
                                            <LuArrowRight className="h-3.5 w-3.5" />
                                        </button>

                                        <div
                                            aria-live="polite"
                                            className={`rounded-lg border px-2.5 py-2 text-[11px] ${
                                                publishedComm.sent
                                                    ? "border-emerald-200 bg-emerald-50 font-semibold text-emerald-800"
                                                    : "border-[#E6E3F2] bg-[#F7F7FA] text-[#62627A]"
                                            }`}
                                        >
                                            {publishedComm.sent
                                                ? `✓ Asignado a: ${publishedComm.target}`
                                                : "Listo para asignar a la comunidad."}
                                        </div>
                                    </div>

                                    <PhoneBottomBar
                                        activeTab="home"
                                        tabs={[
                                            {
                                                id: "home",
                                                label: "Inicio",
                                                icon: <LuLayoutGrid className="h-4 w-4" />,
                                                onClick: () => {},
                                            },
                                            {
                                                id: "academic",
                                                label: "Académico",
                                                icon: <LuBookOpen className="h-4 w-4" />,
                                                onClick: () => setChartMode("average"),
                                            },
                                            {
                                                id: "calendar",
                                                label: "Calendario",
                                                icon: <LuCalendar className="h-4 w-4" />,
                                                onClick: () =>
                                                    setScreens((s) => ({
                                                        ...s,
                                                        coordinator: "calendar",
                                                    })),
                                            },
                                            {
                                                id: "community",
                                                label: "Comunidad",
                                                icon: <LuUsers className="h-4 w-4" />,
                                                onClick: () => commInputRef.current?.focus(),
                                            },
                                        ]}
                                    />
                                </>
                            )}
                        </PhoneFrame>

                        <p className="px-1 text-sm leading-relaxed text-[#62627A]">
                            Consulta indicadores generales, analiza el promedio por curso y asigna
                            comunicados institucionales.
                        </p>
                    </article>

                    <article
                        className={`flex-col gap-3.5 ${
                            mobileRole === "teacher" ? "flex" : "hidden lg:flex"
                        }`}
                    >
                        <div className="flex items-center justify-start px-1">
                            <div>
                                <span className="mb-0.5 block text-sm font-bold text-primary">
                                    Gestión Aula
                                </span>
                                <h3 className="!text-xl font-bold text-[#03236D]">Docente</h3>
                            </div>
                        </div>

                        <PhoneFrame>
                            {screens.teacher === "calendar" ? (
                                <PhoneCalendarView
                                    state={calState.teacher}
                                    onBack={() => setScreens((s) => ({ ...s, teacher: "home" }))}
                                    onChange={(fn) => updateCalendar("teacher", fn)}
                                />
                            ) : (
                                <>
                                    <PhoneTopBar subtitle="Mi espacio docente" />
                                    <div className="flex flex-1 flex-col gap-3 bg-white p-3.5">
                                        <div>
                                            <span className="block text-[10px] font-bold tracking-wider text-[#62627A]">
                                                BUEN DÍA, PROFESOR
                                            </span>
                                            <p className="font-['Bricolage_Grotesque'] text-lg font-bold text-[#03236D]">
                                                Registro académico
                                            </p>
                                        </div>

                                        {teacherReceivesComm && (
                                            <div className="flex items-center gap-2.5 rounded-xl border border-[#a391fa]/50 bg-[#e0e7ff]/70 px-3 py-2 text-xs">
                                                <LuMail className="h-4 w-4 shrink-0 text-[#6952e0]" />
                                                <div className="min-w-0">
                                                    <b className="block truncate text-[#03236D]">
                                                        {publishedComm.title}
                                                    </b>
                                                    <span className="text-[11px] text-[#62627A]">
                                                        Coordinación · {publishedComm.target}
                                                    </span>
                                                </div>
                                            </div>
                                        )}

                                        <div>
                                            <span className="mb-1 block text-[11px] font-semibold text-[#62627A]">
                                                Selecciona el curso y asignatura
                                            </span>
                                            <select
                                                ref={courseSelectRef}
                                                value={activeCourseId}
                                                onChange={(e) =>
                                                    handleCourseChange(
                                                        e.target.value as "701" | "802"
                                                    )
                                                }
                                                className="w-full rounded-lg border border-[#E6E3F2] bg-[#F7F7FA] px-2.5 py-2 text-xs font-medium text-[#03236D] focus:border-[#6952e0] focus:bg-white focus:outline-none"
                                            >
                                                <option value="701">
                                                    7° A · Ciencias Naturales
                                                </option>
                                                <option value="802">8° B · Física</option>
                                            </select>
                                        </div>

                                        <div className="flex items-center justify-between text-[11px] text-[#62627A]">
                                            <span>Asistencia y calificaciones</span>
                                            <b className="text-[#03236D]">{activeCourse.name}</b>
                                        </div>

                                        {(["a", "b"] as const).map((sid) => {
                                            const st = activeCourse.students[sid];
                                            const hasNote = Boolean(draftComments[sid].trim());
                                            return (
                                                <div
                                                    key={sid}
                                                    className="flex flex-col gap-2.5 rounded-xl border border-[#E6E3F2] bg-[#F7F7FA] p-3"
                                                >
                                                    <div className="flex items-center gap-2.5">
                                                        <span
                                                            className="grid h-7 w-7 shrink-0 place-items-center bg-primary rounded-lg text-[11px] font-bold text-white"
                                                        >
                                                            {st.initials}
                                                        </span>
                                                        <div className="leading-tight">
                                                            <b className="block text-xs text-[#03236D]">
                                                                {st.name}
                                                            </b>
                                                            <span className="text-[11px] text-[#62627A]">
                                                                Curso {activeCourse.name}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center justify-between gap-2 rounded-lg border border-[#E6E3F2] bg-white px-2.5 py-2">
                                                        <div className="flex flex-col gap-1">
                                                            <div
                                                                className="flex items-center gap-2"
                                                                role="group"
                                                                aria-label={`Asistencia ${st.name}`}
                                                            >
                                                                {ATTENDANCE_OPTIONS.map((opt) => {
                                                                    const isSelected =
                                                                        st.attendance === opt.value;
                                                                    return (
                                                                        <button
                                                                            key={opt.value}
                                                                            type="button"
                                                                            title={opt.value}
                                                                            aria-label={opt.value}
                                                                            onClick={() =>
                                                                                handleAttendanceClick(
                                                                                    sid,
                                                                                    opt.value
                                                                                )
                                                                            }
                                                                            className={`h-6 w-6 cursor-pointer rounded-full border-2 border-white transition-all ${
                                                                                isSelected
                                                                                    ? "scale-110 opacity-100 ring-2"
                                                                                    : "opacity-35 hover:scale-105 hover:opacity-80"
                                                                            }`}
                                                                            style={{
                                                                                backgroundColor:
                                                                                opt.color,
                                                                                boxShadow:
                                                                                    isSelected
                                                                                        ? `0 0 0 2px #fff, 0 0 0 4px ${opt.color}`
                                                                                        : undefined,
                                                                            }}
                                                                        />
                                                                    );
                                                                })}
                                                            </div>
                                                            <span className="text-[11px] font-semibold text-[#03236D]">
                                                                {st.attendance}
                                                            </span>
                                                        </div>

                                                        <div className="flex flex-col items-end gap-0.5">
                                                            <div className="relative inline-flex items-center">
                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        setOpenCommentBox(
                                                                            (prev) => ({
                                                                                ...prev,
                                                                                [sid]: !prev[sid],
                                                                            })
                                                                        )
                                                                    }
                                                                    title="Añadir observación para la familia"
                                                                    aria-label="Añadir observación"
                                                                    className={`absolute -top-2 -left-2 z-10 grid h-5 w-5 cursor-pointer place-items-center rounded-full border border-white text-white shadow-sm transition-transform hover:scale-110 ${
                                                                        hasNote
                                                                            ? "bg-primary"
                                                                            : "bg-[#6952e0]"
                                                                    }`}
                                                                >
                                                                    <LuPlus className="h-3 w-3" />
                                                                </button>
                                                                <input
                                                                    type="number"
                                                                    min={1.0}
                                                                    max={5.0}
                                                                    step={0.1}
                                                                    value={draftGrades[sid]}
                                                                    aria-label={`Nota ${st.name}`}
                                                                    onChange={(e) =>
                                                                        setDraftGrades((prev) => ({
                                                                            ...prev,
                                                                            [sid]: e.target.value,
                                                                        }))
                                                                    }
                                                                    className="w-16 rounded-lg border border-slate-300 bg-[#F7F7FA] py-1.5 text-center font-['Bricolage_Grotesque'] text-sm font-bold text-[#03236D] focus:border-[#6952e0] focus:bg-white focus:outline-none"
                                                                />
                                                            </div>
                                                            <span className="text-[10px] text-[#62627A]">
                                                                Nota (1,0–5,0)
                                                            </span>
                                                        </div>
                                                    </div>

                                                    {openCommentBox[sid] && (
                                                        <textarea
                                                            rows={2}
                                                            value={draftComments[sid]}
                                                            onChange={(e) =>
                                                                setDraftComments((prev) => ({
                                                                    ...prev,
                                                                    [sid]: e.target.value,
                                                                }))
                                                            }
                                                            placeholder="Escribe una observación asociada al estudiante y la asignatura…"
                                                            className="w-full resize-y rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-[#333333] focus:border-[#6952e0] focus:outline-none"
                                                        />
                                                    )}
                                                </div>
                                            );
                                        })}

                                        <button
                                            type="button"
                                            onClick={handleSaveRecords}
                                            className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#6952e0] px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#5740cf]"
                                        >
                                            <span>Guardar registros</span>
                                            <LuArrowRight className="h-3.5 w-3.5" />
                                        </button>

                                        <div
                                            aria-live="polite"
                                            className={`rounded-lg border px-2.5 py-2 text-[11px] ${
                                                teacherFeedback.success
                                                    ? "border-emerald-200 bg-emerald-50 font-semibold text-emerald-800"
                                                    : "border-[#E6E3F2] bg-[#F7F7FA] text-[#62627A]"
                                            }`}
                                        >
                                            {teacherFeedback.text}
                                        </div>
                                    </div>

                                    <PhoneBottomBar
                                        activeTab="home"
                                        tabs={[
                                            {
                                                id: "home",
                                                label: "Inicio",
                                                icon: <LuLayoutGrid className="h-4 w-4" />,
                                                onClick: () => {},
                                            },
                                            {
                                                id: "courses",
                                                label: "Mis cursos",
                                                icon: <LuBookOpen className="h-4 w-4" />,
                                                onClick: () => courseSelectRef.current?.focus(),
                                            },
                                            {
                                                id: "calendar",
                                                label: "Calendario",
                                                icon: <LuCalendar className="h-4 w-4" />,
                                                onClick: () =>
                                                    setScreens((s) => ({
                                                        ...s,
                                                        teacher: "calendar",
                                                    })),
                                            },
                                            {
                                                id: "more",
                                                label: "Más",
                                                icon: <LuMenu className="h-4 w-4" />,
                                                onClick: () => {},
                                            },
                                        ]}
                                    />
                                </>
                            )}
                        </PhoneFrame>

                        <p className="px-1 text-sm leading-relaxed text-[#62627A]">
                            Registra asistencia con un toque, digita notas decimales y añade
                            observaciones pedagógicas para las familias.
                        </p>
                    </article>

                    <article
                        className={`flex-col gap-3.5 ${
                            mobileRole === "parent" ? "flex" : "hidden lg:flex"
                        }`}
                    >
                        <div className="flex items-center justify-start px-1">
                            <div>
                                <span className="mb-0.5 block text-sm font-bold text-primary">
                                    Acompañamiento Familiar
                                </span>
                                <h3 className="!text-xl font-bold text-[#03236D]">
                                    Padre de familia
                                </h3>
                            </div>
                        </div>

                        <PhoneFrame>
                            {screens.parent === "calendar" ? (
                                <PhoneCalendarView
                                    state={calState.parent}
                                    onBack={() => setScreens((s) => ({ ...s, parent: "home" }))}
                                    onChange={(fn) => updateCalendar("parent", fn)}
                                />
                            ) : (
                                <>
                                    <PhoneTopBar subtitle="Portal de familias" />
                                    <div className="flex flex-1 flex-col gap-3 bg-white p-3.5">
                                        <div>
                                            <span className="block text-[10px] font-bold tracking-wider text-[#62627A]">
                                                SEGUIMIENTO ACADÉMICO
                                            </span>
                                            <p className="font-['Bricolage_Grotesque'] text-lg font-bold text-[#03236D]">
                                                Hola, familia
                                            </p>
                                        </div>

                                        {parentReceivesComm && (
                                            <>
                                                <div className="flex items-center justify-between text-xs font-bold text-[#03236D]">
                                                    <span>Comunicados</span>
                                                    <span className="text-[11px] font-semibold text-[#6952e0]">
                                                        Recibidos
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2.5 rounded-xl border border-[#a391fa]/50 bg-[#e0e7ff]/70 px-3 py-2">
                                                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white text-[#6952e0]">
                                                        <LuMail className="h-3.5 w-3.5" />
                                                    </span>
                                                    <div className="min-w-0">
                                                        <b className="block truncate text-xs text-[#03236D]">
                                                            {publishedComm.title}
                                                        </b>
                                                        <span className="text-[10px] font-semibold text-[#6952e0]">
                                                            Para: {publishedComm.target}
                                                        </span>
                                                    </div>
                                                    <LuChevronRight className="ml-auto h-4 w-4 shrink-0 text-[#6952e0]" />
                                                </div>
                                            </>
                                        )}

                                        <div>
                                            <span className="mb-1 block text-[11px] font-semibold text-[#62627A]">
                                                Consultar información de
                                            </span>
                                            <select
                                                value={parentChildId}
                                                onChange={(e) =>
                                                    setParentChildId(e.target.value as "a" | "b")
                                                }
                                                className="w-full rounded-lg border border-[#E6E3F2] bg-[#F7F7FA] px-2.5 py-2 text-xs font-medium text-[#03236D] focus:border-[#6952e0] focus:bg-white focus:outline-none"
                                            >
                                                <option value="a">Estudiante A</option>
                                                <option value="b">Estudiante B</option>
                                            </select>
                                        </div>

                                        <div className="flex items-center gap-2.5 rounded-xl border border-[#E6E3F2] bg-[#F7F7FA] px-3 py-2.5">
                                            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary font-['Bricolage_Grotesque'] text-sm font-extrabold text-white">
                                                {parentChildId.toUpperCase()}
                                            </span>
                                            <div className="leading-tight">
                                                <b className="block text-xs text-[#03236D]">
                                                    {parentStudent.name}
                                                </b>
                                                <span className="text-[11px] text-[#62627A]">
                                                    Grado {activeCourse.shortCourse} · Jornada
                                                    mañana
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between text-xs font-bold text-[#03236D]">
                                            <span>Asistencia de hoy</span>
                                            <span className="text-[11px] font-semibold text-[#6952e0]">
                                                Registro docente
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2.5 rounded-xl border border-[#E6E3F2] bg-[#F7F7FA] px-3 py-2.5">
                                            <span
                                                className="grid h-7 w-7 shrink-0 place-items-center rounded-lg"
                                                style={{
                                                    backgroundColor: parentAttendanceMeta.bg,
                                                    color: parentAttendanceMeta.color,
                                                }}
                                            >
                                                {renderAttendanceIcon(parentStudent.attendance)}
                                            </span>
                                            <div className="leading-tight">
                                                <b className="block text-xs text-[#03236D]">
                                                    {parentAttendanceMeta.shortText(
                                                        activeCourse.subject
                                                    )}
                                                </b>
                                                <span className="text-[10px] text-[#62627A]">
                                                    Estado confirmado por el docente
                                                </span>
                                            </div>
                                        </div>

                                        {/* Grades & Observations (no progress bars) */}
                                        <div
                                            ref={parentGradesRef}
                                            className="flex items-center justify-between text-xs font-bold text-[#03236D]"
                                        >
                                            <span>Calificaciones y observaciones</span>
                                            <span className="text-[11px] font-semibold text-[#6952e0]">
                                                Escala 1,0–5,0
                                            </span>
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            {[
                                                {
                                                    subject: activeCourse.subject,
                                                    grade: parentStudent.grade,
                                                    comment: parentStudent.comment,
                                                },
                                                ...parentStudent.otherSubjects,
                                            ].map((item) => {
                                                const perf = getGradeIndicator(item.grade);
                                                return (
                                                    <div
                                                        key={item.subject}
                                                        className="flex flex-col gap-1.5 rounded-xl border border-[#E6E3F2] bg-white px-3 py-2.5"
                                                    >
                                                        <div className="flex items-center justify-between gap-2">
                                                            <span className="text-xs font-bold text-[#03236D]">
                                                                {item.subject}
                                                            </span>
                                                            <div className="flex items-center gap-1.5">
                                                                <span className="font-['Bricolage_Grotesque'] text-sm font-extrabold text-[#03236D]">
                                                                    {formatComma(item.grade)}
                                                                </span>
                                                                <span
                                                                    className="inline-block h-3.5 w-3.5 rounded-[4px] border border-slate-300"
                                                                    style={{
                                                                        backgroundColor: perf.color,
                                                                    }}
                                                                    title={perf.label}
                                                                />
                                                            </div>
                                                        </div>

                                                        {item.comment ? (
                                                            <p className="rounded-r-md border-l-2 border-[#6952e0] bg-[#F7F7FA] px-2 py-1 text-[11px] leading-snug text-[#333333]">
                                                                <b>Obs. docente:</b> {item.comment}
                                                            </p>
                                                        ) : (
                                                            <p className="rounded-r-md border-l-2 border-slate-300 bg-[#F7F7FA] px-2 py-1 text-[11px] italic text-[#62627A]">
                                                                Sin observaciones registradas en
                                                                esta asignatura.
                                                            </p>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </div>

                                        <p
                                            aria-live="polite"
                                            className={`mt-auto text-center text-[11px] ${
                                                parentJustSynced
                                                    ? "font-semibold text-emerald-700"
                                                    : "text-[#62627A]"
                                            }`}
                                        >
                                            {parentJustSynced
                                                ? `✓ Actualizado ahora mismo desde el aula de ${activeCourse.subject}.`
                                                : "Los cambios del docente se reflejan aquí al guardarlos."}
                                        </p>
                                    </div>

                                    <PhoneBottomBar
                                        activeTab="home"
                                        tabs={[
                                            {
                                                id: "home",
                                                label: "Inicio",
                                                icon: <LuLayoutGrid className="h-4 w-4" />,
                                                onClick: () => {},
                                            },
                                            {
                                                id: "grades",
                                                label: "Notas",
                                                icon: <LuBookOpen className="h-4 w-4" />,
                                                onClick: () =>
                                                    parentGradesRef.current?.scrollIntoView({
                                                        behavior: "smooth",
                                                        block: "nearest",
                                                    }),
                                            },
                                            {
                                                id: "calendar",
                                                label: "Calendario",
                                                icon: <LuCalendar className="h-4 w-4" />,
                                                onClick: () =>
                                                    setScreens((s) => ({
                                                        ...s,
                                                        parent: "calendar",
                                                    })),
                                            },
                                            {
                                                id: "messages",
                                                label: "Mensajes",
                                                icon: <LuMail className="h-4 w-4" />,
                                                onClick: () => {},
                                            },
                                        ]}
                                    />
                                </>
                            )}
                        </PhoneFrame>

                        <p className="px-1 text-sm leading-relaxed text-[#62627A]">
                            La familia consulta de forma clara calificaciones, indicadores de
                            desempeño, observaciones y asistencia por asignatura.
                        </p>
                    </article>
                </div>

                {/* Footer disclaimer */}
                <div className="mt-9 flex items-center justify-center gap-2 text-center text-xs text-[#62627A]">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[#3DD479]" />
                    Simulación interactiva con datos demostrativos locales · Todos los módulos y
                    vistas están operativos.
                </div>
            </div>
        </section>
    );
};

function PhoneFrame({ children }: { children: React.ReactNode }) {
    return (
        <div className="rounded-4xl bg-[#0F172A] p-2.5 shadow-[0_24px_48px_-16px_rgba(3,35,109,0.22)]">
            <div className="relative flex min-h-[670px] flex-col overflow-hidden rounded-[25px] bg-white">
                {children}
            </div>
        </div>
    );
}

function PhoneTopBar({ subtitle }: { subtitle: string }) {
    return (
        <div className="flex items-center justify-start gap-2 bg-white px-4 py-3">
            <div className="flex items-center gap-2">
                <img src={logo} className="w-6" alt="BABEL logo" />
                <span className="text-sm font-bold">{subtitle}</span>
            </div>
        </div>
    );
}

function PhoneBottomBar({ activeTab, tabs }: { activeTab: string; tabs: { id: string; label: string; icon: React.ReactNode; onClick: () => void }[] }) {
    return (
        <div className="mt-auto grid grid-cols-4 border-t border-[#E6E3F2] bg-white px-1 py-1.5">
            {tabs.map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                    <button
                        key={tab.id}
                        type="button"
                        onClick={tab.onClick}
                        className={`flex cursor-pointer flex-col items-center justify-center gap-0.5 rounded-lg py-1 text-[10px] font-semibold transition-colors ${
                            isActive
                                ? "font-bold text-[#6952e0]"
                                : "text-[#62627A] hover:bg-[#F7F7FA] hover:text-[#03236D]"
                        }`}
                    >
                        {tab.icon}
                        <span>{tab.label}</span>
                    </button>
                );
            })}
        </div>
    );
}

function CoordinatorBarChart({
                                 subjectFilter,
                                 onSelectSubject,
                                 selectedBarIdx,
                                 onSelectBar,
                                 chartData,
                             }: {
    subjectFilter: SubjectFilterKey;
    onSelectSubject: (k: SubjectFilterKey) => void;
    selectedBarIdx: number;
    onSelectBar: (idx: number) => void;
    chartData: { title: string; avg: number; courses: { code: string; value: number; prev: number; students: number }[] };
}) {
    const selectedItem = chartData.courses[selectedBarIdx] ?? chartData.courses[0];
    const diff = Number((selectedItem.value - selectedItem.prev).toFixed(1));

    return (
        <div className="flex flex-col gap-2">
            <div className="flex flex-wrap gap-1" role="tablist" aria-label="Filtrar por asignatura">
                {(Object.keys(SUBJECT_AVERAGES_BASE) as SubjectFilterKey[]).map((key) => (
                    <button
                        key={key}
                        type="button"
                        onClick={() => onSelectSubject(key)}
                        className={`cursor-pointer rounded-md border px-2 py-1 text-[10px] font-semibold transition-colors ${
                            subjectFilter === key
                                ? "border-[#6952e0] bg-[#6952e0] text-white"
                                : "border-[#E6E3F2] bg-[#F7F7FA] text-[#62627A] hover:border-[#6952e0] hover:text-[#03236D]"
                        }`}
                    >
                        {SUBJECT_AVERAGES_BASE[key].label}
                    </button>
                ))}
            </div>

            <div className="flex items-center justify-between rounded-lg border border-[#E6E3F2] bg-[#F7F7FA] px-2.5 py-1.5 text-[11px]">
                <span className="font-medium text-[#62627A]">{chartData.title}</span>
                <strong className="font-['Bricolage_Grotesque'] text-sm font-extrabold text-[#03236D]">
                    {formatComma(chartData.avg)} / 5,0
                </strong>
            </div>

            <div>
                <div className="grid h-32 grid-cols-5 items-end gap-2 border-b border-slate-300 bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_24%,#F1F5F9_24%,#F1F5F9_25%)] px-1.5 pt-3">
                    {chartData.courses.map((item, idx) => {
                        const heightPct = Math.max(18, Math.round((item.value / 5.0) * 100));
                        const isSelected = idx === selectedBarIdx;
                        const fill = isSelected ? getGradeIndicator(item.value).color : "#6952e0";

                        return (
                            <button
                                key={item.code}
                                type="button"
                                onClick={() => onSelectBar(idx)}
                                title={`Ver detalle de ${item.code}`}
                                className="flex h-full cursor-pointer flex-col items-center justify-end gap-1"
                            >
                                <span className="text-[10px] font-bold text-[#03236D]">
                                    {formatComma(item.value)}
                                </span>
                                <span
                                    className="w-full max-w-[28px] rounded-t-md transition-all duration-300 hover:brightness-95"
                                    style={{ height: `${heightPct}%`, backgroundColor: fill }}
                                />
                            </button>
                        );
                    })}
                </div>

                <div className="grid grid-cols-5 gap-2 px-1.5 pt-1 text-center">
                    {chartData.courses.map((item, idx) => (
                        <span
                            key={item.code}
                            className={`text-[10px] ${
                                idx === selectedBarIdx
                                    ? "font-extrabold text-[#03236D]"
                                    : "font-semibold text-[#62627A]"
                            }`}
                        >
                            {item.code}
                        </span>
                    ))}
                </div>

                <div className="mt-2 flex flex-col gap-1 rounded-lg bg-[#03236D] px-2.5 py-2 text-[11px] text-white shadow-sm">
                    <div className="flex items-center justify-between border-b border-white/15 pb-1 font-bold">
                        <span>
                            Curso {selectedItem.code} · {chartData.title}
                        </span>
                        <span>{selectedItem.students} est.</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-200">
                        <span>
                            Actual: <b className="text-white">{formatComma(selectedItem.value)}</b>
                        </span>
                        <span>
                            Anterior: {formatComma(selectedItem.prev)} (
                            <span
                                className={
                                    diff >= 0
                                        ? "font-bold text-[#3DD479]"
                                        : "font-bold text-red-400"
                                }
                            >
                                {diff >= 0 ? `+${formatComma(diff)}` : formatComma(diff)}
                            </span>
                            )
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}

function CoordinatorDonutChart({ presentPct }: { presentPct: number }) {
    const latePct = Math.max(2, Math.round((100 - presentPct) * 0.45));
    const justifiedPct = Math.max(1, Math.round((100 - presentPct) * 0.3));
    const absentPct = Math.max(1, 100 - presentPct - latePct - justifiedPct);

    const r = 36;
    const c = 2 * Math.PI * r;
    const segments = [
        { label: "Asistió", pct: presentPct, color: "#3DD479" },
        { label: "Llegó tarde", pct: latePct, color: "#FF9E02" },
        { label: "Justificada", pct: justifiedPct, color: "#17A1FA" },
        { label: "Ausente", pct: absentPct, color: "#EF4444" },
    ];

    let offset = 0;

    return (
        <div className="flex items-center gap-3.5 py-1">
            <div className="relative h-24 w-24 shrink-0">
                <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                    {segments.map((seg) => {
                        const dash = (seg.pct / 100) * c;
                        const currentOffset = -offset;
                        offset += dash;
                        return (
                            <circle
                                key={seg.label}
                                cx="50"
                                cy="50"
                                r={r}
                                fill="none"
                                stroke={seg.color}
                                strokeWidth="13"
                                strokeDasharray={`${dash} ${c}`}
                                strokeDashoffset={currentOffset}
                            />
                        );
                    })}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center leading-tight">
                    <strong className="font-['Bricolage_Grotesque'] text-base font-extrabold text-[#03236D]">
                        {presentPct}%
                    </strong>
                    <span className="text-[9px] font-semibold text-[#62627A]">Asistencia</span>
                </div>
            </div>

            <ul className="m-0 grid flex-1 list-none gap-1.5 p-0 text-[11px]">
                {segments.map((seg) => (
                    <li key={seg.label} className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-1.5 font-medium text-[#333333]">
                            <i
                                className="inline-block h-2.5 w-2.5 rounded-full"
                                style={{ backgroundColor: seg.color }}
                            />
                            {seg.label}
                        </span>
                        <b className="text-[#03236D]">{seg.pct}%</b>
                    </li>
                ))}
            </ul>
        </div>
    );
}

function PhoneCalendarView({
                               state,
                               onBack,
                               onChange,
                           }: {
    state: CalendarRoleState;
    onBack: () => void;
    onChange: (updater: (prev: CalendarRoleState) => CalendarRoleState) => void;
}) {
    const month = CALENDAR_MONTHS[state.monthIdx];
    const selectedEvents = CALENDAR_EVENTS.filter((e) => e.day === state.selectedDay);
    const upcomingList = selectedEvents.length ? selectedEvents : CALENDAR_EVENTS.slice(0, 2);

    return (
        <div className="flex flex-1 flex-col bg-white">
            <div className="flex items-center justify-between gap-2 bg-white px-4 py-3">
                <div className="flex items-center gap-2">
                    <img src={logo} className="w-6" loading="lazy" alt="BABEL logo" />
                    <span className="text-sm font-bold">
                        Calendario institucional
                    </span>
                </div>
                <button
                    type="button"
                    onClick={onBack}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-white/25 bg-white/10 px-2 py-1 text-[11px] font-semibold text-white hover:bg-white/20"
                >
                    <LuArrowLeft className="h-3 w-3" />
                    Volver
                </button>
            </div>

            {/* Month & View Controls */}
            <div className="flex items-center justify-between gap-2 border-b border-[#E6E3F2] bg-[#F7F7FA] px-3.5 py-2.5">
                <div className="flex items-center gap-1.5">
                    <button
                        type="button"
                        aria-label="Mes anterior"
                        onClick={() =>
                            onChange((prev) => ({
                                ...prev,
                                monthIdx:
                                    (prev.monthIdx - 1 + CALENDAR_MONTHS.length) %
                                    CALENDAR_MONTHS.length,
                            }))
                        }
                        className="grid h-6 w-6 cursor-pointer place-items-center rounded-md border border-[#E6E3F2] bg-white text-[#03236D] hover:border-[#6952e0] hover:text-[#6952e0]"
                    >
                        <LuChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-[96px] text-center font-['Bricolage_Grotesque'] text-xs font-bold capitalize text-[#03236D]">
                        {month.label}
                    </span>
                    <button
                        type="button"
                        aria-label="Mes siguiente"
                        onClick={() =>
                            onChange((prev) => ({
                                ...prev,
                                monthIdx: (prev.monthIdx + 1) % CALENDAR_MONTHS.length,
                            }))
                        }
                        className="grid h-6 w-6 cursor-pointer place-items-center rounded-md border border-[#E6E3F2] bg-white text-[#03236D] hover:border-[#6952e0] hover:text-[#6952e0]"
                    >
                        <LuChevronRight className="h-3.5 w-3.5" />
                    </button>
                </div>

                <div className="inline-flex rounded-lg bg-slate-200 p-0.5">
                    {(
                        [
                            { id: "month", label: "Mes" },
                            { id: "week", label: "Sem" },
                            { id: "day", label: "Día" },
                        ] as const
                    ).map((m) => (
                        <button
                            key={m.id}
                            type="button"
                            onClick={() => onChange((prev) => ({ ...prev, view: m.id }))}
                            className={`cursor-pointer rounded-md px-2 py-0.5 text-[10px] font-semibold transition-colors ${
                                state.view === m.id
                                    ? "bg-white text-[#03236D] shadow-xs"
                                    : "text-[#62627A]"
                            }`}
                        >
                            {m.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Body */}
            <div className="flex flex-1 flex-col gap-3 p-3.5">
                {state.view === "month" && (
                    <div>
                        <div className="mb-1 grid grid-cols-7 text-center text-[10px] font-bold text-[#62627A]">
                            {["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"].map((d) => (
                                <span key={d}>{d}</span>
                            ))}
                        </div>
                        <div className="grid grid-cols-7 gap-1">
                            {Array.from({ length: month.leadingEmpty }).map((_, i) => (
                                <span
                                    key={`empty-${i}`}
                                    className="grid aspect-square place-items-center text-[11px] text-slate-300"
                                >
                                    {26 + i}
                                </span>
                            ))}
                            {Array.from({ length: month.days }, (_, i) => i + 1).map((day) => {
                                const evs = CALENDAR_EVENTS.filter((e) => e.day === day);
                                const isSel = day === state.selectedDay;
                                return (
                                    <button
                                        key={day}
                                        type="button"
                                        onClick={() =>
                                            onChange((prev) => ({ ...prev, selectedDay: day }))
                                        }
                                        className={`flex aspect-square cursor-pointer flex-col items-center justify-center gap-0.5 rounded-lg border text-[11px] font-semibold transition-colors ${
                                            isSel
                                                ? "border-[#6952e0] bg-[#e0e7ff] font-extrabold text-[#6952e0]"
                                                : "border-transparent bg-white text-[#03236D] hover:border-[#E6E3F2] hover:bg-[#F7F7FA]"
                                        }`}
                                    >
                                        <span>{day}</span>
                                        <span className="flex h-1.5 gap-0.5">
                                            {evs.map((e) => (
                                                <i
                                                    key={e.title}
                                                    className="h-1 w-1 rounded-full"
                                                    style={{ backgroundColor: e.color }}
                                                />
                                            ))}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}

                {state.view === "week" && (
                    <div className="flex flex-col gap-1.5">
                        {["Lun", "Mar", "Mié", "Jue", "Vie"].map((dn, idx) => {
                            const baseDay = Math.min(month.days - 4, Math.max(1, state.selectedDay - 2));
                            const currentDay = baseDay + idx;
                            const evs = CALENDAR_EVENTS.filter((e) => e.day === currentDay);
                            return (
                                <div
                                    key={dn}
                                    className="grid grid-cols-[54px_1fr] items-start gap-2 rounded-lg border border-[#E6E3F2] bg-[#F7F7FA] px-2.5 py-2"
                                >
                                    <div className="font-['Bricolage_Grotesque'] text-xs font-bold text-[#03236D]">
                                        {dn} {currentDay}
                                        <span className="block font-['Figtree'] text-[10px] font-medium text-[#62627A]">
                                            {month.short}
                                        </span>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        {evs.length ? (
                                            evs.map((e) => (
                                                <span
                                                    key={e.title}
                                                    className="text-[11px] font-semibold text-[#03236D]"
                                                >
                                                    • {e.title}{" "}
                                                    <span className="font-normal text-[#62627A]">
                                                        ({e.time})
                                                    </span>
                                                </span>
                                            ))
                                        ) : (
                                            <span className="text-[11px] text-slate-400">
                                                Sin actividades programadas
                                            </span>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {state.view === "day" && (
                    <div className="flex flex-col gap-2">
                        {selectedEvents.length ? (
                            selectedEvents.map((e) => (
                                <div
                                    key={e.title}
                                    className="grid grid-cols-[58px_1fr] items-start gap-2.5 rounded-lg border border-[#E6E3F2] border-l-[3px] bg-white px-2.5 py-2"
                                    style={{ borderLeftColor: e.color }}
                                >
                                    <span className="text-[11px] font-bold text-[#6952e0]">
                                        {e.time}
                                    </span>
                                    <div>
                                        <b className="block text-xs text-[#03236D]">{e.title}</b>
                                        <span className="text-[11px] text-[#62627A]">
                                            {e.detail}
                                        </span>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="rounded-lg border border-[#E6E3F2] bg-[#F7F7FA] px-3 py-2 text-xs text-[#62627A]">
                                No hay eventos registrados para el día {state.selectedDay} de{" "}
                                {month.label}.
                            </div>
                        )}
                    </div>
                )}

                {/* Upcoming Events */}
                <div className="mt-auto flex flex-col gap-1.5 border-t border-[#E6E3F2] pt-2.5">
                    <div className="flex items-center justify-between text-[11px] font-bold text-[#03236D]">
                        <span>
                            Agenda del {state.selectedDay} de {month.label}
                        </span>
                        <span className="text-[#6952e0]">{upcomingList.length} evento(s)</span>
                    </div>
                    {upcomingList.map((e) => (
                        <div
                            key={e.title}
                            className="flex items-center gap-2 rounded-lg border border-[#E6E3F2] bg-[#F7F7FA] px-2.5 py-1.5"
                        >
                            <span
                                className="h-2.5 w-2.5 shrink-0 rounded-full"
                                style={{ backgroundColor: e.color }}
                            />
                            <div className="leading-tight">
                                <b className="block text-[11px] text-[#03236D]">{e.title}</b>
                                <span className="text-[10px] text-[#62627A]">
                                    {e.day} de {month.label} · {e.time} — {e.detail}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <PhoneBottomBar
                activeTab="calendar"
                tabs={[
                    {
                        id: "home",
                        label: "Inicio",
                        icon: <LuLayoutGrid className="h-4 w-4" />,
                        onClick: onBack,
                    },
                    {
                        id: "summary",
                        label: "Resumen",
                        icon: <LuBookOpen className="h-4 w-4" />,
                        onClick: onBack,
                    },
                    {
                        id: "calendar",
                        label: "Calendario",
                        icon: <LuCalendar className="h-4 w-4" />,
                        onClick: () => {},
                    },
                    {
                        id: "more",
                        label: "Más",
                        icon: <LuMenu className="h-4 w-4" />,
                        onClick: onBack,
                    },
                ]}
            />
        </div>
    );
}