import { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

const CLAVE_CARRITO = "carrito";

// el carrito se guarda en el navegador para que no se pierda al recargar la pagina
function leerCarrito() {
    try {
        const guardado = localStorage.getItem(CLAVE_CARRITO);
        return guardado ? JSON.parse(guardado) : [];
    } catch {
        return [];
    }
}

export function CartProvider(props) {
    const [carrito, setCarrito] = useState(leerCarrito);

    useEffect(() => {
        try {
            localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
        } catch {
            // si el navegador no deja guardar, el carrito sigue funcionando en memoria
        }
    }, [carrito]);

    const agregarAlCarrito = (producto, cantidadSeleccionada) => {
        setCarrito((actual) => {
            const existe = actual.some((p) => p.id === producto.id);
            if (existe) {
                return actual.map((p) =>
                    p.id === producto.id ? { ...p, cantidad: p.cantidad + cantidadSeleccionada } : p
                );
            }
            return [...actual, { ...producto, cantidad: cantidadSeleccionada }];
        });
    };

    const actualizarCantidad = (id, nuevaCantidad) => {
        if (nuevaCantidad < 1) return;
        setCarrito((actual) =>
            actual.map((p) => (p.id === id ? { ...p, cantidad: nuevaCantidad } : p))
        );
    };

    const eliminarProducto = (id) => {
        setCarrito((actual) => actual.filter((p) => p.id !== id));
    };

    const vaciarCarrito = () => {
        setCarrito([]);
    };

    return (
        <CartContext.Provider value={{ carrito, agregarAlCarrito, actualizarCantidad, eliminarProducto, vaciarCarrito }}>
            {props.children}
        </CartContext.Provider>
    );
}