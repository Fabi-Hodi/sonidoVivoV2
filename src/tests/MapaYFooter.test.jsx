import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, test, expect, vi } from 'vitest';
import MapaTienda from '../components/organisms/MapaTienda';
import Footer from '../components/organisms/Footer';
import { NEGOCIO, enlaceComoLlegar } from '../data/negocio';

vi.mock('react-leaflet', () => ({
    MapContainer: ({ children }) => <div data-testid="mapa">{children}</div>,
    TileLayer: () => null,
    Marker: ({ children }) => <div data-testid="marcador">{children}</div>,
    Popup: ({ children }) => <div>{children}</div>,
}));

describe('Mapa y pie de página', () => {
    test('el mapa dibuja un marcador por cada punto de la tienda', () => {
        render(<MapaTienda />);
        expect(screen.getAllByTestId('marcador')).toHaveLength(NEGOCIO.puntos.length);
    });

    test('enlaceComoLlegar arma la URL de indicaciones', () => {
        expect(enlaceComoLlegar([-33.02, -71.55])).toContain('destination=-33.02,-71.55');
    });

    test('el pie muestra la dirección y los enlaces a Nosotros y Blog', () => {
        render(<MemoryRouter><Footer /></MemoryRouter>);
        expect(screen.getByText(NEGOCIO.direccion)).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Nosotros' })).toHaveAttribute('href', '/nosotros');
        expect(screen.getByRole('link', { name: 'Blog' })).toHaveAttribute('href', '/blog');
    });
});