import logo from "../../../assets/images/logo.png";

export const LandingFooter = () => {
    return (
        <footer className="site-footer" id="contacto-info">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-col">
                        <a className="navbar-brand" href="#inicio">
                            <img src={logo} alt="Logo BABEL" />
                            <span>
                                BABEL<small>Recursos Académicos</small>
                            </span>
                        </a>
                        <p className="footer-slogan">
                            Nos adaptamos, para evolucionar juntos.
                        </p>
                    </div>

                    <div className="footer-col">
                        <h4>Ubicación</h4>
                        <p className="footer-location">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
                                <circle cx="12" cy="9.5" r="2.5" />
                            </svg>
                            Bogotá, Colombia
                        </p>
                        <p>
                            Dirección: <span className="placeholder-dashed">por definir</span>
                        </p>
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
                    </div>
                </div>

                <div className="footer-bottom">
                    <span>© 2026 BABEL Recursos Académicos. Todos los derechos reservados.</span>
                    <span>Las pantallas muestran datos de ejemplo.</span>
                </div>
            </div>
        </footer>
    );
};