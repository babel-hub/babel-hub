import { useState } from "react";
import { FAQ_ITEMS } from "../data/LandingContent.ts";

export const FaqSection = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggle = (index: number) => {
        setOpenIndex((prev) => (prev === index ? null : index));
    };

    return (
        <section className="section-padded faq-section" id="preguntas">
            <div className="container faq-grid">
                <div className="faq-intro" data-reveal>
                    <small>¿TIENES DUDAS?</small>
                    <h2>
                        Respuestas para <em>conocer BABEL.</em>
                    </h2>
                    <p>¿Hay algo más que quieras saber? Cuéntanos sobre tu institución.</p>
                    <a className="text-link" href="#contacto">
                        Contáctanos →
                    </a>
                </div>

                <div className="faq-accordion" id="faq-accordion">
                    {FAQ_ITEMS.map((item, idx) => {
                        const isOpen = openIndex === idx;
                        return (
                            <div
                                key={item.question}
                                className={`accordion-item ${isOpen ? "is-open" : ""}`}
                            >
                                <button
                                    type="button"
                                    aria-expanded={isOpen}
                                    aria-controls={`faq-panel-${idx}`}
                                    onClick={() => toggle(idx)}
                                >
                                    <span>{item.question}</span>
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M6 9l6 6 6-6" />
                                    </svg>
                                </button>
                                <div className="accordion-panel" id={`faq-panel-${idx}`}>
                                    <div>
                                        <p>{item.answer}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};