import { useEffect, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import TarjetaProducto from '../molecules/TarjetaProducto';
import { listarProductos } from '../../services/api';

function ProductosDestacados() {
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        listarProductos()
            .then((lista) => {
                const destacados = lista
                    .filter((p) => p.stock > 0)
                    .sort((a, b) => b.id - a.id)
                    .slice(0, 4);
                setProductos(destacados);
            })
            .catch((e) => setError(e.message))
            .finally(() => setCargando(false));
    }, []);

    return (
        <Container className="my-5">
            <h2 className="titulo-seccion fs-3 mb-4">Productos destacados</h2>
            {cargando && <p className="text-white">Cargando destacados...</p>}
            {error && <p className="text-danger">{error}</p>}
            <Row className="g-4 justify-content-center">
                {productos.map((p) => (
                    <Col md={6} lg={3} key={p.id} className="d-flex justify-content-center">
                        <TarjetaProducto
                            codigo={p.codigo}
                            nombre={p.nombre}
                            imagen={p.imagen}
                            valor={p.precio}
                            disponible={p.stock > 0}
                            stock={p.stock}
                            categoria={p.categoria}
                            esAdmin={false}
                        />
                    </Col>
                ))}
            </Row>
        </Container>
    );
}

export default ProductosDestacados;