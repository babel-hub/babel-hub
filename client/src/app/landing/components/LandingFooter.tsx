import logo from "../../../assets/images/logo.png";

export const LandingFooter = () => {
    return (
        <footer className="site-footer" id="contacto-info">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-col">
                        <a className="navbar-brand" href="#inicio">
                            <img src={logo} alt="Logo BABEL" loading="lazy" decoding="async" />
                            <span>
                                BABEL<small>Recursos Académicos</small>
                            </span>
                        </a>
                    </div>

                    <div className="footer-col">
                        <h4>Contacto</h4>
                        <p>
                            Teléfono / WhatsApp:{" "}
                            <span className="placeholder-dashed">por definir</span>
                        </p>
                        <p>
                            Correo: <span className="placeholder-dashed">por definir</span>
                        </p>
                        <p>
                            Horario de atención:{" "}
                            <span className="placeholder-dashed">por definir</span>
                        </p>
                    </div>

                    <div className="footer-col">
                        <h4>Navegación</h4>
                        <a href="#soluciones">Soluciones</a>
                        <a href="#plataforma">Plataforma</a>
                        <a href="#modulos">Módulos</a>
                        <a href="#acompanamiento">Acompañamiento</a>
                        <a href="#preguntas">Preguntas</a>
                        <a href="#contacto">Solicita asesor</a>
                    </div>
                </div>

                <div className="footer-meta">
                    <div className="footer-socials" aria-label="Redes sociales">
                        <a
                            href="#contacto"
                            aria-label="LinkedIn"
                            className="social-link"
                        >
                            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M7.5 1.5C4.18629 1.5 1.5 4.18629 1.5 7.5V16.5C1.5 19.8137 4.18629 22.5 7.5 22.5H16.5C19.8137 22.5 22.5 19.8137 22.5 16.5V7.5C22.5 4.18629 19.8137 1.5 16.5 1.5H7.5ZM7.04294 8.60884C7.75777 8.60884 8.33693 8.02498 8.33693 7.30442C8.33693 6.58438 7.75777 6 7.04294 6C6.32812 6 5.74896 6.58438 5.74896 7.30442C5.74896 8.02498 6.32812 8.60884 7.04294 8.60884ZM5.73853 18.0006V9.65237H8.34736V18.0006H5.73853ZM9.91995 9.65237H12.5121V10.7768C13.6057 8.75285 18.2609 8.60309 18.2609 12.7146V18.0006H15.6584V13.6183C15.6584 10.9824 12.5126 11.1817 12.5126 13.6183V18.0006H9.91995V9.65237Z"
                                />
                            </svg>
                        </a>

                        <a
                            href="#contacto"
                            aria-label="X (Twitter)"
                            className="social-link"
                        >
                            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path d="M16.2117 16.7815H15.0886L7.75913 7.15474H8.96408L16.2117 16.7815Z" />
                                <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M7.5 1.5C4.18629 1.5 1.5 4.18629 1.5 7.5V16.5C1.5 19.8137 4.18629 22.5 7.5 22.5H16.5C19.8137 22.5 22.5 19.8137 22.5 16.5V7.5C22.5 4.18629 19.8137 1.5 16.5 1.5H7.5ZM17.8262 6H15.7999L12.4606 9.83444L9.57387 6H5.39299L10.3884 12.5632L5.65384 17.9999H7.68116L11.3358 13.8053L14.5294 17.9999H18.607L13.3996 11.0833L17.8262 6Z"
                                />
                            </svg>
                        </a>

                        <a
                            href="#contacto"
                            aria-label="WhatsApp"
                            className="social-link"
                        >
                            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M7.5 1.5C4.18629 1.5 1.5 4.18629 1.5 7.5V16.5C1.5 19.8137 4.18629 22.5 7.5 22.5H16.5C19.8137 22.5 22.5 19.8137 22.5 16.5V7.5C22.5 4.18629 19.8137 1.5 16.5 1.5H7.5ZM12.04 5.5C8.44 5.5 5.52 8.41 5.52 12C5.52 13.15 5.82 14.27 6.39 15.25L5.48 18.52L8.83 17.64C9.78 18.16 10.89 18.45 12.04 18.45C15.64 18.45 18.56 15.54 18.56 11.95C18.56 8.39 15.64 5.5 12.04 5.5ZM15.86 14.66C15.7 15.11 14.94 15.52 14.57 15.57C14.23 15.62 13.81 15.64 13.34 15.49C13.05 15.4 12.69 15.28 12.22 15.08C10.26 14.23 8.98 12.24 8.88 12.11C8.78 11.98 8.08 11.05 8.08 10.09C8.08 9.13 8.58 8.66 8.76 8.46C8.94 8.27 9.15 8.22 9.28 8.22C9.41 8.22 9.54 8.22 9.65 8.23C9.77 8.23 9.93 8.18 10.09 8.56C10.25 8.95 10.64 9.91 10.69 10.01C10.74 10.11 10.77 10.22 10.71 10.35C10.64 10.48 10.61 10.56 10.51 10.67C10.41 10.79 10.3 10.93 10.22 11.02C10.12 11.12 10.02 11.23 10.14 11.43C10.26 11.63 10.67 12.3 11.28 12.84C12.06 13.54 12.72 13.76 12.92 13.86C13.12 13.96 13.23 13.94 13.35 13.81C13.47 13.68 13.85 13.23 13.98 13.03C14.11 12.83 14.24 12.87 14.42 12.93C14.6 13 15.56 13.47 15.76 13.57C15.96 13.67 16.09 13.72 16.14 13.8C16.19 13.89 16.19 14.28 15.86 14.66Z"
                                />
                            </svg>
                        </a>

                        <a
                            href="#contacto"
                            aria-label="YouTube"
                            className="social-link"
                        >
                            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path d="M14.331 12.0046L10.5491 9.77658V14.2234L14.331 12.0046Z" />
                                <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M7.5 1.5C4.18629 1.5 1.5 4.18629 1.5 7.5V16.5C1.5 19.8137 4.18629 22.5 7.5 22.5H16.5C19.8137 22.5 22.5 19.8137 22.5 16.5V7.5C22.5 4.18629 19.8137 1.5 16.5 1.5H7.5ZM6.30908 7.10842C7.44993 6.80585 11.9954 6.80585 11.9954 6.80585C11.9954 6.80585 16.5499 6.80586 17.6907 7.12677C18.3105 7.29181 18.8045 7.79602 18.9662 8.42867C19.2806 9.59311 19.2716 12.0137 19.2716 12.0137C19.2716 12.0137 19.2716 14.4252 18.9662 15.5805C18.8045 16.2223 18.3105 16.7173 17.6907 16.8915C16.5499 17.1941 11.9954 17.1941 11.9954 17.1941C11.9954 17.1941 7.45891 17.1941 6.30908 16.8824C5.68924 16.7081 5.19524 16.2039 5.02456 15.5713C4.72812 14.4252 4.72811 12.0046 4.72811 12.0046C4.72811 12.0046 4.72812 9.59311 5.02456 8.42867C5.19524 7.79602 5.69823 7.28263 6.30908 7.10842Z"
                                />
                            </svg>
                        </a>
                    </div>

                    <div className="footer-legal" aria-label="Enlaces legales">
                        <a href="#contacto">Política de privacidad</a>
                        <a href="#contacto">Términos de servicio</a>
                        <a href="#contacto">Tratamiento de datos</a>
                    </div>
                </div>

                <div className="footer-bottom">
                    <span>© 2026 BABEL Recursos Académicos. Todos los derechos reservados.</span>
                </div>
            </div>
        </footer>
    );
};