export const NEGOCIO = {
    nombre: 'Sonido Vivo',
    direccion: 'Av. Libertad 1234, Viña del Mar, Chile',
    telefono: '+56 32 255 0000',
    correo: 'contacto@sonidovivo.cl',
    horario: ['Lunes a viernes: 10:00 a 19:00', 'Sábado: 10:00 a 14:00'],
    centro: [-33.0245, -71.5518],
    puntos: [
        {
            id: 'tienda',
            nombre: 'Tienda Sonido Vivo',
            descripcion: 'Av. Libertad 1234, Viña del Mar. Venta y retiro de pedidos.',
            posicion: [-33.0245, -71.5518],
        },
        {
            id: 'plaza',
            nombre: 'Punto de retiro Plaza Vergara',
            descripcion: 'Plaza Vergara, Viña del Mar. Retiro de lunes a viernes.',
            posicion: [-33.0246, -71.5530],
        },
        {
            id: 'marina',
            nombre: 'Punto de retiro Mall Marina Arauco',
            descripcion: 'Mall Marina Arauco, Viña del Mar. Retiro de lunes a sábado.',
            posicion: [-33.0178, -71.5500],
        },
    ],
};

export function enlaceComoLlegar([lat, lng]) {
    return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}