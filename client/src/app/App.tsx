import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom";
import { Toaster } from "react-hot-toast";
import ProtectedRoute from "../auth/Route.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";


import LoginPage from "./auth/LoginPage.tsx";
import TeacherDashboard from "../pages/teacher/dashboard/TeacherDashboard.tsx";
import PrincipalDashboard from "../pages/principal/dashboard/PrincipalDashboard.tsx";
import NotFoundPage from "../pages/misc/notFoundPage.tsx";
import PrincipalLayout from "../pages/principal/PrincipalLayout.tsx";
import Community from "../pages/principal/community/Community.tsx";
import TeacherLayout from "../pages/teacher/TeacherLayout.tsx";
import NotificationCenter from "../pages/principal/notifications/NotificationCenter.tsx";
import AttendanceCenter from "../pages/principal/notifications/attendance/Attendance.tsx";
import StudentLayout from "../pages/student/StudentLayout.tsx";
import StudentDashboard from "../pages/student/dashboard/StudentDashboard.tsx";
import Students from "../pages/principal/community/students/Students.tsx";
import Teachers from "../pages/principal/community/teachers/Teachers.tsx";
import TeacherProfile from "../pages/principal/community/teachers/TeacherProfile.tsx";
import Courses from "../pages/principal/courses/Courses.tsx";
import CourseDetails from "../pages/principal/courses/CourseDetails.tsx";
import Setup from "../pages/principal/files/Setup.tsx";
import Details from "../pages/principal/files/areas/Details.tsx";
import TeacherClasses from "../pages/teacher/classes/Classes.tsx";
import ClassesDetails from "../pages/principal/courses/classes/ClassesDetails.tsx";
import ClassDetails from "../pages/teacher/classes/ClassDetails.tsx";
import GradingTemplateDetails from "../features/director/school-setup/components/grading-templates/GradingTemplateDetails.tsx";
import ParentLayout from "../pages/parent/ParentLayout.tsx";
import ParentDashboard from "../pages/parent/dashboard/ParentDashboard.tsx";
import Parents from "../pages/principal/community/parents/parents.tsx";
import CumulativeGPA from "../pages/parent/cumulativeGPA/CumulativeGPA.tsx";
import AcademicTracking from "../pages/parent/academic-tracking/AcademicTracking.tsx";
import TeacherCalendar from "../pages/teacher/calendar/TeacherCalendar.tsx";
import StudentProfile from "../pages/principal/community/students/StudentProfile.tsx";
import PrincipalAnnouncementsLayout from "../pages/principal/announcements/PrincipalAnnouncementsLayout.tsx";
import TeacherAnnouncementsLayout from "../pages/teacher/announcements/TeacherAnnouncementsLayout.tsx";
import ParentAnnouncementsLayout from "../pages/parent/announcements/ParentAnnouncementsLayout.tsx";
import PrincipalCumulativeRecord from "../pages/principal/courses/cumulative-record/PrincipalCumulativeRecord.tsx";
import TeacherCourse from "../pages/teacher/course/TeacherCourse.tsx";
import TeacherCumulativeRecord from "../pages/teacher/course/cumulative-record/TeacherCumulativeRecord.tsx";
import PrincipalCourseSchedule from "../pages/principal/courses/course-schedule/PrincipalCourseSchedule.tsx";
import TeacherCourseSchedule from "../pages/teacher/course/shedule/TeacherCourseSchedule.tsx";
import LandingPage from "./landing/LandingPage.tsx";

const queryClient = new QueryClient();

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <Toaster
                position="top-center"
                toastOptions={{
                    duration: 3000,
                    style: {
                        background: "#ffffff",
                        color: "#333333",
                        borderRadius: "8px",
                    },
                }}
            />

            <BrowserRouter>
                <Routes>
                    {/* Public routes */}
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/login" element={<LoginPage />} />

                    {/* Principal */}
                    <Route
                        path="/principal"
                        element={
                            <ProtectedRoute roles={["principal", "admin"]}>
                                <PrincipalLayout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<Navigate to="dashboard" replace />} />
                        <Route path="dashboard" element={<PrincipalDashboard />} />

                        <Route path="cursos" element={<Courses />}>
                            <Route path=":courseId" element={<CourseDetails />} />
                            <Route path=":courseId/clase/:classId" element={<ClassesDetails />} />
                            <Route path=":courseId/acumulados" element={<PrincipalCumulativeRecord />} />
                            <Route path=":courseId/horario" element={<PrincipalCourseSchedule />} />
                        </Route>

                        <Route path="comunidad" element={<Community />} />
                        <Route path="comunidad/profesores" element={<Teachers />} />
                        <Route path="comunidad/profesores/:id" element={<TeacherProfile />} />
                        <Route path="comunidad/estudiantes" element={<Students />} />
                        <Route path="comunidad/estudiantes/:id" element={<StudentProfile />} />
                        <Route path="comunidad/padres" element={<Parents />} />

                        <Route path="formatos" element={<Setup />} />
                        <Route path="formatos/areas/:areaId" element={<Details />} />
                        <Route path="formatos/grading-templates/:gradingId" element={<GradingTemplateDetails />} />

                        <Route path="notificaciones" element={<NotificationCenter />} />
                        <Route path="notificaciones/asistencia" element={<AttendanceCenter />} />

                        <Route path="comunicados" element={<PrincipalAnnouncementsLayout />} />
                    </Route>

                    {/* Teacher */}
                    <Route
                        path="/teacher"
                        element={
                            <ProtectedRoute roles={["teacher"]}>
                                <TeacherLayout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<Navigate to="dashboard" replace />} />
                        <Route path="dashboard" element={<TeacherDashboard />} />

                        <Route path="clases" element={<TeacherClasses />}>
                            <Route path=":classId" element={<ClassDetails />} />
                            <Route path="cso/:courseId" element={<TeacherCourse />} />
                            <Route path="cso/:courseId/acumulados" element={<TeacherCumulativeRecord />} />
                            <Route path="cso/:courseId/horario" element={<TeacherCourseSchedule />} />
                        </Route>

                        <Route path="calendar" element={<TeacherCalendar />} />
                        <Route path="comunicados" element={<TeacherAnnouncementsLayout />} />
                    </Route>

                    {/* Student */}
                    <Route
                        path="/student"
                        element={
                            <ProtectedRoute roles={["student"]}>
                                <StudentLayout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<Navigate to="dashboard" replace />} />
                        <Route path="dashboard" element={<StudentDashboard />} />
                    </Route>

                    {/* Parent */}
                    <Route
                        path="/parent"
                        element={
                            <ProtectedRoute roles={["parent"]}>
                                <ParentLayout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<Navigate to="dashboard" replace />} />
                        <Route path="dashboard" element={<ParentDashboard />} />

                        <Route path="acumulado" element={<CumulativeGPA />} />
                        <Route path="seguimiento-academico" element={<AcademicTracking />} />
                        <Route path="comunicados" element={<ParentAnnouncementsLayout />} />
                    </Route>

                    {/* Not Found */}
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </BrowserRouter>
        </QueryClientProvider>
    )
}

export default App;