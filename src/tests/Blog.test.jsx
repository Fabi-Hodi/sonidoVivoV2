import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { describe, test, expect } from 'vitest';
import Blog from '../pages/Blog';
import BlogDetalle from '../pages/BlogDetalle';
import { ENTRADAS_BLOG } from '../data/blog';

describe('Blog', () => {
    test('lista al menos dos entradas', () => {
        render(<MemoryRouter><Blog /></MemoryRouter>);
        expect(ENTRADAS_BLOG.length).toBeGreaterThanOrEqual(2);
        ENTRADAS_BLOG.forEach((e) => {
            expect(screen.getByText(e.titulo)).toBeInTheDocument();
        });
    });

    test('el detalle muestra el título de la entrada', () => {
        render(
            <MemoryRouter initialEntries={[`/blog/${ENTRADAS_BLOG[0].slug}`]}>
                <Routes><Route path="/blog/:slug" element={<BlogDetalle />} /></Routes>
            </MemoryRouter>
        );
        expect(screen.getByRole('heading', { name: ENTRADAS_BLOG[0].titulo })).toBeInTheDocument();
    });

    test('un slug inexistente muestra el aviso', () => {
        render(
            <MemoryRouter initialEntries={['/blog/no-existe']}>
                <Routes><Route path="/blog/:slug" element={<BlogDetalle />} /></Routes>
            </MemoryRouter>
        );
        expect(screen.getByText(/No encontramos esa entrada/i)).toBeInTheDocument();
    });
});