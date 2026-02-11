# 🤖 IoT Device Manager

<div align="center">

![IoT Manager](https://img.shields.io/badge/IoT-Device%20Manager-00f5ff?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-yellow?style=for-the-badge&logo=javascript)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=for-the-badge&logo=bootstrap)
![API](https://img.shields.io/badge/API-REST-green?style=for-the-badge)

**Aplicación web moderna para la gestión y control de dispositivos IoT**

[Demo](#-demo) • [Características](#-características) • [Instalación](#-instalación) • [Uso](#-uso) • [API](#-api)

</div>

---

## 📋 Descripción

IoT Device Manager es una aplicación web con interfaz futurista que permite gestionar dispositivos IoT a través de operaciones CRUD (Crear, Leer, Actualizar, Eliminar) utilizando una API REST. Desarrollada con JavaScript Vanilla, Bootstrap 5 y diseño responsive.

## ✨ Características

### Funcionalidades Principales
- ✅ **CRUD Completo**: Crear, leer, actualizar y eliminar dispositivos
- 🔍 **Búsqueda en tiempo real**: Filtrado por nombre, ID o descripción
- 🎯 **Filtrado avanzado**: Por código de dirección
- 📊 **Dashboard con estadísticas**: Métricas en tiempo real
- 🔔 **Notificaciones toast**: Feedback visual de operaciones
- 📱 **Diseño responsive**: Adaptable a móviles y tablets

### Características Técnicas
- 🚀 JavaScript Vanilla (ES6+)
- ⚡ Async/Await con Fetch API
- 🎨 Bootstrap 5.3
- 🎭 Animaciones CSS avanzadas
- 🌐 Consumo de API REST
- 📦 Arquitectura modular (HTML, CSS, JS separados)

## 🎨 Diseño

- **Tema futurista** con colores cyan, azul y púrpura
- **Animaciones fluidas** en cards, botones y transiciones
- **Fondo animado** con gradientes y grid overlay
- **Tipografía moderna**: Orbitron y Rajdhani de Google Fonts
- **Efectos visuales**: Hover, glow, pulsos y transiciones suaves
- **Iconos**: Bootstrap Icons

## 🚀 Instalación

### Requisitos Previos
- Navegador web moderno (Chrome, Firefox, Edge, Safari)
- Editor de código (recomendado: VS Code)
- (Opcional) Extensión Live Server para VS Code

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/tu-usuario/iot-device-manager.git
cd iot-device-manager
```

2. **Estructura de archivos**
```
iot-device-manager/
│
├── index.html          # Estructura HTML principal
├── styles.css          # Estilos CSS personalizados
├── app.js              # Lógica JavaScript
└── README.md           # Documentación
```

3. **Abrir la aplicación**

**Opción A: Directamente en el navegador**
- Haz doble clic en `index.html`

**Opción B: Con Live Server (Recomendado)**
```bash
# Instalar Live Server en VS Code
# Clic derecho en index.html > "Open with Live Server"
```

**Opción C: Con Python**
```bash
# Python 3
python -m http.server 8000

# Abrir en navegador: http://localhost:8000
```

## 💻 Uso

### Agregar un Dispositivo
1. Clic en el botón **"Nuevo Dispositivo"**
2. Completar el formulario:
   - Nombre del dispositivo
   - Descripción de dirección
   - Código de dirección (1-9)
3. Clic en **"Guardar"**

### Editar un Dispositivo
1. Clic en el icono de **lápiz** (✏️) en la tarjeta del dispositivo
2. Modificar los campos deseados
3. Clic en **"Guardar"**

### Eliminar un Dispositivo
1. Clic en el icono de **basura** (🗑️) en la tarjeta del dispositivo
2. Confirmar la eliminación

### Buscar y Filtrar
- **Búsqueda**: Escribir en el campo de búsqueda (filtra por nombre, ID o descripción)
- **Filtro**: Seleccionar una dirección en el dropdown para filtrar dispositivos

## 🔌 API

### Endpoint Base
```
https://698a1772c04d974bc6a1532f.mockapi.io/api/v1/dispositivos_IoT
```

### Estructura de Datos

```javascript
{
  "id": "string",                    // ID único (generado automáticamente)
  "DeviceName": "string",            // Nombre del dispositivo
  "DireccionText": "string",         // Descripción de dirección
  "DireccionCode": "string",         // Código de dirección (1-9)
  "Date": "ISO 8601 datetime",       // Fecha de creación/actualización
  "IClient": "string"                // IP del cliente (generada automáticamente)
}
```

### Códigos de Dirección

| Código | Dirección |
|--------|-----------|
| 1 | Adelante |
| 2 | Detener |
| 3 | Atrás |
| 4 | Vuelta derecha adelante |
| 5 | Vuelta izquierda adelante |
| 6 | Vuelta derecha atrás |
| 7 | Vuelta izquierda atrás |
| 8 | Giro 90º derecha |
| 9 | Giro 90º izquierda |

### Operaciones CRUD

#### GET - Obtener todos los dispositivos
```javascript
fetch('https://698a1772c04d974bc6a1532f.mockapi.io/api/v1/dispositivos_IoT')
  .then(response => response.json())
  .then(data => console.log(data));
```

#### POST - Crear nuevo dispositivo
```javascript
fetch('https://698a1772c04d974bc6a1532f.mockapi.io/api/v1/dispositivos_IoT', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    DeviceName: "Robot-001",
    DireccionText: "Moviéndose adelante",
    DireccionCode: "1",
    Date: new Date().toISOString(),
    IClient: "192.168.1.100"
  })
})
.then(response => response.json())
.then(data => console.log(data));
```

#### PUT - Actualizar dispositivo
```javascript
fetch('https://698a1772c04d974bc6a1532f.mockapi.io/api/v1/dispositivos_IoT/1', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    DeviceName: "Robot-001-Updated",
    DireccionCode: "2"
  })
})
.then(response => response.json())
.then(data => console.log(data));
```

#### DELETE - Eliminar dispositivo
```javascript
fetch('https://698a1772c04d974bc6a1532f.mockapi.io/api/v1/dispositivos_IoT/1', {
  method: 'DELETE'
})
.then(response => response.json())
.then(data => console.log(data));
```

## 📂 Estructura del Código

### index.html
- Estructura HTML5 semántica
- Bootstrap 5.3 para componentes
- Bootstrap Icons para iconografía
- Google Fonts (Orbitron y Rajdhani)
- Modal para agregar/editar dispositivos
- Sistema de notificaciones toast

### styles.css
- Variables CSS personalizadas
- Animaciones keyframes
- Gradientes y efectos visuales
- Grid system responsive
- Temas de color por dirección
- Media queries para responsive

### app.js
- Configuración de API
- Operaciones CRUD con async/await
- Manejo de eventos
- Renderizado dinámico
- Sistema de búsqueda y filtrado
- Utilidades y helpers

## 🎯 Funciones Principales

### Gestión de Dispositivos
```javascript
loadDevices()          // Cargar todos los dispositivos
createDevice(data)     // Crear nuevo dispositivo
updateDevice(id, data) // Actualizar dispositivo existente
deleteDevice(id)       // Eliminar dispositivo
```

### UI y Renderizado
```javascript
renderDevices(devices) // Renderizar tarjetas de dispositivos
updateStats(devices)   // Actualizar estadísticas del dashboard
showToast(msg, type)   // Mostrar notificación
updateDirectionPreview() // Actualizar preview de dirección en modal
```

### Búsqueda y Filtrado
```javascript
handleSearch(e)        // Manejar búsqueda en tiempo real
handleFilter(e)        // Manejar filtrado por dirección
```

## 🛠️ Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| HTML5 | - | Estructura |
| CSS3 | - | Estilos y animaciones |
| JavaScript | ES6+ | Lógica de aplicación |
| Bootstrap | 5.3 | Framework CSS |
| Bootstrap Icons | 1.11 | Iconografía |
| Google Fonts | - | Tipografía |
| Fetch API | - | Peticiones HTTP |
| MockAPI | - | API REST de prueba |

## 📱 Responsive Design

La aplicación está optimizada para:
- 📱 Móviles (320px - 767px)
- 📱 Tablets (768px - 1023px)
- 💻 Laptops (1024px - 1439px)
- 🖥️ Desktops (1440px+)

## 🎨 Paleta de Colores

```css
--primary-cyan: #00f5ff      /* Cyan brillante */
--primary-blue: #0066ff      /* Azul primario */
--dark-bg: #0a0e27          /* Fondo oscuro */
--darker-bg: #050816        /* Fondo más oscuro */
--card-bg: #1a1f3a          /* Fondo de tarjetas */
--accent-purple: #9333ea    /* Púrpura de acento */
--accent-pink: #ec4899      /* Rosa de acento */
```

## 🐛 Solución de Problemas

### La aplicación no carga datos
- Verificar conexión a internet
- Comprobar que la URL de la API es correcta
- Revisar la consola del navegador para errores

### Estilos no se aplican
- Asegurar que `styles.css` está en la misma carpeta que `index.html`
- Limpiar caché del navegador (Ctrl + Shift + R)

### JavaScript no funciona
- Verificar que `app.js` está en la misma carpeta
- Comprobar la consola para errores de JavaScript
- Asegurar que el navegador soporta ES6+

## 📈 Futuras Mejoras

- [ ] Autenticación de usuarios
- [ ] Paginación de dispositivos
- [ ] Exportar datos a CSV/JSON
- [ ] Gráficos de estadísticas
- [ ] Modo oscuro/claro
- [ ] PWA (Progressive Web App)
- [ ] WebSocket para actualizaciones en tiempo real
- [ ] Historial de cambios por dispositivo

## 👨‍💻 Autor

**Tu Nombre**
- GitHub: [@tu-usuario](https://github.com/tu-usuario)
- Email: tu-email@example.com

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 🙏 Agradecimientos

- Bootstrap Team por el framework
- Google Fonts por las tipografías
- Bootstrap Icons por los iconos
- MockAPI por el servicio de API de prueba

---

<div align="center">

**⭐ Si te gustó este proyecto, dale una estrella en GitHub ⭐**

Hecho con ❤️ y ☕

</div>