import { MODULES_LIST, type CSSVars } from "../data/LandingContent.ts";

export const ModulesSection = () => {
    return (
        <section
            className="section-padded"
            style={{ background: "var(--color-surface)" }}
            id="modulos"
        >
            <div className="container">
                <h2 data-reveal>Módulos para operar la institución</h2>
                <p className="section-subtitle" data-reveal>
                    La capacitación y el acompañamiento para los usuarios en el manejo de BABEL
                    hacen parte de la propuesta.
                </p>

                <div className="modules-grid" id="modules-grid">
                    {MODULES_LIST.map((mod, idx) => (
                        <div
                            key={mod.id}
                            className="module-card"
                            data-reveal
                            style={{ "--delay": `${(idx % 3) * 0.08}s` } as CSSVars}
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d={mod.iconPath} />
                            </svg>
                            <span>{mod.title}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};