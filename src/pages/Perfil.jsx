import { useEffect, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { PlantillaPublica } from '../components/templates/PlantillaPublica';
import Mensaje from '../components/atoms/Mensaje';
import { obtenerMiPerfil, actualizarUsuario } from '../services/api';
import { guardarUsuario } from '../services/sesion';

function textoError(error) {
    if (error.campos && typeof error.campos === 'object') {
        const detalle = Object.values(error.campos).join('. ');
        return detalle ? `${error.message}: ${detalle}` : error.message;
    }
    return error.message;
}

function Perfil() {
    const [perfil, setPerfil] = useState(null);
    const [formulario, setFormulario] = useState({
        nombre: '',
        correo: '',
        fechaNacimiento: '',
        direccion: '',
        password: '',
    });
    const [errores, setErrores] = useState({});
    const [cargando, setCargando] = useState(true);
    const [guardando, setGuardando] = useState(false);
    const [mensaje, setMensaje] = useState({ texto: '', tipo: 'exito' });

    useEffect(() => {
        obtenerMiPerfil()
            .then((usuario) => {
                setPerfil(usuario);
                setFormulario({
                    nombre: usuario.nombre || '',
                    correo: usuario.correo || '',
                    fechaNacimiento: usuario.fechaNacimiento || '',
                    direccion: usuario.direccion || '',
                    password: '',
                });
            })
            .catch((error) => setMensaje({ texto: textoError(error), tipo: 'error' }))
            .finally(() => setCargando(false));
    }, []);

    const cambiar = (e) => {
        setFormulario({ ...formulario, [e.target.name]: e.target.value });
    };

    const validar = () => {
        const nuevos = {};
        if (formulario.nombre.trim().length < 2) {
            nuevos.nombre = 'El nombre debe tener al menos 2 caracteres.';
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formulario.correo)) {
            nuevos.correo = 'Ingresa un correo válido, por ejemplo nombre@correo.cl.';
        }
        if (formulario.fechaNacimiento && new Date(formulario.fechaNacimiento) >= new Date()) {
            nuevos.fechaNacimiento = 'La fecha de nacimiento debe ser una fecha pasada.';
        }
        if (formulario.password && formulario.password.length < 8) {
            nuevos.password = 'La contraseña debe tener al menos 8 caracteres.';
        }
        return nuevos;
    };

    const guardar = async (e) => {
        e.preventDefault();
        const nuevos = validar();
        setErrores(nuevos);
        if (Object.keys(nuevos).length > 0) {
            return;
        }
        setGuardando(true);
        setMensaje({ texto: '', tipo: 'exito' });
        try {
            const datos = {
                nombre: formulario.nombre.trim(),
                correo: formulario.correo.trim(),
                direccion: formulario.direccion.trim(),
            };
            if (formulario.fechaNacimiento) {
                datos.fechaNacimiento = formulario.fechaNacimiento;
            }
            if (formulario.password) {
                datos.password = formulario.password;
            }
            const actualizado = await actualizarUsuario(perfil.id, datos);
            guardarUsuario(actualizado); // actualiza el nombre que se ve en la barra superior
            setPerfil(actualizado);
            setFormulario({ ...formulario, password: '' });
            setMensaje({ texto: 'Tus datos se actualizaron correctamente.', tipo: 'exito' });
        } catch (error) {
            setMensaje({ texto: textoError(error), tipo: 'error' });
        } finally {
            setGuardando(false);
        }
    };

    return (
        <PlantillaPublica>
            <Container className="my-5" style={{ maxWidth: '640px' }}>
                <h1 className="titulo-seccion mb-4">Mi perfil</h1>

                <Mensaje texto={mensaje.texto} tipo={mensaje.tipo} />

                {cargando && <p className="text-white">Cargando tu perfil...</p>}

                {perfil && (
                    <Form onSubmit={guardar} noValidate className="panel-oscuro rounded p-4">
                        <Form.Group className="mb-3" controlId="perfil-rol">
                            <Form.Label>Rol</Form.Label>
                            <Form.Control type="text" value={perfil.rol} readOnly disabled />
                            <Form.Text muted>El rol solo lo puede cambiar un administrador.</Form.Text>
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="perfil-nombre">
                            <Form.Label>Nombre completo</Form.Label>
                            <Form.Control
                                type="text"
                                name="nombre"
                                autoComplete="name"
                                value={formulario.nombre}
                                onChange={cambiar}
                                isInvalid={Boolean(errores.nombre)}
                            />
                            <Form.Control.Feedback type="invalid">{errores.nombre}</Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="perfil-correo">
                            <Form.Label>Correo electrónico</Form.Label>
                            <Form.Control
                                type="email"
                                name="correo"
                                autoComplete="email"
                                value={formulario.correo}
                                onChange={cambiar}
                                isInvalid={Boolean(errores.correo)}
                            />
                            <Form.Control.Feedback type="invalid">{errores.correo}</Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="perfil-nacimiento">
                            <Form.Label>Fecha de nacimiento</Form.Label>
                            <Form.Control
                                type="date"
                                name="fechaNacimiento"
                                autoComplete="bday"
                                value={formulario.fechaNacimiento}
                                onChange={cambiar}
                                isInvalid={Boolean(errores.fechaNacimiento)}
                            />
                            <Form.Control.Feedback type="invalid">{errores.fechaNacimiento}</Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="perfil-direccion">
                            <Form.Label>Dirección</Form.Label>
                            <Form.Control
                                type="text"
                                name="direccion"
                                autoComplete="street-address"
                                placeholder="Calle, número y comuna"
                                value={formulario.direccion}
                                onChange={cambiar}
                            />
                        </Form.Group>

                        <Form.Group className="mb-4" controlId="perfil-password">
                            <Form.Label>Nueva contraseña (opcional)</Form.Label>
                            <Form.Control
                                type="password"
                                name="password"
                                autoComplete="new-password"
                                placeholder="Déjala vacía para no cambiarla"
                                value={formulario.password}
                                onChange={cambiar}
                                isInvalid={Boolean(errores.password)}
                            />
                            <Form.Control.Feedback type="invalid">{errores.password}</Form.Control.Feedback>
                        </Form.Group>

                        <Button type="submit" variant="primary" disabled={guardando}>
                            {guardando ? 'Guardando...' : 'Guardar cambios'}
                        </Button>
                    </Form>
                )}
            </Container>
        </PlantillaPublica>
    );
}

export default Perfil;