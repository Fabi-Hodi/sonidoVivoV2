import { Link } from 'react-router-dom';
import { NEGOCIO } from '../../data/negocio';

function Footer() {
    return (
        <footer className="footer footer-completo">
            <div>
                <strong>{NEGOCIO.nombre}</strong>
                <div>{NEGOCIO.direccion}</div>
                <div>{NEGOCIO.correo}</div>
            </div>

            <div>
                <strong>Horario de atención</strong>
                {NEGOCIO.horario.map((linea) => (
                    <div key={linea}>{linea}</div>
                ))}
            </div>

            <nav aria-label="Enlaces del pie de página" className="d-flex flex-column">
                <strong>Enlaces</strong>
                <Link to="/nosotros" className="footer-link">Nosotros</Link>
                <Link to="/blog" className="footer-link">Blog</Link>
                <Link to="/contactanos" className="footer-link">Contáctanos</Link>
                <Link to="/contactanos#mapa" className="footer-link">Cómo llegar</Link>
                <a href="#root" className="footer-link">Volver arriba</a>
            </nav>

            <span className="footer-copy">© 2026 Sonido Vivo</span>
        </footer>
    );
}

export default Footer;