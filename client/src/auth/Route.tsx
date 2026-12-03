import { Navigate } from "react-router-dom";
import { useAuth } from "./useAuth.ts";
import type { JSX } from "react";

const ROLE_HOME: Record<string, string> = {
    principal: "/principal/dashboard",
    admin: "/principal/dashboard",
    teacher: "/teacher/dashboard",
    student: "/student/dashboard",
    parent: "/parent/dashboard",
};

export default function ProtectedRoute({
                                           children,
                                           roles,
                                       }: {
    children: JSX.Element;
    roles?: string[];
}) {
    const { token, user } = useAuth();
    const userRole = user?.role;

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (roles && (!userRole || !roles.includes(userRole))) {
        const fallback = (userRole && ROLE_HOME[userRole]) || "/login";
        return <Navigate to={fallback} replace />;
    }

    return children;
}