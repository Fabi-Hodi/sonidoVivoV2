import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Link } from 'react-router-dom';
import { PlantillaPublica } from '../components/templates/PlantillaPublica';
import { NEGOCIO } from '../data/negocio';

function Nosotros() {
    return (
        <PlantillaPublica>
            <Container className="my-5">
                <h1 className="titulo-seccion fs-2 mb-4">Nosotros</h1>

                <div className="panel-oscuro rounded p-4 mb-4">
                    <h2 className="fs-4">Quiénes somos</h2>
                    <p className="mb-0">
                        Sonido Vivo es una tienda de instrumentos musicales y equipos de sonido de Viña del Mar.
                        Acompañamos a músicos principiantes y profesionales con productos de calidad, asesoría
                        honesta y un servicio cercano, tanto en la tienda como en línea.
                    </p>
                </div>

                <Row className="g-4 mb-4">
                    <Col md={4}>
                        <div className="panel-oscuro rounded p-4 h-100">
                            <h2 className="fs-5">Instrumentos</h2>
                            <p className="mb-0">Guitarras, bajos, teclados, baterías y más, para todos los niveles.</p>
                        </div>
                    </Col>
                    <Col md={4}>
                        <div className="panel-oscuro rounded p-4 h-100">
                            <h2 className="fs-5">Equipos de sonido</h2>
                            <p className="mb-0">Parlantes, mezcladores y micrófonos para ensayar, grabar o presentarte.</p>
                        </div>
                    </Col>
                    <Col md={4}>
                        <div className="panel-oscuro rounded p-4 h-100">
                            <h2 className="fs-5">Accesorios</h2>
                            <p className="mb-0">Cuerdas, cables, estuches y todo lo que necesitas para cuidar tu instrumento.</p>
                        </div>
                    </Col>
                </Row>

                <div className="panel-oscuro rounded p-4 mb-4">
                    <h2 className="fs-4">Nuestra misión</h2>
                    <p className="mb-0">
                        Hacer que la música sea accesible: ofrecemos stock actualizado, despacho a domicilio o
                        retiro en tienda, y un equipo que conoce lo que vende.
                    </p>
                </div>

                <div className="panel-oscuro rounded p-4">
                    <h2 className="fs-4">Visítanos</h2>
                    <p className="mb-1">{NEGOCIO.direccion}</p>
                    {NEGOCIO.horario.map((linea) => (
                        <p key={linea} className="mb-1">{linea}</p>
                    ))}
                    <div className="d-flex flex-wrap gap-2 mt-3">
                        <Link to="/catalogo" className="btn btn-warning">Ver el catálogo</Link>
                        <Link to="/contactanos" className="btn btn-outline-light">Contáctanos y cómo llegar</Link>
                    </div>
                </div>
            </Container>
        </PlantillaPublica>
    );
}

export default Nosotros;