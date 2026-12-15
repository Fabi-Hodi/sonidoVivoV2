# Sonido Vivo - Frontend

Aplicación web del sistema **Sonido Vivo**, tienda en línea de instrumentos musicales, equipos de sonido y accesorios. Proyecto desarrollado para el Examen Final Transversal (EFT) de la asignatura **DSY1104 Desarrollo Fullstack II** (Caso asignado: *Forma B – Tienda Sonido Vivo*, sección **DSY1104-005D**).

## Integrantes
- **Fabián Muñoz** (`fa.munoz2@duocuc.cl`)
- **Jonathan Pozo** (`jon.pozo@duocuc.cl`)

## Material Complementario y Enlaces del Proyecto
- **Carpeta de documentación y video (Google Drive):** https://drive.google.com/drive/folders/1vgA0f8f0bYEU_cqbdvunBZYgfk0wdNyZ?usp=drive_link
- **Repositorio Backend:** https://github.com/Fabi-Hodi/sonidovivo-backend
- **Documentación viva de la API (Swagger UI):** http://54.221.79.211:8080/swagger-ui.html

## Descripción del Caso
Plataforma de comercio electrónico construida con **React + Vite + Bootstrap 5** bajo metodología **Atomic Design**, conectada a una API REST en **Spring Boot** y base de datos **PostgreSQL** en Amazon RDS. Permite navegación pública (portada con destacados, catálogo filtrable, detalle técnico, Nosotros, Blog y mapa interactivo de tienda en Viña del Mar), compras con control transaccional de stock, comprobantes recuperables, historial y seguimiento de pedidos, gestión de perfil personal y paneles operativos por rol (`CLIENTE`, `VENDEDOR` y `ADMINISTRADOR`).

## Tecnologías
- **React 19** y **Vite**
- **React Router DOM** (rutas públicas y protegidas por sesión y rol)
- **Bootstrap 5** y **React Bootstrap**
- **Leaflet / React Leaflet** (mapa interactivo con OpenStreetMap)
- **Axios** (cliente HTTP con interceptores JWT y renovación automática)
- **Vitest** y **React Testing Library** (15 suites / 29 pruebas unitarias)
- **JavaScript (ES6+), HTML5, CSS3, Git y GitHub**

## Estructura del Proyecto (Atomic Design)

```text
src/
├── assets/                   Imágenes de categorías, logo y recursos visuales
├── components/
│   ├── atoms/                Componentes base reutilizables
│   │   ├── Boton.jsx
│   │   ├── CampoTexto.jsx
│   │   ├── ContadorCantidad.jsx
│   │   ├── EticketaStock.jsx
│   │   ├── Input.jsx
│   │   ├── Mensaje.jsx
│   │   ├── Precio.jsx
│   │   ├── Selector.jsx
│   │   └── Separador.jsx
│   ├── molecules/            Combinación de átomos con lógica visual
│   │   ├── CampoFormulario.jsx
│   │   ├── Categoria.jsx
│   │   ├── EstadoPedido.jsx
│   │   ├── FiltroCategoria.jsx
│   │   ├── ItemCarrito.jsx
│   │   └── TarjetaProducto.jsx
│   ├── organisms/            Secciones funcionales completas
│   │   ├── CatalogoProductos.jsx
│   │   ├── Footer.jsx
│   │   ├── FormularioContacto.jsx
│   │   ├── FormularioLogin.jsx
│   │   ├── FormularioRegistro.jsx
│   │   ├── MapaTienda.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProductosDestacados.jsx
│   │   ├── ResumenCarrito.jsx
│   │   └── SeccionCategoria.jsx
│   └── templates/            Plantillas de layout
│       └── PlantillaPublica.jsx
├── context/
│   └── CartContext.jsx       Estado global del carrito de compras
├── data/
│   ├── blog.js               Artículos musicales para el Blog
│   └── negocio.js            Información institucional, horarios y coordenadas de tienda
├── pages/                    Vistas de la aplicación
│   ├── AccesoDenegado.jsx
│   ├── AdminPanel.jsx
│   ├── AdminUsuarios.jsx
│   ├── AgregarProducto.jsx
│   ├── Blog.jsx
│   ├── BlogDetalle.jsx
│   ├── Carrito.jsx
│   ├── Catalogo.jsx
│   ├── Comprobante.jsx
│   ├── Contactanos.jsx
│   ├── CrearCuenta.jsx
│   ├── Detalles.jsx
│   ├── EditarProducto.jsx
│   ├── Inicio.jsx
│   ├── Login.jsx
│   ├── Nosotros.jsx
│   ├── Pago.jsx
│   ├── Pedidos.jsx
│   ├── Perfil.jsx
│   ├── Resultado.jsx
│   └── noEncontrado.jsx
├── rutas/
│   ├── RutaProtegida.jsx     Control de acceso por rol
│   └── VerificarSesion.jsx   Validación y renovación periódica de sesión JWT
├── services/
│   ├── api.js                Instancia Axios, endpoints e interceptores 401
│   ├── sesion.js             Manejo de token y datos de usuario en almacenamiento local
│   └── validaciones.js       Validaciones de formularios en cliente
├── tests/                    Suites de pruebas unitarias con Vitest
│   ├── Blog.test.jsx
│   ├── Boton.test.jsx
│   ├── BotonClick.test.jsx
│   ├── Comprobante.test.jsx
│   ├── Input.test.jsx
│   ├── MapaYFooter.test.jsx
│   ├── NavbarConUsuario.test.jsx
│   ├── NavbarSinUsuario.test.jsx
│   ├── Resultado.test.jsx
│   ├── ResumenCarrito.test.jsx
│   ├── TarjetaProductoAgotado.test.jsx
│   ├── TarjetaProductoNombre.test.jsx
│   ├── TarjetaProductoPrecio.test.jsx
│   ├── sesion.test.js
│   └── validaciones.test.js
├── App.jsx
├── App.css
├── main.jsx
└── setupTests.js
```

