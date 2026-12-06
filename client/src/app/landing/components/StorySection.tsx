import { LandingImage } from "./LandingImages.tsx";
import type { CSSVars } from "../data/LandingContent.ts";

import docentesYEstudiantes from "../assests/docentesyestudiantes.webp"
import directivosYDocentes from "../assests/directivosydocentes.webp"
import familiasYDocentes from "../assests/familiasydocentes.webp"
import babelSeAdapta from "../assests/babelseadapta.webp"

export const StorySection = () => {
    return (
        <section className="section-padded story-section" id="acompanamiento">
            <div className="container">
                <h2 className="story-heading" data-reveal>
                    Una institución conectada llega más lejos
                </h2>

                <div className="story-photos">
                    <figure className="story-photo-item" data-reveal>
                        <div className="photo-frame">
                            <LandingImage
                                src={docentesYEstudiantes}
                                alt="Docente con su portátil y estudiantes en el aula"
                                label="Imagen: Aula (e_aula)"
                                style={{ objectPosition: "35% 40%" }}
                            />
                        </div>
                        <figcaption>Docentes y estudiantes</figcaption>
                    </figure>

                    <figure
                        className="story-photo-item"
                        data-reveal
                        style={{ "--delay": ".15s" } as CSSVars}
                    >
                        <div className="photo-frame">
                            <LandingImage
                                src={directivosYDocentes}
                                alt="Equipo del colegio reunido en torno a un portátil"
                                label="Imagen: Directivos (e_dir)"
                                style={{ objectPosition: "50% 35%" }}
                            />
                        </div>
                        <figcaption>Directivos y docentes</figcaption>
                    </figure>

                    <figure
                        className="story-photo-item"
                        data-reveal
                        style={{ "--delay": ".3s" } as CSSVars}
                    >
                        <div className="photo-frame">
                            <LandingImage
                                src={familiasYDocentes}
                                alt="Docente mostrando un portátil a una madre y su hija"
                                label="Imagen: Familias (e_fam)"
                                style={{ objectPosition: "50% 20%" }}
                            />
                        </div>
                        <figcaption>Familias y docentes</figcaption>
                    </figure>
                </div>

                <p className="story-lede" data-reveal>
                    BABEL conecta a estudiantes, docentes, directivos y padres en un entorno
                    digital compartido, facilitando la comunicación, el acceso a la información
                    y el seguimiento de los procesos educativos.
                </p>

                <div className="evolution-grid">
                    <div className="evolution-photo" data-reveal>
                        <LandingImage
                            src={babelSeAdapta}
                            alt="Docente trabajando en su portátil en una oficina del colegio"
                            label="Imagen: Oficina (office)"
                        />
                    </div>

                    <div className="evolution-text" data-reveal>
                        <small>EVOLUCIONAR JUNTOS</small>
                        <h2>
                            BABEL <span>se adapta.</span>
                        </h2>
                        <p>
                            Entendemos que cada colegio tiene su propia organización, sus procesos
                            y sus necesidades. Por eso, BABEL busca adaptarse a la dinámica
                            institucional y acompañar su evolución.
                        </p>
                        <div className="evolution-pillars">
                            <div>
                                <b>01</b>Adaptación institucional
                            </div>
                            <div>
                                <b>02</b>Acompañamiento
                            </div>
                            <div>
                                <b>03</b>Evolución continua
                            </div>
                        </div>
                        <a className="text-link" href="#contacto">
                            Hablemos de tu institución →
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};