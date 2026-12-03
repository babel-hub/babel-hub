import { useState, type FormEvent } from "react";
import { PROCESS_OPTIONS, type ProcessOption } from "../data/LandingContent.ts";
import { LandingImage } from "./LandingImages.tsx";

export const ContactSection = () => {
    const [selectedOption, setSelectedOption] = useState<ProcessOption | null>(null);
    const [name, setName] = useState("");
    const [institution, setInstitution] = useState("");
    const [email, setEmail] = useState("");
    const [processText, setProcessText] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSelectOption = (option: ProcessOption) => {
        setSelectedOption(option);
        setProcessText(option.label);
        setSubmitted(false);
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("[Landing Contact]", {
            name,
            institution,
            email,
            process: processText,
        });
        setSubmitted(true);
    };

    return (
        <section className="section-padded" id="contacto">
            <div className="container">
                <div className="contact-card" data-reveal>
                    <div>
                        <h2>Si hoy pudiera optimizar un solo proceso, ¿cuál elegiría?</h2>
                        <div className="process-options" id="process-options">
                            {PROCESS_OPTIONS.map((opt) => (
                                <button
                                    key={opt.id}
                                    type="button"
                                    aria-pressed={selectedOption?.id === opt.id}
                                    onClick={() => handleSelectOption(opt)}
                                >
                                    {opt.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <form id="contact-form" onSubmit={handleSubmit}>
                        <label>
                            Nombre
                            <input
                                name="name"
                                required
                                autoComplete="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </label>
                        <label>
                            Institución
                            <input
                                name="institution"
                                required
                                autoComplete="organization"
                                value={institution}
                                onChange={(e) => setInstitution(e.target.value)}
                            />
                        </label>
                        <label>
                            Correo
                            <input
                                type="email"
                                name="email"
                                required
                                autoComplete="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </label>
                        <label>
                            Proceso a optimizar
                            <textarea
                                id="process-input"
                                value={processText}
                                onChange={(e) => setProcessText(e.target.value)}
                            />
                        </label>

                        <button className="button" type="submit">
                            <span>Solicita asesor</span>
                        </button>

                        {submitted && (
                            <div className="form-success-message" role="status">
                                ¡Gracias, {name}! Recibimos tu solicitud para {institution}. Muy
                                pronto nos pondremos en contacto.
                            </div>
                        )}
                    </form>

                    <p className="process-answer" id="process-answer" aria-live="polite">
                        {selectedOption ? (
                            <>
                                <b>{selectedOption.answerLead}</b>
                                {selectedOption.answerBody}
                            </>
                        ) : (
                            "Elija uno y vea cómo lo aborda BABEL."
                        )}
                    </p>

                    <div className="contact-photo">
                        <LandingImage
                            alt="Directivos conversando sobre la gestión de su institución"
                            label="Imagen: Reunión directivos (meet)"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};