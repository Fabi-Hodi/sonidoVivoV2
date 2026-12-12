import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { describe, test, expect, vi, beforeEach } from 'vitest';
import Comprobante from '../pages/Comprobante';
import { obtenerPedido } from '../services/api';

vi.mock('../services/api', () => ({ obtenerPedido: vi.fn() }));

const pedido = {
    id: 7, fecha: '2026-12-01T10:00:00', usuarioNombre: 'Ana Pérez', estado: 'PENDIENTE', etapa: 'En preparación',
    tipoEntrega: 'RETIRO', direccionDespacho: null, codigoSeguimiento: null, total: 259980,
    detalles: [{ productoId: 1, nombre: 'Guitarra Folk', cantidad: 2, precioUnitario: 129990, subtotal: 259980 }],
    pago: { tarjeta: '**** 1234', estado: 'APROBADO' },
};

function renderizar() {
    return render(
        <MemoryRouter initialEntries={['/comprobante/7']}>
            <Routes><Route path="/comprobante/:id" element={<Comprobante />} /></Routes>
        </MemoryRouter>
    );
}

describe('Comprobante', () => {
    beforeEach(() => vi.clearAllMocks());

    test('muestra los datos del pedido consultado en la API', async () => {
        obtenerPedido.mockResolvedValue(pedido);
        renderizar();
        expect(await screen.findByText(/Pedido N° 7/)).toBeInTheDocument();
        expect(screen.getByText('Guitarra Folk')).toBeInTheDocument();
        expect(obtenerPedido).toHaveBeenCalledWith('7');
    });

    test('muestra el error cuando la API rechaza (pedido ajeno)', async () => {
        obtenerPedido.mockRejectedValue(new Error('El pedido pertenece a otro usuario'));
        renderizar();
        expect(await screen.findByText(/pertenece a otro usuario/)).toBeInTheDocument();
    });
});