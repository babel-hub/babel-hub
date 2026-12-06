import { useEffect, useRef, useState } from "react";
import { MODULES_LIST } from "../data/LandingContent.ts";
import { LandingImage } from "./LandingImages.tsx";

export const ModulesSection = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const progressRef = useRef<HTMLElement>(null);
    const [activeDot, setActiveDot] = useState(0);

    useEffect(() => {
        const section = sectionRef.current;
        const track = trackRef.current;
        const progressBar = progressRef.current;
        if (!section || !track || !progressBar) return;

        const cards = Array.from(track.querySelectorAll<HTMLElement>(".module-track-card"));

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
                MODULES_LIST.length - 1,
                Math.round(progress * (MODULES_LIST.length - 1))
            );
            setActiveDot((prev) => (prev === nextDot ? prev : nextDot));

            const centerX = vw / 2;
            for (const card of cards) {
                const cRect = card.getBoundingClientRect();
                const cardCenter = cRect.left + cRect.width / 2;
                const dist = Math.abs(centerX - cardCenter);
                const focus = Math.max(0, 1 - dist / (vw * 0.42));
                card.style.setProperty("--focus", focus.toFixed(3));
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
        <section className="modules-section" id="modulos" ref={sectionRef}>
            <div className="modules-sticky">
                <div className="modules-header">
                    <div className="section-kicker">MÓDULOS</div>
                    <h2>Módulos para operar la institución</h2>
                    <p className="modules-sub">
                        La capacitación y el acompañamiento para los usuarios en el manejo de BABEL
                        hacen parte de la propuesta.
                    </p>
                    <div className="modules-progress">
                        <i ref={progressRef} />
                    </div>
                </div>

                <div className="modules-track" ref={trackRef}>
                    {MODULES_LIST.map((mod) => (
                        <div className="module-track-card" key={mod.id}>
                            <div className="module-photo">
                                <LandingImage alt={mod.title} label={mod.placeholder} />
                            </div>
                            <div className="module-head">
                                <div className="module-icon" aria-hidden="true">
                                    <svg viewBox="0 0 24 24">
                                        <path d={mod.iconPath} />
                                    </svg>
                                </div>
                                <h3>{mod.title}</h3>
                            </div>
                            <p>{mod.description}</p>
                        </div>
                    ))}
                </div>

                <div className="modules-dots" aria-hidden="true">
                    {MODULES_LIST.map((mod, idx) => (
                        <i key={mod.id} className={idx === activeDot ? "is-active" : ""} />
                    ))}
                </div>
            </div>
        </section>
    );
};