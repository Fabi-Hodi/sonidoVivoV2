import { useEffect } from 'react';
import { obtenerMiPerfil, renovarToken } from '../services/api';
import { estaAutenticado, guardarUsuario, guardarSesion } from '../services/sesion';

const CADA_30_MINUTOS = 30 * 60 * 1000;

// al cargar valida la sesion con /auth/me y, mientras la pestaña este abierta,
// renueva el token cada 30 min (antes de que venza a los 60)
function VerificarSesion() {
    useEffect(() => {
        if (estaAutenticado()) {
            obtenerMiPerfil()
                .then((usuario) => guardarUsuario(usuario))
                .catch(() => {});
        }

        const intervalo = setInterval(() => {
            if (!estaAutenticado()) return;
            renovarToken()
                .then((r) => guardarSesion(r.accessToken, r.usuario))
                .catch(() => {});
        }, CADA_30_MINUTOS);

        return () => clearInterval(intervalo);
    }, []);

    return null;
}

export default VerificarSesion;