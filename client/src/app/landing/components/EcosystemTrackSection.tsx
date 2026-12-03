import { useEffect, useRef, useState } from "react";
import { LandingImage } from "./LandingImages.tsx";

const ROLE_CARDS = [
    {
        id: "dir",
        title: "Directivos",
        description: "Visión de la institución en un solo entorno digital.",
        alt: "Directivo escolar",
        placeholder: "Imagen: Directivos (dir)",
    },
    {
        id: "coo",
        title: "Coordinadores",
        description: "Seguimiento académico y de procesos.",
        alt: "Coordinadora académica",
        placeholder: "Imagen: Coordinadores (coo)",
    },
    {
        id: "doc",
        title: "Docentes",
        description: "Registro rápido de calificaciones y seguimiento.",
        alt: "Docente",
        placeholder: "Imagen: Docentes (doc)",
    },
    {
        id: "est",
        title: "Estudiantes",
        description: "Su proceso académico dentro de la plataforma.",
        alt: "Estudiante",
        placeholder: "Imagen: Estudiantes (est)",
    },
    {
        id: "fam",
        title: "Familias",
        description: "Comunicación y acompañamiento con el colegio.",
        alt: "Familia",
        placeholder: "Imagen: Familias (fam)",
    },
];

const TOTAL_CARDS = 2 + ROLE_CARDS.length;

export const EcosystemTrackSection = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const progressRef = useRef<HTMLElement>(null);
    const [activeDot, setActiveDot] = useState(0);

    useEffect(() => {
        const section = sectionRef.current;
        const track = trackRef.current;
        const progressBar = progressRef.current;
        if (!section || !track || !progressBar) return;

        const cards = Array.from(track.querySelectorAll<HTMLElement>(".ecosystem-card"));

        const handleScroll = () => {
            const rect = section.getBoundingClientRect();
            const vh = window.innerHeight;
            const vw = window.innerWidth;
            const scrollable = Math.max(1, rect.height - vh);
            const progress = Math.min(1, Math.max(0, -rect.top / scrollable));

            const maxTranslate = Math.max(0, track.scrollWidth - vw);
            track.style.transform = `translate3d(${-progress * maxTranslate}px, 0, 0)`;
            progressBar.style.transform = `scaleX(${progress})`;

            const nextDot = Math.min(
                TOTAL_CARDS - 1,
                Math.round(progress * (TOTAL_CARDS - 1))
            );
            setActiveDot((prev) => (prev === nextDot ? prev : nextDot));

            // Compute focus amount per card based on proximity to viewport center
            const centerX = vw / 2;
            for (const card of cards) {
                const cRect = card.getBoundingClientRect();
                const cardCenter = cRect.left + cRect.width / 2;
                const dist = Math.abs(centerX - cardCenter);
                const focus = Math.max(0, 1 - dist / (vw * 0.42));
                card.style.setProperty("--focus-amount", focus.toFixed(3));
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
        <section className="ecosystem-section" id="ecosistema" ref={sectionRef}>
            <div className="ecosystem-sticky">
                <div className="section-header">
                    <div className="section-kicker">ECOSISTEMA DIGITAL</div>
                    <h2>Gestiona, conecta y comunica con cada integrante de la comunidad</h2>
                    <div className="ecosystem-progress-track">
                        <i id="ecosystem-progress-bar" ref={progressRef} />
                    </div>
                </div>

                <div className="ecosystem-track" id="ecosystem-track" ref={trackRef}>
                    <div className="ecosystem-card ecosystem-card-summary">
                        <div className="card-number">01</div>
                        <h3>Gestión académica</h3>
                        <ul>
                            <li>Calificaciones</li>
                            <li>Asistencia</li>
                            <li>Rendimiento estudiantil</li>
                            <li>Procesos de evaluación y seguimiento</li>
                        </ul>
                    </div>

                    <div className="ecosystem-card ecosystem-card-summary">
                        <div className="card-number">02</div>
                        <h3>Gestión administrativa</h3>
                        <ul>
                            <li>Acompañamiento</li>
                            <li>Cartera</li>
                            <li>Procesos administrativos</li>
                            <li>Cumplimiento institucional</li>
                        </ul>
                    </div>

                    {ROLE_CARDS.map((card) => (
                        <div className="ecosystem-card" key={card.id}>
                            <div className="card-photo">
                                <LandingImage alt={card.alt} label={card.placeholder} />
                            </div>
                            <h3>{card.title}</h3>
                            <p>{card.description}</p>
                        </div>
                    ))}
                </div>

                <div className="ecosystem-dots" id="ecosystem-dots" aria-hidden="true">
                    {Array.from({ length: TOTAL_CARDS }).map((_, idx) => (
                        <i key={idx} className={idx === activeDot ? "is-active" : ""} />
                    ))}
                </div>
            </div>
        </section>
    );
};