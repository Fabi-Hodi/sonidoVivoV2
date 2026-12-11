// entradas del blog
export const ENTRADAS_BLOG = [
    {
        slug: 'como-elegir-tu-primera-guitarra',
        titulo: 'Cómo elegir tu primera guitarra',
        fecha: '2026-11-05',
        resumen: 'Acústica, electroclásica o eléctrica: qué mirar antes de comprar tu primer instrumento de cuerdas.',
        contenido: [
            'Elegir la primera guitarra no tiene por qué ser complicado. Lo primero es pensar en el tipo de música que quieres tocar: la acústica es ideal para acompañar canciones, la clásica es más suave para los dedos y la eléctrica ofrece más variedad de sonidos.',
            'El segundo punto es la comodidad. Fíjate en el ancho del mástil y en la altura de las cuerdas: si cuesta presionarlas, vas a practicar menos. Un buen ajuste en tienda marca una gran diferencia.',
            'Por último, define un presupuesto realista. Un modelo de gama media bien ajustado suena mejor que uno caro mal mantenido. En Sonido Vivo puedes probar los instrumentos antes de llevarlos.',
        ],
    },
    {
        slug: 'cuidados-basicos-de-un-instrumento',
        titulo: 'Cuidados básicos de un instrumento',
        fecha: '2026-11-19',
        resumen: 'Humedad, limpieza y almacenamiento: hábitos simples que alargan la vida de tus instrumentos.',
        contenido: [
            'Los instrumentos de madera reaccionan a los cambios de temperatura y de humedad. Evita dejarlos cerca de ventanas, estufas o dentro de un auto, y guárdalos en su estuche cuando no los uses.',
            'Después de cada práctica, limpia las cuerdas y el mástil con un paño suave y seco. Esto retira el sudor de las manos, que desgasta las cuerdas y apaga el sonido.',
            'Revisa el estado general al menos una vez al año: cuerdas, clavijas, trastes y electrónica. Una mantención a tiempo evita reparaciones mayores.',
        ],
    },
    {
        slug: 'equipo-de-sonido-para-tu-primer-ensayo',
        titulo: 'Equipo de sonido para tu primer ensayo',
        fecha: '2026-12-02',
        resumen: 'Lo mínimo que necesitas para ensayar con tu banda: parlantes, mezclador y micrófonos.',
        contenido: [
            'Para ensayar no necesitas un equipo enorme. Con un mezclador pequeño, dos parlantes activos y un par de micrófonos dinámicos puedes cubrir voces e instrumentos en un espacio chico.',
            'Ubica los parlantes a la altura de los oídos y apuntando hacia la sala, lejos de los micrófonos, para evitar el acople. Sube el volumen de a poco y prueba cada canal por separado.',
            'Si dudas entre varias opciones, consulta en la tienda: te ayudamos a armar un equipo según el tamaño de tu sala y tu presupuesto.',
        ],
    },
];

export function formatearFechaBlog(fecha) {
    return new Date(`${fecha}T12:00:00`).toLocaleDateString('es-CL', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}