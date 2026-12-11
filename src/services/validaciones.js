export function validarContacto(datos) {
    const errores = {};
    if (datos.nombre.trim().length < 3) {
        errores.nombre = 'Escribe tu nombre completo (mínimo 3 letras).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo.trim())) {
        errores.correo = 'Ingresa un correo válido, por ejemplo nombre@correo.cl.';
    }
    if (datos.telefono.trim() && !/^\+?[\d\s]{8,15}$/.test(datos.telefono.trim())) {
        errores.telefono = 'El teléfono debe tener entre 8 y 15 dígitos, por ejemplo +56 9 1234 5678.';
    }
    if (!datos.motivo) {
        errores.motivo = 'Selecciona el motivo de tu consulta.';
    }
    if (datos.mensaje.trim().length < 10) {
        errores.mensaje = 'El mensaje debe tener al menos 10 caracteres.';
    } else if (datos.mensaje.length > 500) {
        errores.mensaje = 'El mensaje no puede superar los 500 caracteres.';
    }
    return errores;
}