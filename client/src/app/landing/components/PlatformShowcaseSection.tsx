import { useEffect, useRef, useState } from "react";
import {
    SHOWCASE_ALERTS,
    SHOWCASE_BARS,
    SHOWCASE_HEATMAP_ROWS,
    SHOWCASE_STEPS,
    SHOWCASE_STUDENTS,
    type CSSVars,
} from "../data/LandingContent.ts";

const HEATMAP_COLORS: Record<number, string> = {
    1: "#ff3b30",
    2: "#ffd60a",
    3: "#00C950",
    4: "#155DFC"
};

export const PlatformShowcaseSection = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const windowRef = useRef<HTMLDivElement>(null);
    const laneRef = useRef<HTMLDivElement>(null);
    const [activeStep, setActiveStep] = useState(0);

    useEffect(() => {
        const section = sectionRef.current;
        const win = windowRef.current;
        const lane = laneRef.current;
        if (!section || !win || !lane) return;

        const handleScroll = () => {
            const rect = section.getBoundingClientRect();
            const vh = window.innerHeight;
            const scrollable = Math.max(1, rect.height - vh);
            const progress = Math.min(0.9999, Math.max(0, -rect.top / scrollable));

            const total = SHOWCASE_STEPS.length;
            const idx = Math.min(total - 1, Math.floor(progress * total));
            setActiveStep((prev) => (prev === idx ? prev : idx));

            // Subtle horizontal glide + slight 3D perspective inside the lane
            const maxX = Math.max(0, lane.clientWidth - win.clientWidth);
            const translateX = progress * maxX;
            const stepFrac = progress * total - idx;
            const tiltY = (0.5 - stepFrac) * 6;
            win.style.transform = `translate3d(${translateX}px, 0, 0) rotateY(${tiltY.toFixed(2)}deg)`;
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("resize", handleScroll, { passive: true });
        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };
    }, []);

    const handleSelectStep = (index: number) => {
        const section = sectionRef.current;
        if (!section) return;
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
        const targetY =
            sectionTop + ((index + 0.15) / SHOWCASE_STEPS.length) * scrollable;
        window.scrollTo({ top: targetY, behavior: "smooth" });
    };

    const current = SHOWCASE_STEPS[activeStep] ?? SHOWCASE_STEPS[0];

    return (
        <section className="showcase-section" id="plataforma" ref={sectionRef}>
            <div
                className="showcase-sticky"
                id="showcase-sticky"
                style={{ "--showcase-bg": current.bg } as CSSVars}
            >
                <div
                    className="container"
                    style={{
                        width: "100%",
                        display: "flex",
                        flexDirection: "column",
                        flex: 1,
                        minHeight: 0,
                    }}
                >
                    <div className="section-header">
                        <div className="showcase-caption">
                            <div className="section-kicker" id="showcase-step-counter">
                                {String(activeStep + 1).padStart(2, "0")} /{" "}
                                {String(SHOWCASE_STEPS.length).padStart(2, "0")}
                            </div>
                            <h2 id="showcase-title">{current.title}</h2>
                            <p id="showcase-description">{current.description}</p>
                        </div>

                        <div className="showcase-tabs" id="showcase-tabs">
                            {SHOWCASE_STEPS.map((step, idx) => (
                                <button
                                    key={step.id}
                                    type="button"
                                    onClick={() => handleSelectStep(idx)}
                                    className={idx === activeStep ? "is-active" : ""}
                                >
                                    {step.tabLabel}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="showcase-lane" id="showcase-lane" ref={laneRef}>
                        <div
                            className="showcase-window"
                            id="showcase-window"
                            ref={windowRef}
                        >
                            <div className="window-topbar">
                                <i />
                                <i />
                                <i />
                                <b id="showcase-window-title">{current.windowTitle}</b>
                            </div>

                            <div className="window-body" id="showcase-viewport" key={current.id}>
                                <div className="view-wrapper">
                                    <div className="view-content">
                                        {current.id === "table" && <TableView />}
                                        {current.id === "bars" && <BarsView />}
                                        {current.id === "radar" && <RadarView />}
                                        {current.id === "heatmap" && <HeatmapView />}
                                        {current.id === "alerts" && <AlertsView />}
                                    </div>
                                    <div className="view-tip">{current.tip}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

/* ---------------- Showcase Views ---------------- */

function TableView() {
    return (
        <table className="data-table">
            <thead>
            <tr>
                <th>Estudiante</th>
                <th>Promedio</th>
                <th>Asistencia</th>
                <th>Alerta</th>
            </tr>
            </thead>
            <tbody>
            {SHOWCASE_STUDENTS.map((s, idx) => (
                <tr key={s.name}>
                    <td style={{ "--index": idx } as CSSVars}>
                        <strong>{s.name}</strong>
                    </td>
                    <td style={{ "--index": idx } as CSSVars}>
                            <span
                                className="grade-badge"
                                style={{ background: s.gradeBg, color: s.gradeColor }}
                            >
                                {s.grade}
                            </span>
                    </td>
                    <td style={{ "--index": idx } as CSSVars}>
                        <div className="metric-bar">
                            <i style={{ width: `${s.attendance}%` }} />
                        </div>
                    </td>
                    <td style={{ "--index": idx } as CSSVars}>
                            <span
                                className="alert-dot"
                                style={{ background: s.alertColor }}
                            />
                    </td>
                </tr>
            ))}
            </tbody>
        </table>
    );
}

function BarsView() {
    return (
        <div className="bar-chart">
            {SHOWCASE_BARS.map((bar, idx) => (
                <div className="bar-chart-column" key={bar.label}>
                    <span>{bar.grade}</span>
                    <div
                        className="bar-chart-fill"
                        style={
                            {
                                "--bar-value": bar.value,
                                "--index": idx,
                            } as CSSVars
                        }
                    />
                    <em>{bar.label}</em>
                </div>
            ))}
        </div>
    );
}

function RadarView() {
    return (
        <svg className="radar-chart" viewBox="0 0 340 280" role="img" aria-label="Gráfico radar de áreas académicas">
            {/* Concentric polygons */}
            {[95, 70, 45].map((r) => (
                <polygon
                    key={r}
                    points={`170,${150 - r} ${170 + r * 0.87},${150 - r * 0.5} ${170 + r * 0.87},${150 + r * 0.5} 170,${150 + r} ${170 - r * 0.87},${150 + r * 0.5} ${170 - r * 0.87},${150 - r * 0.5}`}
                    fill="none"
                    stroke="#E6E3F2"
                    strokeWidth="1.2"
                />
            ))}

            {/* Institutional reference */}
            <polygon
                className="radar-series-reference"
                points="170,82 232,115 232,185 170,218 108,185 108,115"
                fill="rgba(23, 25, 147, 0.08)"
                stroke="#171993"
                strokeWidth="1.5"
                strokeDasharray="4 4"
            />

            {/* Course series */}
            <polygon
                className="radar-series-primary"
                points="170,66 244,108 220,178 170,228 118,182 104,112"
                fill="rgba(151, 87, 255, 0.25)"
                stroke="#9757FF"
                strokeWidth="2.5"
            />

            {/* Labels */}
            <g fill="#62627A" fontSize="11" fontWeight="600" textAnchor="middle">
                <text x="170" y="38">Matemáticas</text>
                <text x="278" y="102">Ciencias</text>
                <text x="278" y="206">Inglés</text>
                <text x="170" y="264">Lenguaje</text>
                <text x="62" y="206">Sociales</text>
                <text x="62" y="102">Tecnología</text>
            </g>
        </svg>
    );
}

function HeatmapView() {
    return (
        <div>
            <div className="heatmap-grid">
                {SHOWCASE_HEATMAP_ROWS.map((row, rIdx) => (
                    <div key={row.day} style={{ display: "contents" }}>
                        <b>{row.day}</b>
                        {row.cells.map((val, cIdx) => (
                            <i
                                key={`${row.day}-${cIdx}`}
                                style={
                                    {
                                        background: HEATMAP_COLORS[val],
                                        opacity: val === 3 ? 0.85 : 0.95,
                                        "--index": rIdx * 3 + cIdx,
                                    } as CSSVars
                                }
                            />
                        ))}
                    </div>
                ))}
            </div>
            <div className="heatmap-legend">
                <i style={{ background: "#00C950" }} />
                <span>Presente</span>
                <i style={{ background: "#ffd60a" }} />
                <span>Retardos</span>
                <i style={{ background: "#ff3b30" }} />
                <span>Fallas a revisar</span>
                <i style={{ background: "#155DFC" }} />
                <span>Justificada</span>
            </div>
        </div>
    );
}

function AlertsView() {
    const total = SHOWCASE_ALERTS.reduce((sum, item) => sum + item.count, 0);
    let offset = 0;

    return (
        <div className="alerts-panel">
            <div className="alerts-panel-header">Estado actual de alertas · Institución</div>
            <div className="alerts-summary">
                <div className="donut-chart">
                    <svg viewBox="0 0 120 120" aria-hidden="true">
                        {SHOWCASE_ALERTS.map((item) => {
                            const dash = `${item.pct} ${100 - item.pct}`;
                            const currentOffset = -offset;
                            offset += item.pct;
                            return (
                                <circle
                                    key={item.label}
                                    cx="60"
                                    cy="60"
                                    r="45"
                                    pathLength={100}
                                    stroke={item.color}
                                    strokeDasharray={dash}
                                    strokeDashoffset={currentOffset}
                                />
                            );
                        })}
                    </svg>
                    <b>{total}</b>
                </div>

                <ul>
                    {SHOWCASE_ALERTS.map((item) => (
                        <li key={item.label}>
                            <i style={{ background: item.color }} />
                            <span>{item.label}</span>
                            <b>{item.count}</b>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}