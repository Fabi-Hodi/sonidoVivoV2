import { describe, test, expect } from 'vitest';
import { validarContacto } from '../services/validaciones';

const valido = {
    nombre: 'María Pérez',
    correo: 'maria@correo.cl',
    telefono: '+56 9 1234 5678',
    motivo: 'Consulta',
    mensaje: 'Quiero consultar por una guitarra.',
};

describe('validarContacto', () => {
    test('datos válidos no generan errores', () => {
        expect(validarContacto(valido)).toEqual({});
    });
    test('nombre muy corto', () => {
        expect(validarContacto({ ...valido, nombre: 'Al' }).nombre).toBeDefined();
    });
    test('correo inválido', () => {
        expect(validarContacto({ ...valido, correo: 'sin-arroba' }).correo).toBeDefined();
    });
    test('teléfono es opcional', () => {
        expect(validarContacto({ ...valido, telefono: '' }).telefono).toBeUndefined();
    });
    test('teléfono con formato incorrecto', () => {
        expect(validarContacto({ ...valido, telefono: '123' }).telefono).toBeDefined();
    });
    test('motivo obligatorio', () => {
        expect(validarContacto({ ...valido, motivo: '' }).motivo).toBeDefined();
    });
    test('mensaje muy corto', () => {
        expect(validarContacto({ ...valido, mensaje: 'hola' }).mensaje).toBeDefined();
    });
    test('mensaje de más de 500 caracteres', () => {
        expect(validarContacto({ ...valido, mensaje: 'a'.repeat(501) }).mensaje).toBeDefined();
    });
});