import { useState } from 'react';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { validarContacto } from '../../services/validaciones';

const MOTIVOS = ['Consulta', 'Reembolso', 'Reclamo', 'Problema con un pedido', 'Otro'];
const VACIO = { nombre: '', correo: '', telefono: '', motivo: '', mensaje: '' };

function FormularioContacto({ onEnviar }) {
    const [datos, setDatos] = useState(VACIO);
    const [errores, setErrores] = useState({});

    const cambiar = (e) => {
        setDatos({ ...datos, [e.target.name]: e.target.value });
    };

    const enviar = (e) => {
        e.preventDefault();
        const nuevos = validarContacto(datos);
        setErrores(nuevos);
        if (Object.keys(nuevos).length > 0) {
            return;
        }
        onEnviar(datos);
        setDatos(VACIO);
    };

    return (
        <Form onSubmit={enviar} noValidate>
            <Form.Group className="mb-3" controlId="contacto-nombre">
                <Form.Label>Nombre completo</Form.Label>
                <Form.Control
                    type="text"
                    name="nombre"
                    autoComplete="name"
                    placeholder="Ej: María González"
                    value={datos.nombre}
                    onChange={cambiar}
                    isInvalid={Boolean(errores.nombre)}
                />
                <Form.Control.Feedback type="invalid">{errores.nombre}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="contacto-correo">
                <Form.Label>Correo electrónico</Form.Label>
                <Form.Control
                    type="email"
                    name="correo"
                    autoComplete="email"
                    placeholder="nombre@correo.cl"
                    value={datos.correo}
                    onChange={cambiar}
                    isInvalid={Boolean(errores.correo)}
                />
                <Form.Control.Feedback type="invalid">{errores.correo}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="contacto-telefono">
                <Form.Label>Teléfono (opcional)</Form.Label>
                <Form.Control
                    type="tel"
                    name="telefono"
                    autoComplete="tel"
                    placeholder="+56 9 1234 5678"
                    value={datos.telefono}
                    onChange={cambiar}
                    isInvalid={Boolean(errores.telefono)}
                />
                <Form.Control.Feedback type="invalid">{errores.telefono}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="contacto-motivo">
                <Form.Label>Motivo</Form.Label>
                <Form.Select
                    name="motivo"
                    value={datos.motivo}
                    onChange={cambiar}
                    isInvalid={Boolean(errores.motivo)}
                >
                    <option value="">Selecciona una opción</option>
                    {MOTIVOS.map((m) => (
                        <option key={m} value={m}>{m}</option>
                    ))}
                </Form.Select>
                <Form.Control.Feedback type="invalid">{errores.motivo}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="contacto-mensaje">
                <Form.Label>Mensaje</Form.Label>
                <Form.Control
                    as="textarea"
                    rows={5}
                    name="mensaje"
                    placeholder="Cuéntanos en qué podemos ayudarte"
                    value={datos.mensaje}
                    onChange={cambiar}
                    isInvalid={Boolean(errores.mensaje)}
                />
                <Form.Control.Feedback type="invalid">{errores.mensaje}</Form.Control.Feedback>
                <Form.Text muted>{datos.mensaje.length} / 500 caracteres</Form.Text>
            </Form.Group>

            <Button type="submit" variant="primary">Enviar consulta</Button>
        </Form>
    );
}

export default FormularioContacto;