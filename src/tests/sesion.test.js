import { describe, test, expect, beforeEach } from 'vitest';
import {
    formatearRol, guardarSesion, obtenerToken, obtenerUsuario, estaAutenticado, cerrarSesionLocal,
} from '../services/sesion';

describe('sesion', () => {
    beforeEach(() => localStorage.clear());

    test('formatearRol convierte ADMINISTRADOR en Administrador', () => {
        expect(formatearRol('ADMINISTRADOR')).toBe('Administrador');
    });
    test('guardarSesion guarda token y usuario con el rol formateado', () => {
        guardarSesion('abc', { id: 1, nombre: 'Ana', rol: 'CLIENTE' });
        expect(obtenerToken()).toBe('abc');
        expect(obtenerUsuario().rol).toBe('Cliente');
        expect(estaAutenticado()).toBe(true);
    });
    test('cerrarSesionLocal borra token, usuario y pedido', () => {
        guardarSesion('abc', { id: 1, nombre: 'Ana', rol: 'CLIENTE' });
        localStorage.setItem('pedido', '{}');
        cerrarSesionLocal();
        expect(estaAutenticado()).toBe(false);
        expect(obtenerUsuario()).toBeNull();
        expect(localStorage.getItem('pedido')).toBeNull();
    });
});