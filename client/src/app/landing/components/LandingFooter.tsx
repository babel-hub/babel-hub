import logo from "../../../assets/images/logo.png";

export const LandingFooter = () => {
    return (
        <footer>
            <div className="container">
                <a className="navbar-brand" href="#inicio">
                    <img src={logo} alt="Logo BABEL" fetchPriority="high" />
                    <span>
                        BABEL<small>Recursos Académicos</small>
                    </span>
                </a>
                <span>Las pantallas muestran datos de ejemplo.</span>
            </div>
        </footer>
    );
};