import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../../assets/images/logo.png";
import { useAuth } from "../../../auth/useAuth.ts";

const ROLE_HOME: Record<string, string> = {
    principal: "/principal/dashboard",
    admin: "/principal/dashboard",
    teacher: "/teacher/dashboard",
    student: "/student/dashboard",
    parent: "/parent/dashboard",
};

export const LandingNavbar = () => {
    const token = useAuth((s) => s.token);
    const user = useAuth((s) => s.user);
    const dashboardPath = token && user?.role ? ROLE_HOME[user.role] : null;

    const [isHidden, setIsHidden] = useState(false);
    const lastScrollY = useRef(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentY = window.scrollY;
            const delta = currentY - lastScrollY.current;

            if (currentY <= 68) {
                setIsHidden(false);
                lastScrollY.current = currentY;
                return;
            }

            if (Math.abs(delta) < 6) return;

            setIsHidden(delta > 0);
            lastScrollY.current = currentY;
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            aria-label="Navegación principal"
            className={`px-5 ${isHidden ? "is-hidden" : ""}`}
        >
            <div className="max-w-6xl nav-main mx-auto bg-white/80 w-full rounded-xl">
                <div className="container">
                    <a className="navbar-brand" href="#inicio">
                        <img src={logo} alt="Logo BABEL" fetchPriority="high" />
                        <span>
                        BABEL<small>Recursos Académicos</small>
                    </span>
                    </a>

                    <div className="navbar-links">
                        <a href="#inicio">Inicio</a>
                        <a href="#soluciones">Soluciones</a>
                        <a href="#plataforma">Plataforma</a>
                        <a href="#acompanamiento">Acompañamiento</a>
                        <a href="#preguntas">Preguntas</a>

                        <div className="navbar-actions">
                            <Link
                                className="button button-outline"
                                to={dashboardPath ?? "/login"}
                            >
                                <span>{dashboardPath ? "Ir al panel" : "Iniciar sesión"}</span>
                            </Link>
                            <a className="button navbar-cta-advisor" href="#contacto">
                                <span>Solicita asesor</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};