## Funcionalidades Implementadas por Perfil

### Visitante
- Explorar portada con banner, categorías y 4 **Productos Destacados** dinámicos desde la API.
- Navegar el **Catálogo** filtrable por nombre y categoría, y consultar el **Detalle** técnico de cada instrumento.
- Leer las secciones institucionales **Nosotros**, **Blog** (listado y detalle de artículos) y **Contáctanos** (formulario validado + mapa interactivo de Viña del Mar en Leaflet).
- Agregar productos al **Carrito** (respetando el stock máximo disponible) y registrar una cuenta nueva.

### Cliente
- Iniciar sesión con JWT, mantener sesión activa al recargar (`/auth/me`) y renovación automática cada 30 minutos (`/auth/refresh`).
- Consultar y editar datos personales y contraseña en **Mi Perfil** (`/perfil`).
- Confirmar compras en **Pago** (`/pago`) eligiendo retiro en tienda o despacho a domicilio, visualizando **Compra Exitosa** y accediendo al **Comprobante** recuperable (`/comprobante/:id`).
- Revisar **Mis pedidos** (`/pedidos`), consultar el historial de cambios de estado, visualizar el código de seguimiento (`SV-AAAA-NNNNNN`) en despachos enviados y cancelar órdenes en estado `PENDIENTE`.

### Vendedor
- Visualizar todos los pedidos en **Gestión de pedidos** (`/pedidos`), filtrar por nombre de cliente y avanzar estados (`PENDIENTE` → `PAGADO` → `ENVIADO` → `ENTREGADO` o `CANCELADO`).
- Acceder en **Panel** (`/panel`) a la gestión de **Stock crítico** para detectar inventario bajo y reponer unidades en vivo.

### Administrador
- Acceso completo: CRUD de productos (`/agregar-producto`, `/editar-producto/:codigo`), CRUD de categorías y reposición de stock crítico en **Panel** (`/panel`), consulta de **Reportes de ventas por período** con datos reales y administración total de usuarios y roles (`/admin/usuarios`).

## Instalación y Ejecución

1. **Clonar el repositorio e instalar dependencias:**
   ```bash
   git clone [https://github.com/Fabi-Hodi/sonidoVivoV2.git](https://github.com/Fabi-Hodi/sonidoVivoV2.git)
   cd sonidoVivoV2
   npm install
   ```

2. **Configurar variable de entorno:**
   Copiar el archivo de ejemplo y definir la URL de la API backend:
   ```bash
   cp .env.example .env
   ```
   Contenido de `.env`:
   ```env
   VITE_API_URL=[http://54.221.79.211:8080/api/v1](http://54.221.79.211:8080/api/v1)
   ```

3. **Ejecutar en modo desarrollo:**
   ```bash
   npm run dev
   ```

## Pruebas Unitarias y Cobertura (Vitest)

```bash
npm run test            # Ejecuta Vitest en modo interactivo (watch)
npm run test:run        # Ejecuta las 15 suites (29 pruebas) una sola vez
npm run test:coverage   # Genera el reporte de cobertura de código con V8
```

Las pruebas unitarias verifican componentes atómicos (`Boton`, `Input`), tarjetas de producto y stock (`TarjetaProducto`), navegación por rol (`Navbar`), carrito y resultados (`ResumenCarrito`, `Resultado`, `Comprobante`), vistas informativas y mapa (`Blog`, `MapaYFooter`), gestión de sesión (`sesion.js`) y reglas de validación (`validaciones.js`).

## Conexión con la API REST

Las peticiones HTTP se centralizan en `src/services/api.js` mediante Axios:
- **Interceptor de solicitud:** Adjunta automáticamente `Authorization: Bearer <token>` a cada llamada protegida.
- **Interceptor de respuesta:** Ante un código `401 Unauthorized`, limpia las credenciales locales y redirige al inicio de sesión.
- **Endpoints principales consumidos:** `/auth/register`, `/auth/login`, `/auth/refresh`, `/auth/me`, `/usuarios`, `/productos`, `/categorias`, `/marcas`, `/pedidos`, `/pedidos/{id}/historial`, `/reportes/stock-critico` y `/reportes/ventas`.

## Estado de la Integración (Cierre EFT)

| Funcionalidad | Diseñado | Implementado | Probado |
| :--- | :---: | :---: | :---: |
| Registro, login JWT, `/auth/me` y renovación automática `/auth/refresh` | Sí | Sí | Sí |
| Rutas protegidas por sesión y rol (`RutaProtegida` / `AccesoDenegado`) | Sí | Sí | Sí |
| Portada con destacados dinámicos, catálogo filtrable y detalle de producto | Sí | Sí | Sí |
| Páginas Nosotros, Blog con detalle y Contáctanos con mapa Leaflet | Sí | Sí | Sí |
| Edición de datos personales en Mi Perfil (`/perfil`) | Sí | Sí | Sí |
| Carrito, pago simulado con bloqueo de stock (`409`) y comprobante (`/comprobante/:id`) | Sí | Sí | Sí |
| Mis pedidos, historial de estados, seguimiento (`SV-AAAA-NNNNNN`) y cancelación | Sí | Sí | Sí |
| Gestión de pedidos con filtro por cliente (Vendedor y Administrador) | Sí | Sí | Sí |
| Panel operativo: stock crítico, CRUD de categorías y reporte de ventas | Sí | Sí | Sí |
| CRUD de productos y administración de usuarios/roles | Sí | Sí | Sí |
| Suite de 15 archivos / 29 pruebas unitarias en Vitest | Sí | Sí | Sí |
