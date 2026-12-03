import type { CSSVars } from "../data/LandingContent.ts";

export const SolutionsSection = () => {
    return (
        <section className="section-padded solutions-section" id="soluciones">
            <div className="container">
                <h2 className="display-heading" data-reveal>
                    Más organización.<em>Mejores decisiones.</em>
                </h2>

                <div className="solutions-grid">
                    <article className="solution-card solution-card-organize" data-reveal>
                        <small>01 / ORGANIZA</small>
                        <div className="solution-icon">
                            <svg viewBox="0 0 24 24">
                                <path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5" />
                            </svg>
                        </div>
                        <h3>Información centralizada.</h3>
                        <p>
                            Organiza la información institucional y facilita el acceso a los datos
                            relevantes.
                        </p>
                        <div className="solution-mockup">
                            <div className="mockup-list-item" style={{ "--step-index": 0 } as CSSVars}>
                                Académico<i />
                            </div>
                            <div className="mockup-list-item" style={{ "--step-index": 1 } as CSSVars}>
                                Institucional<i />
                            </div>
                            <div className="mockup-list-item" style={{ "--step-index": 2 } as CSSVars}>
                                Comunidad<i />
                            </div>
                        </div>
                    </article>

                    <article
                        className="solution-card solution-card-connect"
                        data-reveal
                        style={{ "--delay": ".12s" } as CSSVars}
                    >
                        <small>02 / CONECTA</small>
                        <div className="solution-icon">
                            <svg viewBox="0 0 24 24">
                                <path d="M10 3h4v4h-4zM3 17h4v4H3zM17 17h4v4h-4zM12 7v5M5 17v-3h14v3" />
                            </svg>
                        </div>
                        <h3>Procesos integrados.</h3>
                        <p>
                            Conecta la gestión académica y administrativa en un mismo ecosistema.
                        </p>
                        <div className="solution-mockup mockup-row">
                            <span className="mockup-pill" style={{ "--step-index": 0 } as CSSVars}>
                                Académica
                            </span>
                            <span className="mockup-arrow">→</span>
                            <span className="mockup-pill" style={{ "--step-index": 2 } as CSSVars}>
                                Administrativa
                            </span>
                        </div>
                    </article>

                    <article
                        className="solution-card solution-card-communicate"
                        data-reveal
                        style={{ "--delay": ".24s" } as CSSVars}
                    >
                        <small>03 / COMUNICA</small>
                        <div className="solution-icon">
                            <svg viewBox="0 0 24 24">
                                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
                            </svg>
                        </div>
                        <h3>Comunidad conectada.</h3>
                        <p>
                            Facilita la interacción entre directivos, docentes, estudiantes y
                            familias.
                        </p>
                        <div className="solution-mockup mockup-row mockup-avatars-group">
                            <span className="mockup-avatar" style={{ "--step-index": 0 } as CSSVars}>
                                D
                            </span>
                            <span className="mockup-avatar" style={{ "--step-index": 1 } as CSSVars}>
                                C
                            </span>
                            <span
                                className="mockup-avatar mockup-avatar-accent"
                                style={{ "--step-index": 2 } as CSSVars}
                            >
                                P
                            </span>
                            <span className="mockup-pill" style={{ "--step-index": 4 } as CSSVars}>
                                + comunidad
                            </span>
                        </div>
                    </article>

                    <article
                        className="solution-card solution-card-support"
                        data-reveal
                        style={{ "--delay": ".36s" } as CSSVars}
                    >
                        <small>04 / ACOMPAÑA</small>
                        <div className="solution-icon">
                            <svg viewBox="0 0 24 24">
                                <path d="M9 3h6v3H9zM7 5H5v16h14V5h-2M9 14l2 2 4-4" />
                            </svg>
                        </div>
                        <h3>Seguimiento oportuno.</h3>
                        <p>
                            Ayuda a identificar novedades y hacer seguimiento a procesos
                            institucionales.
                        </p>
                        <div className="solution-mockup">
                            <div className="mockup-bars">
                                <i style={{ "--step-index": 0, background: "#3ecf70" } as CSSVars} />
                                <i style={{ "--step-index": 1, background: "#ffd60a" } as CSSVars} />
                                <i style={{ "--step-index": 2, background: "#ff3b30" } as CSSVars} />
                            </div>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
};