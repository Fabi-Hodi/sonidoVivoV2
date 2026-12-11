import { useEffect, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Tabs from 'react-bootstrap/Tabs';
import Tab from 'react-bootstrap/Tab';
import Table from 'react-bootstrap/Table';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { PlantillaPublica } from '../components/templates/PlantillaPublica';
import Mensaje from '../components/atoms/Mensaje';
import {
    obtenerReporteVentas,
    obtenerStockCritico,
    actualizarStock,
    listarCategorias,
    crearCategoria,
    actualizarCategoria,
    eliminarCategoria,
} from '../services/api';
import { obtenerUsuario } from '../services/sesion';

function textoError(error) {
    if (error.campos && typeof error.campos === 'object') {
        const detalle = Object.values(error.campos).join('. ');
        return detalle ? `${error.message}: ${detalle}` : error.message;
    }
    return error.message;
}

function fechaLocal(fecha) {
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const dia = String(fecha.getDate()).padStart(2, '0');
    return `${fecha.getFullYear()}-${mes}-${dia}`;
}

function formatearPesos(valor) {
    return `$${Number(valor).toLocaleString('es-CL')}`;
}

function ReporteVentas() {
    const ahora = new Date();
    const [desde, setDesde] = useState(fechaLocal(new Date(ahora.getFullYear(), ahora.getMonth(), 1)));
    const [hasta, setHasta] = useState(fechaLocal(ahora));
    const [reporte, setReporte] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [mensaje, setMensaje] = useState({ texto: '', tipo: 'exito' });

    useEffect(() => {
        obtenerReporteVentas(desde, hasta)
            .then((datos) => setReporte(datos))
            .catch((error) => setMensaje({ texto: textoError(error), tipo: 'error' }))
            .finally(() => setCargando(false));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const consultar = (e) => {
        e.preventDefault();
        if (desde > hasta) {
            setMensaje({ texto: 'La fecha "desde" no puede ser posterior a "hasta".', tipo: 'error' });
            return;
        }
        setCargando(true);
        setMensaje({ texto: '', tipo: 'exito' });
        obtenerReporteVentas(desde, hasta)
            .then((datos) => setReporte(datos))
            .catch((error) => setMensaje({ texto: textoError(error), tipo: 'error' }))
            .finally(() => setCargando(false));
    };

    return (
        <div className="panel-oscuro rounded p-3">
            <Form onSubmit={consultar} className="d-flex flex-wrap gap-3 align-items-end mb-3">
                <Form.Group controlId="ventas-desde">
                    <Form.Label>Desde</Form.Label>
                    <Form.Control type="date" value={desde} onChange={(e) => setDesde(e.target.value)} required />
                </Form.Group>
                <Form.Group controlId="ventas-hasta">
                    <Form.Label>Hasta</Form.Label>
                    <Form.Control type="date" value={hasta} onChange={(e) => setHasta(e.target.value)} required />
                </Form.Group>
                <Button type="submit" variant="primary" disabled={cargando}>
                    {cargando ? 'Consultando...' : 'Consultar'}
                </Button>
            </Form>

            <Mensaje texto={mensaje.texto} tipo={mensaje.tipo} />

            {reporte && (
                <>
                    <div className="d-flex flex-wrap gap-3 mb-4">
                        <div className="panel-dato rounded p-3 flex-fill text-center">
                            <div className="text-muted">Pedidos del período</div>
                            <div className="fs-3 fw-bold">{reporte.totalPedidos}</div>
                        </div>
                        <div className="panel-dato rounded p-3 flex-fill text-center">
                            <div className="text-muted">Monto vendido (sin cancelados)</div>
                            <div className="fs-3 fw-bold">{formatearPesos(reporte.montoVendido)}</div>
                        </div>
                    </div>

                    <h2 className="fs-5">Pedidos por estado</h2>
                    <Table bordered size="sm" responsive className="mb-4">
                        <thead>
                            <tr>
                                <th>Estado</th>
                                <th>Pedidos</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Object.entries(reporte.pedidosPorEstado).map(([estado, cantidad]) => (
                                <tr key={estado}>
                                    <td>{estado}</td>
                                    <td>{cantidad}</td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>

                    <h2 className="fs-5">Ventas por día</h2>
                    {reporte.ventasPorDia.length === 0 ? (
                        <p className="text-muted mb-0">No hay ventas en este período.</p>
                    ) : (
                        <Table striped bordered size="sm" responsive className="mb-0">
                            <thead>
                                <tr>
                                    <th>Fecha</th>
                                    <th>Pedidos</th>
                                    <th>Monto</th>
                                </tr>
                            </thead>
                            <tbody>
                                {reporte.ventasPorDia.map((dia) => (
                                    <tr key={dia.fecha}>
                                        <td>{dia.fecha}</td>
                                        <td>{dia.pedidos}</td>
                                        <td>{formatearPesos(dia.monto)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    )}
                </>
            )}
        </div>
    );
}

function StockCritico() {
    const [umbral, setUmbral] = useState(5);
    const [productos, setProductos] = useState([]);
    const [nuevoStock, setNuevoStock] = useState({});
    const [cargando, setCargando] = useState(true);
    const [mensaje, setMensaje] = useState({ texto: '', tipo: 'exito' });

    const cargar = (valor) => {
        setCargando(true);
        obtenerStockCritico(valor)
            .then((lista) => setProductos(lista))
            .catch((error) => setMensaje({ texto: textoError(error), tipo: 'error' }))
            .finally(() => setCargando(false));
    };

    useEffect(() => {
        obtenerStockCritico(5)
            .then((lista) => setProductos(lista))
            .catch((error) => setMensaje({ texto: textoError(error), tipo: 'error' }))
            .finally(() => setCargando(false));
    }, []);

    const buscar = (e) => {
        e.preventDefault();
        if (!Number.isInteger(Number(umbral)) || Number(umbral) < 0) {
            setMensaje({ texto: 'El umbral debe ser un número entero mayor o igual a 0.', tipo: 'error' });
            return;
        }
        setMensaje({ texto: '', tipo: 'exito' });
        cargar(Number(umbral));
    };

    const guardarStock = async (producto) => {
        const valor = Number(nuevoStock[producto.id]);
        if (nuevoStock[producto.id] === undefined || nuevoStock[producto.id] === '' || !Number.isInteger(valor) || valor < 0) {
            setMensaje({ texto: 'El stock debe ser un número entero mayor o igual a 0.', tipo: 'error' });
            return;
        }
        try {
            await actualizarStock(producto.id, valor);
            setMensaje({ texto: `Stock de "${producto.nombre}" actualizado a ${valor}.`, tipo: 'exito' });
            setNuevoStock({});
            cargar(Number(umbral));
        } catch (error) {
            setMensaje({ texto: textoError(error), tipo: 'error' });
        }
    };

    return (
        <div className="panel-oscuro rounded p-3">
            <Form onSubmit={buscar} className="d-flex flex-wrap gap-3 align-items-end mb-3">
                <Form.Group controlId="umbral-stock">
                    <Form.Label>Mostrar productos con stock menor o igual a</Form.Label>
                    <Form.Control
                        type="number"
                        min="0"
                        value={umbral}
                        onChange={(e) => setUmbral(e.target.value)}
                        style={{ width: '120px' }}
                    />
                </Form.Group>
                <Button type="submit" variant="primary" disabled={cargando}>Buscar</Button>
            </Form>

            <Mensaje texto={mensaje.texto} tipo={mensaje.tipo} />

            {cargando && <p>Cargando productos...</p>}
            {!cargando && productos.length === 0 && (
                <p className="text-muted mb-0">No hay productos con stock crítico para ese umbral.</p>
            )}

            {productos.length > 0 && (
                <Table striped bordered hover responsive className="mb-0">
                    <thead>
                        <tr>
                            <th>Código</th>
                            <th>Producto</th>
                            <th>Categoría</th>
                            <th>Stock actual</th>
                            <th>Reponer a</th>
                        </tr>
                    </thead>
                    <tbody>
                        {productos.map((p) => (
                            <tr key={p.id}>
                                <td>{p.codigo}</td>
                                <td>{p.nombre}</td>
                                <td>{p.categoria}</td>
                                <td>
                                    <span className={p.stock === 0 ? 'badge bg-danger' : 'badge bg-warning text-dark'}>
                                        {p.stock}
                                    </span>
                                </td>
                                <td>
                                    <div className="d-flex gap-2">
                                        <Form.Control
                                            type="number"
                                            min="0"
                                            size="sm"
                                            aria-label={`Nuevo stock de ${p.nombre}`}
                                            style={{ width: '100px' }}
                                            value={nuevoStock[p.id] ?? ''}
                                            onChange={(e) => setNuevoStock({ ...nuevoStock, [p.id]: e.target.value })}
                                        />
                                        <Button size="sm" variant="success" onClick={() => guardarStock(p)}>
                                            Guardar
                                        </Button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}
        </div>
    );
}

function Categorias() {
    const [categorias, setCategorias] = useState([]);
    const [nombre, setNombre] = useState('');
    const [editando, setEditando] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [mensaje, setMensaje] = useState({ texto: '', tipo: 'exito' });

    const recargar = () => {
        return listarCategorias()
            .then((lista) => setCategorias(lista))
            .catch((error) => setMensaje({ texto: textoError(error), tipo: 'error' }));
    };

    useEffect(() => {
        listarCategorias()
            .then((lista) => setCategorias(lista))
            .catch((error) => setMensaje({ texto: textoError(error), tipo: 'error' }))
            .finally(() => setCargando(false));
    }, []);

    const crear = async (e) => {
        e.preventDefault();
        if (!nombre.trim()) {
            setMensaje({ texto: 'Escribe el nombre de la categoría.', tipo: 'error' });
            return;
        }
        try {
            await crearCategoria({ nombre: nombre.trim() });
            setNombre('');
            setMensaje({ texto: 'Categoría creada.', tipo: 'exito' });
            await recargar();
        } catch (error) {
            setMensaje({ texto: textoError(error), tipo: 'error' });
        }
    };

    const guardarEdicion = async () => {
        if (!editando.nombre.trim()) {
            setMensaje({ texto: 'El nombre no puede estar vacío.', tipo: 'error' });
            return;
        }
        try {
            await actualizarCategoria(editando.id, { nombre: editando.nombre.trim() });
            setEditando(null);
            setMensaje({ texto: 'Categoría actualizada.', tipo: 'exito' });
            await recargar();
        } catch (error) {
            setMensaje({ texto: textoError(error), tipo: 'error' });
        }
    };

    const borrar = async (categoria) => {
        if (!window.confirm(`¿Eliminar la categoría "${categoria.nombre}"?`)) return;
        try {
            await eliminarCategoria(categoria.id);
            setMensaje({ texto: 'Categoría eliminada.', tipo: 'exito' });
            await recargar();
        } catch (error) {
            setMensaje({ texto: textoError(error), tipo: 'error' });
        }
    };

    return (
        <div className="panel-oscuro rounded p-3">
            <Form onSubmit={crear} className="d-flex flex-wrap gap-3 align-items-end mb-3">
                <Form.Group controlId="categoria-nueva">
                    <Form.Label>Nueva categoría</Form.Label>
                    <Form.Control
                        type="text"
                        maxLength={60}
                        placeholder="Ej: Teclados"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                    />
                </Form.Group>
                <Button type="submit" variant="primary">Agregar</Button>
            </Form>

            <Mensaje texto={mensaje.texto} tipo={mensaje.tipo} />

            {cargando && <p>Cargando categorías...</p>}

            {categorias.length > 0 && (
                <Table striped bordered responsive className="mb-0">
                    <thead>
                        <tr>
                            <th>N°</th>
                            <th>Nombre</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categorias.map((c) => (
                            <tr key={c.id}>
                                <td>{c.id}</td>
                                <td>
                                    {editando?.id === c.id ? (
                                        <Form.Control
                                            size="sm"
                                            aria-label={`Nombre de la categoría ${c.nombre}`}
                                            maxLength={60}
                                            value={editando.nombre}
                                            onChange={(e) => setEditando({ ...editando, nombre: e.target.value })}
                                        />
                                    ) : (
                                        c.nombre
                                    )}
                                </td>
                                <td className="d-flex gap-2">
                                    {editando?.id === c.id ? (
                                        <>
                                            <Button size="sm" variant="success" onClick={guardarEdicion}>Guardar</Button>
                                            <Button size="sm" variant="secondary" onClick={() => setEditando(null)}>Cancelar</Button>
                                        </>
                                    ) : (
                                        <>
                                            <Button size="sm" variant="primary" onClick={() => setEditando({ id: c.id, nombre: c.nombre })}>
                                                Editar
                                            </Button>
                                            <Button size="sm" variant="danger" onClick={() => borrar(c)}>Eliminar</Button>
                                        </>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}
        </div>
    );
}

function AdminPanel() {
    const yo = obtenerUsuario();
    const esAdmin = yo?.rol === 'Administrador';

    return (
        <PlantillaPublica>
            <Container className="my-5">
                <h1 className="titulo-seccion fs-2 mb-4">
                    {esAdmin ? 'Panel de administración' : 'Panel de inventario'}
                </h1>

                <Tabs defaultActiveKey={esAdmin ? 'ventas' : 'stock'} className="panel-tabs mb-3" mountOnEnter unmountOnExit>
                    {esAdmin && (
                        <Tab eventKey="ventas" title="Resumen y ventas">
                            <ReporteVentas />
                        </Tab>
                    )}
                    <Tab eventKey="stock" title="Stock crítico">
                        <StockCritico />
                    </Tab>
                    {esAdmin && (
                        <Tab eventKey="categorias" title="Categorías">
                            <Categorias />
                        </Tab>
                    )}
                </Tabs>
            </Container>
        </PlantillaPublica>
    );
}

export default AdminPanel;