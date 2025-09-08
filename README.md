# Prueba Técnica — Node.js + Express + Handlebars

Este proyecto es una **prueba técnica** donde se construyó un sistema en **Node.js con Express y Handlebars** para administrar páginas web en HTML de manera dinámica.

---

## 🚀 Funcionalidades principales

- **Página principal** (`/`): siempre existe un `main` por defecto.
- **Rutas dinámicas** (`/:slug`): cada slug corresponde a una página HTML creada desde el panel de administración.
- **Panel de administración** (`/admin`):
  - Crear nuevas páginas (definiendo ruta y HTML).
  - Listar todas las páginas existentes.
  - Editar páginas existentes.
  - Eliminar páginas (excepto `main`).

---

## 🛠️ Estructura básica

- `src/server.js` → Servidor Express con configuración de Handlebars y rutas.
- `src/myweb.js` → Módulo que maneja las operaciones CRUD sobre páginas y `webs.json`.
- `src/routes/api.js` → API REST para consumir desde el frontend.
- `src/views/` → Vistas Handlebars (`home.hbs`, `admin.hbs`, `layouts/main.hbs`).
- `src/data/webs.json` → JSON con listado de páginas.
- `pages/` → Archivos HTML generados dinámicamente.
- `public/js/mycomponenteweb.js` → Cliente JavaScript que consume la API.
- `public/js/admin-ui.js` → Lógica de UI en `/admin` (render de lista, botones, formulario).
- `public/css/styles.css` → Estilos propios (además de Bootstrap 5).

---

## 📦 Tecnologías usadas

- **Node.js** + **Express**
- **Handlebars (hbs)** como motor de vistas
- **Bootstrap 5** para estilos básicos
- **Morgan** (logger de peticiones)
- **Nodemon** (en desarrollo)

---

## ▶️ Cómo ejecutar

1. Clona el repositorio.
2. Instala dependencias:
   npm install