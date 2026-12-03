import { useEffect, useRef } from "react";
import logo from "../../../assets/images/logo.png";
import type { CSSVars } from "../data/LandingContent.ts";

const HEADLINE_WORDS = ["Plataforma", "digital", "de", "gestión", "académica"];

const HERO_TABLE_ROWS = [
    { name: "Estudiante A", grade: "4,5", width: "100%", color: "#3ecf70" },
    { name: "Estudiante B", grade: "3,8", width: "94%", color: "#ffd60a" },
    { name: "Estudiante C", grade: "3,5", width: "85%", color: "#ff9f0a" },
    { name: "Estudiante D", grade: "3,1", width: "72%", color: "#ff3b30" },
    { name: "Estudiante E", grade: "4,2", width: "98%", color: "#3ecf70" },
];

export const HeroSection = () => {
    const heroRef = useRef<HTMLElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const hero = heroRef.current;
        const stage = stageRef.current;
        if (!hero || !stage) return;

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (!reducedMotion) {
            const counters = Array.from(stage.querySelectorAll<HTMLElement>("[data-count-to]"));
            const start = performance.now();
            const duration = 1200;
            let frameId = 0;

            const tickCounters = (now: number) => {
                const progress = Math.min(1, (now - start) / duration);
                const eased = 1 - Math.pow(1 - progress, 3);

                for (const el of counters) {
                    const target = Number(el.dataset.countTo ?? 0);
                    const decimals = Number(el.dataset.decimals ?? 0);
                    const suffix = el.dataset.suffix ?? "";
                    const current = (target * eased).toFixed(decimals).replace(".", ",");
                    el.textContent = `${current}${suffix}`;
                }

                if (progress < 1) {
                    frameId = requestAnimationFrame(tickCounters);
                }
            };

            frameId = requestAnimationFrame(tickCounters);

            return () => cancelAnimationFrame(frameId);
        }
    }, []);

    useEffect(() => {
        const hero = heroRef.current;
        const stage = stageRef.current;
        if (!hero || !stage) return;

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const layers = Array.from(stage.querySelectorAll<HTMLElement>("[data-parallax]"));

        const handlePointerMove = (e: PointerEvent) => {
            if (e.pointerType === "touch") return;

            const rect = hero.getBoundingClientRect();
            const relX = e.clientX - rect.left;
            const relY = e.clientY - rect.top;

            hero.style.setProperty("--mouse-x", `${relX}px`);
            hero.style.setProperty("--mouse-y", `${relY}px`);
            hero.style.setProperty("--spotlight-opacity", "1");

            if (!reducedMotion) {
                const nx = (relX / rect.width - 0.5) * 16;
                const ny = (relY / rect.height - 0.5) * 16;
                for (const layer of layers) {
                    const depth = Number(layer.dataset.parallax ?? 0);
                    layer.style.transform = `translate3d(${nx * depth}px, ${ny * depth}px, 0)`;
                }
            }
        };

        const handlePointerLeave = () => {
            hero.style.setProperty("--spotlight-opacity", "0");

            if (!reducedMotion) {
                for (const layer of layers) {
                    layer.style.transform = "";
                }
            }
        };

        const handleScroll = () => {
            if (reducedMotion) return;
            const rect = hero.getBoundingClientRect();
            const progress = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));
            stage.style.setProperty("--hero-progress", progress.toFixed(4));
        };

        hero.addEventListener("pointermove", handlePointerMove, { passive: true });
        hero.addEventListener("pointerleave", handlePointerLeave);
        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();

        return () => {
            hero.removeEventListener("pointermove", handlePointerMove);
            hero.removeEventListener("pointerleave", handlePointerLeave);
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <header className="hero-section" id="inicio" ref={heroRef}>
            <div className="hero-spotlight" />
            <div className="hero-blob hero-blob-primary" />
            <div className="hero-blob hero-blob-secondary" />

            <div className="container">
                <p className="hero-slogan animate-enter">
                    Nos adaptamos, para evolucionar juntos.
                </p>

                <div className="hero-grid">
                    <div>
                        <h1 id="hero-title">
                            {HEADLINE_WORDS.map((word, index) => (
                                <span
                                    key={word}
                                    className="headline-word"
                                    style={{ "--index": index } as CSSVars}
                                >
                                    <i>{word}</i>
                                    {index < HEADLINE_WORDS.length - 1 ? "\u00A0" : ""}
                                </span>
                            ))}
                        </h1>

                        <p className="hero-lead animate-enter" style={{ "--delay": ".5s" } as CSSVars}>
                            Automatiza procesos de gestión en tu institución educativa.
                        </p>

                        <div className="hero-actions animate-enter" style={{ "--delay": ".62s" } as CSSVars}>
                            <a className="button" href="#contacto">
                                <span>Solicita asesor</span>
                            </a>
                            <a className="button button-outline" href="#plataforma">
                                <span>Ver la plataforma</span>
                            </a>
                        </div>
                    </div>

                    <div
                        className="hero-stage animate-enter"
                        id="hero-stage"
                        ref={stageRef}
                        style={{ "--delay": ".3s" } as CSSVars}
                    >
                        <div className="parallax-layer tablet-wrapper" data-parallax="-0.5">
                            <div className="tablet-frame">
                                <div className="tablet-screen">
                                    <div className="tablet-topbar">
                                        <img src={logo} alt="" aria-hidden="true" />
                                        <b>BABEL</b>
                                        <span className="tablet-search">
                                            Buscar curso o estudiante…
                                        </span>
                                    </div>

                                    <div className="tablet-sidebar">
                                        <span className="is-active">Inicio</span>
                                        <span>Cursos</span>
                                        <span>Estudiantes</span>
                                        <span>Reportes</span>
                                        <span>Ajustes</span>
                                    </div>

                                    <div className="tablet-main">
                                        <p className="tablet-main-title">Resumen del curso 701</p>

                                        <div className="kpi-grid">
                                            <div>
                                                <small>Promedio general</small>
                                                <strong data-count-to="3.64" data-decimals="2">
                                                    3,64
                                                </strong>
                                                <em>
                                                    <i
                                                        className="status-dot"
                                                        style={{ background: "#ff9f0a", color: "#ff9f0a" }}
                                                    />
                                                    Nivel básico
                                                </em>
                                            </div>
                                            <div>
                                                <small>Asistencia</small>
                                                <strong
                                                    data-count-to="88.1"
                                                    data-decimals="1"
                                                    data-suffix="%"
                                                >
                                                    88,1%
                                                </strong>
                                                <em>
                                                    <i
                                                        className="status-dot"
                                                        style={{ background: "#ffd60a", color: "#ffd60a" }}
                                                    />
                                                    Seguimiento
                                                </em>
                                            </div>
                                            <div>
                                                <small>Alertas activas</small>
                                                <strong data-count-to="11" data-decimals="0">
                                                    11
                                                </strong>
                                                <em className="status-dots-group">
                                                    <i className="status-dot" style={{ background: "#3ecf70", color: "#3ecf70" }} />
                                                    <i className="status-dot" style={{ background: "#ffd60a", color: "#ffd60a" }} />
                                                    <i className="status-dot" style={{ background: "#ff9f0a", color: "#ff9f0a" }} />
                                                    <i className="status-dot" style={{ background: "#ff3b30", color: "#ff3b30" }} />
                                                </em>
                                            </div>
                                        </div>

                                        <div className="mini-table">
                                            <div className="mini-table-header">
                                                <span>Estudiante</span>
                                                <span>Promedio</span>
                                                <span>Asistencia</span>
                                                <span>Alerta</span>
                                            </div>
                                            {HERO_TABLE_ROWS.map((row, idx) => (
                                                <div
                                                    key={row.name}
                                                    className="mini-table-row"
                                                    style={{ "--index": idx } as CSSVars}
                                                >
                                                    <span>{row.name}</span>
                                                    <b>{row.grade}</b>
                                                    <div className="metric-bar">
                                                        <i style={{ width: row.width }} />
                                                    </div>
                                                    <i
                                                        className="status-dot"
                                                        style={{ background: row.color, color: row.color }}
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Phone Mockup */}
                        <div className="parallax-layer phone-wrapper" data-parallax="1.3">
                            <div className="phone-frame">
                                <div className="phone-screen">
                                    <div className="phone-header">
                                        <img src={logo} alt="" aria-hidden="true" />
                                        <b>BABEL</b>
                                    </div>
                                    <strong className="phone-greeting">¡Hola, familia!</strong>
                                    <small>Resumen académico</small>
                                    <div className="phone-card">
                                        <small>Promedio del periodo</small>
                                        <strong data-count-to="3.98" data-decimals="2">
                                            3,98
                                        </strong>
                                        <div className="phone-progress-bar">
                                            <i />
                                        </div>
                                    </div>
                                    <div className="phone-card">
                                        <small>Asistencia</small>
                                        <strong
                                            data-count-to="100"
                                            data-decimals="0"
                                            data-suffix="%"
                                        >
                                            100%
                                        </strong>
                                        <em>
                                            <i
                                                className="status-dot"
                                                style={{ background: "#3ecf70", color: "#3ecf70" }}
                                            />
                                            Sin alertas
                                        </em>
                                    </div>
                                    <div className="phone-card phone-card-action">
                                        <small>Asignaturas</small>
                                        <b>Ver progreso →</b>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Floating Notification Chips */}
                        <div className="parallax-layer chip-alert" data-parallax="1.2">
                            <div className="floating-chip animate-float">
                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="#9757FF"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                >
                                    <path d="M12 9v4M12 17h.01" />
                                    <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
                                </svg>
                                Alerta de desempeño
                            </div>
                        </div>
                        <div className="parallax-layer chip-notification" data-parallax="-1">
                            <div className="floating-chip animate-float">
                                <i />
                                Nueva notificación
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};