import { useEffect, useRef, useState } from "react";
import type { CSSVars } from "../data/LandingContent.ts";
import { FaWhatsapp } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

export const SolutionsSection = () => {
    const pinRef = useRef<HTMLDivElement>(null);
    const headingRef = useRef<HTMLHeadingElement>(null);
    const screenRef = useRef<HTMLDivElement>(null);
    const [screenActive, setScreenActive] = useState(false);

    useEffect(() => {
        const pin = pinRef.current;
        const heading = headingRef.current;
        const screen = screenRef.current;
        if (!pin || !heading || !screen) return;

        const handleScroll = () => {
            if (window.innerWidth <= 900) {
                pin.style.setProperty("--eco-after", "1");
                heading.style.transform = "";
                screen.style.transform = "";
                screen.style.opacity = "1";
                setScreenActive(true);
                return;
            }

            const rect = pin.getBoundingClientRect();
            const vh = window.innerHeight;
            const scrollable = Math.max(1, rect.height - vh);
            const p = Math.min(1, Math.max(0, -rect.top / scrollable));

            // Reveal paragraph/CTAs and slide in the Panel Directivo card as you scroll
            const afterProgress = Math.min(1, Math.max(0, (p - 0.15) / 0.45));
            const screenProgress = Math.min(1, Math.max(0, (p - 0.2) / 0.5));

            pin.style.setProperty("--eco-after", afterProgress.toFixed(3));
            heading.style.transform = `translateY(${((1 - afterProgress) * 28).toFixed(1)}px)`;
            screen.style.transform = `translateY(${((1 - screenProgress) * 44).toFixed(1)}px) scale(${(0.94 + screenProgress * 0.06).toFixed(3)})`;
            screen.style.opacity = screenProgress.toFixed(3);

            if (screenProgress > 0.35) {
                setScreenActive(true);
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("resize", handleScroll, { passive: true });
        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };
    }, []);

    return (
        <section className="ecosystem-solutions-section" id="soluciones">
            <div className="ecosystem-pin" ref={pinRef}>
                <div className="ecosystem-pin-sticky">
                    <div className="container ecosystem-row">
                        <div className="ecosystem-text">
                            <h2 className="ecosystem-heading" ref={headingRef}>
                                Tu institución educativa, conectada y organizada en un ecosistema
                                digital
                            </h2>
                            <div className="ecosystem-after">
                                <p className="ecosystem-paragraph">
                                    Automatiza la operación diaria, sincroniza las áreas académicas
                                    y administrativas, y toma decisiones directivas con indicadores
                                    en tiempo real.
                                </p>
                                <div className="hero-actions">
                                    <a className="button" href="#contacto">
                                        <span>Solicita asesor →</span>
                                    </a>
                                    <a className="text-link" href="#modulos">
                                        Explorar módulos
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div
                            className={`ecosystem-screen ${screenActive ? "is-active" : ""}`}
                            ref={screenRef}
                        >
                            <div className="panel-card">
                                <div className="panel-header">
                                    <i className="panel-dot" />
                                    <b>Panel Directivo · Periodo III</b>
                                    <em>Operación al día</em>
                                </div>

                                <div className="panel-kpis">
                                    <div className="kpi-box">
                                        <small>Asistencia hoy</small>
                                        <div className="kpi-value-row">
                                            <strong>96,8%</strong>
                                            <span className="kpi-up">+1,4%</span>
                                        </div>
                                        <div className="kpi-bar">
                                            <i style={{ "--width": "96.8%" } as CSSVars} />
                                        </div>
                                    </div>
                                    <div className="kpi-box">
                                        <small>Boletines listos</small>
                                        <div className="kpi-value-row">
                                            <strong>100%</strong>
                                            <span className="kpi-auto">Automático</span>
                                        </div>
                                        <div className="kpi-bar kpi-bar-green">
                                            <i style={{ "--width": "100%" } as CSSVars} />
                                        </div>
                                    </div>
                                </div>

                                <div className="panel-notice">
                                    <span className="notice-check" aria-hidden="true">
                                        <svg viewBox="0 0 24 24">
                                            <circle cx="12" cy="12" r="9" />
                                            <path d="M8.5 12.5l2.5 2.5 4.5-5" />
                                        </svg>
                                    </span>
                                    <div>
                                        <b>Cierre de notas sincronizado</b>
                                        <small>38 docentes · Sin novedades pendientes</small>
                                    </div>
                                    <em>Ahora</em>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 4 Redesigned Feature Cards */}
            <div className="container">
                <div className="solutions-grid">
                    <article className="solution-card card-t1" data-reveal>
                        <small>01 / CENTRALIZA</small>
                        <div className="card-header-row">
                            <div className="card-icon">
                                <svg viewBox="0 0 24 24">
                                    <path d="M3 7h18v13H3zM8 7V4h8v3M3 12h18" />
                                </svg>
                            </div>
                            <h3>Datos unificados.</h3>
                        </div>
                        <p>
                            Consolida matrículas, calificaciones y cartera en una sola fuente
                            confiable, eliminando archivos dispersos.
                        </p>
                        <div className="mockup-stack">
                            <div className="mockup-line" style={{ "--step": 0 } as CSSVars}>
                                Expediente estudiantil<i />
                            </div>
                            <div className="mockup-line" style={{ "--step": 1 } as CSSVars}>
                                Gestión financiera<i />
                            </div>
                            <div className="mockup-line" style={{ "--step": 2 } as CSSVars}>
                                Reportes ministeriales<i />
                            </div>
                        </div>
                    </article>

                    <article
                        className="solution-card card-t2"
                        data-reveal
                        style={{ "--delay": ".12s" } as CSSVars}
                    >
                        <small>02 / AUTOMATIZA</small>
                        <div className="card-header-row">
                            <div className="card-icon">
                                <svg viewBox="0 0 24 24">
                                    <path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5" />
                                </svg>
                            </div>
                            <h3>Flujos sin fricción.</h3>
                        </div>
                        <p>
                            Sincroniza la planeación docente con la emisión de certificados y
                            boletines de forma automática.
                        </p>
                        <div className="flow-box">
                            <div className="flow-header">
                                <span>Flujo en tiempo real</span>
                                <b>Auto-sync</b>
                            </div>
                            <div className="flow-row">
                                <span className="pill" style={{ "--step": 0 } as CSSVars}>
                                    Aula
                                </span>
                                <span className="flow-arrow">→</span>
                                <span className="pill" style={{ "--step": 1 } as CSSVars}>
                                    Boletín
                                </span>
                                <span className="flow-arrow">→</span>
                                <span className="pill" style={{ "--step": 2 } as CSSVars}>
                                    Rectoría
                                </span>
                            </div>
                            <div className="flow-ok">✓ Cero doble digitación de datos</div>
                        </div>
                    </article>

                    <article
                        className="solution-card card-t3"
                        data-reveal
                        style={{ "--delay": ".24s" } as CSSVars}
                    >
                        <small>03 / CONECTA</small>
                        <div className="card-header-row">
                            <div className="card-icon">
                                <svg viewBox="0 0 24 24">
                                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
                                </svg>
                            </div>
                            <h3>Comunidad conectada.</h3>
                        </div>
                        <p>
                            Canales directos y circulares trazables que mantienen informados a
                            directivos, docentes y familias.
                        </p>
                        <div className="comm-icons">
                            <SiGmail />
                            <FaWhatsapp />
                        </div>
                        <div className="comm-box">
                            <div className="comm-row-1">
                                Circular académica #14<em>98% leída</em>
                            </div>
                            <div className="avatar-group">
                                <span className="avatar av-1" style={{ "--step": 0 } as CSSVars}>
                                    DI
                                </span>
                                <span className="avatar av-2" style={{ "--step": 1 } as CSSVars}>
                                    DO
                                </span>
                                <span className="avatar av-3" style={{ "--step": 2 } as CSSVars}>
                                    FAM
                                </span>
                            </div>
                        </div>
                    </article>

                    <article
                        className="solution-card card-t4"
                        data-reveal
                        style={{ "--delay": ".36s" } as CSSVars}
                    >
                        <small>04 / PREVIENE</small>
                        <div className="card-header-row">
                            <div className="card-icon">
                                <svg viewBox="0 0 24 24">
                                    <path d="M9 3h6v3H9zM7 5H5v16h14V5h-2M9 14l2 2 4-4" />
                                </svg>
                            </div>
                            <h3>Alertas tempranas.</h3>
                        </div>
                        <p>
                            Detecta variaciones en asistencia o desempeño a tiempo para intervenir
                            antes del cierre de periodo.
                        </p>
                        <div className="risk-box">
                            <div className="risk-title">Semáforo de riesgo</div>
                            <div className="risk-bars">
                                <i style={{ "--step": 0, background: "#3ecf70" } as CSSVars} />
                                <i style={{ "--step": 1, background: "#ffd60a" } as CSSVars} />
                                <i style={{ "--step": 2, background: "#ff9f0a" } as CSSVars} />
                                <i style={{ "--step": 3, background: "#ff3b30" } as CSSVars} />
                            </div>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
};