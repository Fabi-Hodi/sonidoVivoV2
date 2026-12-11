// datos del negocio que se muestran en el pie de pagina, contacto, nosotros y el mapa
export const NEGOCIO = {
    nombre: 'Sonido Vivo',
    direccion: 'Duoc UC sede San Bernardo, Santiago, Chile',
    telefono: '+56 32 255 0000',
    correo: 'contacto@sonidovivo.cl',
    horario: ['Lunes a viernes: 10:00 a 19:00', 'Sábado: 10:00 a 14:00'],
    centro: [-33.5921, -70.7026],
    puntos: [
        {
            id: 'tienda',
            nombre: 'Tienda Sonido Vivo',
            descripcion: 'Duoc UC sede San Bernardo, Santiago, Chile. Venta y retiro de pedidos.',
            posicion: [-33.5921, -70.7026],
        },
        {
            id: 'plaza',
            nombre: 'Punto de retiro Plaza de Armas',
            descripcion: 'Plaza de Armas de San Bernardo. Retiro de pedidos de lunes a viernes.',
            posicion: [-33.5927, -70.6996],
        },
        {
            id: 'mallplazasur',
            nombre: 'Punto de retiro Mall Plaza Sur',
            descripcion: 'Mall Plaza Sur, Av. Jorge Alessandri 20040, San Bernardo. Retiro de lunes a sábado.',
            posicion: [-33.6309, -70.7001],
        },
    ],
};

export function enlaceComoLlegar([lat, lng]) {
    return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}