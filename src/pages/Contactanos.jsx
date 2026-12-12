import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { PlantillaPublica } from '../components/templates/PlantillaPublica';
import FormularioContacto from '../components/organisms/FormularioContacto';
import MapaTienda from '../components/organisms/MapaTienda';
import Mensaje from '../components/atoms/Mensaje';
import { NEGOCIO } from '../data/negocio';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

function Contactanos() {
    const [enviado, setEnviado] = useState(false);

    const manejarEnvio = () => {
        setEnviado(true);
        setTimeout(() => setEnviado(false), 4000);
    };

    const { hash } = useLocation();
    useEffect(() => {
        if (hash) {
            document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [hash]);

    return (
        <PlantillaPublica>
            <Container className="my-5">
                <h1 className="titulo-seccion fs-2 mb-4">Contáctanos</h1>

                <Row className="g-4">
                    <Col lg={6}>
                        <div className="panel-oscuro rounded p-4">
                            <Mensaje texto={enviado ? 'Tu consulta fue enviada correctamente. Te responderemos pronto.' : ''} tipo="exito" />
                            <FormularioContacto onEnviar={manejarEnvio} />
                        </div>
                    </Col>

                    <Col lg={6}>
                        <div className="panel-oscuro rounded p-4 mb-4">
                            <h2 className="fs-5">Dónde encontrarnos</h2>
                            <p className="mb-1"><strong>Dirección:</strong> {NEGOCIO.direccion}</p>
                            <p className="mb-1"><strong>Correo:</strong> {NEGOCIO.correo}</p>
                            {NEGOCIO.horario.map((linea) => (
                                <p key={linea} className="mb-0">{linea}</p>
                            ))}
                        </div>
                        <MapaTienda />
                        <p className="small mt-2 mb-0">
                            Haz clic en un marcador para ver la dirección y las indicaciones para llegar.
                        </p>
                    </Col>
                </Row>
            </Container>
        </PlantillaPublica>
    );
}

export default Contactanos;