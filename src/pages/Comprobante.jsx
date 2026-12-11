import { useEffect, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Table from 'react-bootstrap/Table';
import { Link, useParams } from 'react-router-dom';
import { PlantillaPublica } from '../components/templates/PlantillaPublica';
import Mensaje from '../components/atoms/Mensaje';
import EstadoPedido from '../components/molecules/EstadoPedido';
import { obtenerPedido } from '../services/api';

function formatearFecha(fecha) {
    return new Date(fecha).toLocaleString('es-CL', { dateStyle: 'long', timeStyle: 'short' });
}

function formatearPesos(valor) {
    return `$${Number(valor).toLocaleString('es-CL')}`;
}

function Comprobante() {
    const { id } = useParams();
    const [pedido, setPedido] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [mensaje, setMensaje] = useState('');

    useEffect(() => {
        obtenerPedido(id)
            .then((datos) => setPedido(datos))
            .catch((error) => setMensaje(error.message))
            .finally(() => setCargando(false));
    }, [id]);

    return (
        <PlantillaPublica>
            <Container className="my-5" style={{ maxWidth: '48rem' }}>
                <Mensaje texto={mensaje} tipo="error" />
                {cargando && <p>Cargando comprobante...</p>}

                {pedido && (
                    <div className="comprobante panel-oscuro rounded p-4">
                        <h1 className="titulo-seccion fs-2">Comprobante de compra</h1>
                        <p className="fs-5">Pedido N° {pedido.id}</p>

                        <p className="mb-1"><strong>Fecha:</strong> {formatearFecha(pedido.fecha)}</p>
                        <p className="mb-1"><strong>Cliente:</strong> {pedido.usuarioNombre}</p>
                        <p className="mb-1">
                            <strong>Estado:</strong> <EstadoPedido estado={pedido.estado} /> {pedido.etapa}
                        </p>
                        <p className="mb-1">
                            <strong>Entrega:</strong>{' '}
                            {pedido.tipoEntrega === 'DOMICILIO'
                                ? `Despacho a ${pedido.direccionDespacho}`
                                : 'Retiro en tienda'}
                        </p>
                        {pedido.codigoSeguimiento && (
                            <p className="mb-1"><strong>Código de seguimiento:</strong> {pedido.codigoSeguimiento}</p>
                        )}

                        <Table bordered responsive className="my-3">
                            <thead>
                                <tr>
                                    <th>Producto</th>
                                    <th>Cantidad</th>
                                    <th>Precio</th>
                                    <th>Subtotal</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pedido.detalles.map((d) => (
                                    <tr key={d.productoId}>
                                        <td>{d.nombre}</td>
                                        <td>{d.cantidad}</td>
                                        <td>{formatearPesos(d.precioUnitario)}</td>
                                        <td>{formatearPesos(d.subtotal)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>

                        <p className="fs-4 text-end"><strong>Total:</strong> {formatearPesos(pedido.total)}</p>
                        {pedido.pago && (
                            <p className="text-muted">
                                Pago con tarjeta {pedido.pago.tarjeta} · {pedido.pago.estado}
                            </p>
                        )}

                        <div className="d-flex flex-wrap gap-2 no-imprimir">
                            <button type="button" className="btn btn-primary" onClick={() => window.print()}>
                                Imprimir o guardar como PDF
                            </button>
                            <Link to="/pedidos" className="btn btn-outline-light">Volver a mis pedidos</Link>
                        </div>
                    </div>
                )}
            </Container>
        </PlantillaPublica>
    );
}

export default Comprobante;