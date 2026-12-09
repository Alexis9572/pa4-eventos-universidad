# Producto Académico N.° 4 – Gestión de Eventos Universitarios

Aplicación web tipo **SPA (Single Page Application)** desarrollada con **React**, **React Router**, **Axios** y **Bootstrap**, conectada a una API REST simulada con **json-server** para la gestión de eventos académicos y administración de participantes.

## Estructura del Proyecto
- `src/components/`: Componentes principales (`Navbar.js`, `EventoList.js`, `EventoForm.js`, `ParticipanteManager.js`).
- `src/services/api.js`: Cliente HTTP centralizado con Axios.
- `src/__tests__/`: Pruebas unitarias y de integración con Jest y React Testing Library.
- `src/App.css`: Estilos personalizados en escala de grises y barra superior translúcida (Glassmorphism).
- `db.json`: Base de datos local en formato JSON para la API REST.

## Cómo ejecutar el proyecto

### 1. Instalar dependencias
```bash
npm install
```

### 2. Iniciar la API REST y la aplicación (en 2 terminales)
- **Terminal 1 (Servidor API en puerto 3001):**
```bash
npm run api
```
- **Terminal 2 (Aplicación React en puerto 3000):**
```bash
npm start
```

### 3. Ejecutar pruebas automatizadas
```bash
npm test -- --watchAll=false
```