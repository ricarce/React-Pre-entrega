# Cabañas del Salado

Aplicación web desarrollada para **Cabañas del Salado**, un emprendimiento de alquiler temporario ubicado en General Belgrano, provincia de Buenos Aires, Argentina.

El objetivo del proyecto es ofrecer a los visitantes información sobre las cabañas, consultar disponibilidad y realizar solicitudes de reserva. También cuenta con una tienda de productos regionales, carrito de compras y administración de contenidos.

## Funcionalidades principales

### Para los visitantes
- Página de inicio con información del alojamiento.
- Visualización de las cabañas y sus fotografías.
- Consulta de fechas disponibles y ocupadas.
- Formulario para solicitar reservas.
- Cálculo del costo de estadía, anticipo y saldo restante.
- Catálogo de productos regionales.
- Carrito de compras.
- Aplicación de cupones de descuento a productos.
- Información de contacto y ubicación.

### Para el administrador
- Inicio de sesión.
- Acceso protegido al panel de administración.
- Alta, consulta y eliminación de productos.
- Gestión de cupones de descuento.
- Visualización y gestión de reservas.
- Administración de bloqueos de fechas.

## Tecnologías utilizadas

- **HTML5:** estructura de la aplicación.
- **CSS3:** estilos y diseño adaptable.
- **JavaScript:** lógica de programación.
- **React:** desarrollo de la interfaz de usuario.
- **Vite:** entorno de desarrollo y construcción.
- **React Router:** navegación entre páginas.
- **Firebase Authentication:** autenticación de usuarios.
- **Cloud Firestore:** almacenamiento de datos en la nube.
- **Netlify:** publicación de la aplicación.

## Instalación y ejecución

Para ejecutar el proyecto localmente:

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/ricarce/React-Pre-entrega.git
   ```

2. Ingresar a la carpeta del proyecto:

   ```bash
   cd React-Pre-entrega
   ```

3. Instalar las dependencias:

   ```bash
   npm install
   ```

4. Iniciar el servidor de desarrollo:

   ```bash
   npm run dev
   ```

5. Abrir en el navegador la dirección local que muestra Vite, normalmente:

   `http://localhost:5173`

## Configuración de Firebase

La aplicación utiliza Firebase para la autenticación y el almacenamiento de información.

Para ejecutar el proyecto correctamente se debe contar con un proyecto de Firebase configurado y completar los datos de conexión en:

`src/firebase/config.js`

También se deben configurar las reglas de seguridad de Cloud Firestore y habilitar el método de autenticación por correo electrónico y contraseña.

Para acceder a las funciones administrativas es necesario contar con un usuario autorizado con rol de administrador.

## Construcción para producción

Para generar la versión de producción:

```bash
npm run build
```

Los archivos generados se encuentran en la carpeta `dist`.

## Publicación

El proyecto se encuentra publicado mediante Netlify y conectado al repositorio de GitHub.

**Repositorio:**  
https://github.com/ricarce/React-Pre-entrega

**Aplicación publicada:**  
https://react-pre-entrega-adr.netlify.app/

---

**Proyecto:** Cabañas del Salado  
**Ubicación:** General Belgrano, Buenos Aires, Argentina.  
**Año:** 2026