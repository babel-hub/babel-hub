import { useEffect, useRef, useState } from "react";
import { MODULES_LIST } from "../data/LandingContent.ts";
import { LandingImage } from "./LandingImages.tsx";

import moduleImage1 from "../assests/gestiondocente.webp";
import moduleImage2 from "../assests/configuracionderoles.webp";
import moduleImage3 from "../assests/comunicacion.webp";
import moduleImage4 from "../assests/acompana.webp";
import moduleImage5 from "../assests/inclusividad.webp";
import moduleImage6 from "../assests/tesoreria.webp";

const MODULE_MEDIA: Record<string, { src: string; objectPosition: string }> = {
    module_image_1: { src: moduleImage1, objectPosition: "38% 25%" },
    module_image_2: { src: moduleImage2, objectPosition: "50% 25%" },
    module_image_3: { src: moduleImage3, objectPosition: "65% 30%" },
    module_image_4: { src: moduleImage4, objectPosition: "50% 30%" },
    module_image_5: { src: moduleImage5, objectPosition: "40% 25%" },
    module_image_6: { src: moduleImage6, objectPosition: "55% 45%" },
};

const MOBILE_BREAKPOINT = 900;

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

        const updateCardFocus = () => {
            const vw = window.innerWidth;
            const centerX = vw / 2;
            for (const card of cards) {
                const cRect = card.getBoundingClientRect();
                const cardCenter = cRect.left + cRect.width / 2;
                const dist = Math.abs(centerX - cardCenter);
                const focus = Math.max(0, 1 - dist / (vw * 0.48));
                card.style.setProperty("--focus", focus.toFixed(3));
            }
        };

        const handleWindowScroll = () => {
            if (window.innerWidth <= MOBILE_BREAKPOINT) {
                track.style.transform = "";
                return;
            }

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

            updateCardFocus();
        };

        const handleTrackScroll = () => {
            if (window.innerWidth > MOBILE_BREAKPOINT) return;

            const maxScroll = Math.max(1, track.scrollWidth - track.clientWidth);
            const progress = Math.min(1, Math.max(0, track.scrollLeft / maxScroll));

            progressBar.style.transform = `scaleX(${progress})`;

            const nextDot = Math.min(
                MODULES_LIST.length - 1,
                Math.round(progress * (MODULES_LIST.length - 1))
            );
            setActiveDot((prev) => (prev === nextDot ? prev : nextDot));

            updateCardFocus();
        };

        const handleResize = () => {
            if (window.innerWidth <= MOBILE_BREAKPOINT) {
                track.style.transform = "";
                handleTrackScroll();
            } else {
                track.scrollLeft = 0;
                handleWindowScroll();
            }
        };

        window.addEventListener("scroll", handleWindowScroll, { passive: true });
        track.addEventListener("scroll", handleTrackScroll, { passive: true });
        window.addEventListener("resize", handleResize, { passive: true });
        handleResize();

        return () => {
            window.removeEventListener("scroll", handleWindowScroll);
            track.removeEventListener("scroll", handleTrackScroll);
            window.removeEventListener("resize", handleResize);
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
                    {MODULES_LIST.map((mod) => {
                        const media = MODULE_MEDIA[mod.id];
                        return (
                            <div className="module-track-card" key={mod.id}>
                                <div className="module-photo">
                                    <LandingImage
                                        src={media?.src}
                                        alt={mod.title}
                                        label={mod.placeholder}
                                        style={
                                            media
                                                ? { objectPosition: media.objectPosition }
                                                : undefined
                                        }
                                    />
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
                        );
                    })}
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