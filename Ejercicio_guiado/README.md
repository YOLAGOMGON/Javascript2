# 📋 Gestión de Tareas - Ejercicio Guiado JavaScript

Aplicación web de gestión de tareas construida con JavaScript Vanilla (ES6+), implementando conceptos modernos de JavaScript, manipulación del DOM, eventos, persistencia de datos y asincronía.

## 🎯 Características Implementadas

### Día 1 - Fundamentos
- ✅ **Estructura HTML semántica** con formulario y contenedor de tareas
- ✅ **Clase Task** con identificador único, título, estado y fecha de creación
- ✅ **TaskManager con Closures** para encapsulación del estado
- ✅ **Manipulación del DOM** dinámica y eficiente
- ✅ **Manejo de eventos** con delegación de eventos

### Día 2 - Persistencia y Asincronía
- ✅ **LocalStorage** para persistencia de tareas
- ✅ **SessionStorage** para contador de sesión
- ✅ **Cookies** para preferencias de usuario (nombre y último acceso)
- ✅ **Asincronía** con Promesas y async/await
- ✅ **Validaciones y manejo de errores** completo

### Plus
- ✅ **Bootstrap 5** para diseño responsive
- ✅ **SweetAlert2** para alertas interactivas
- ✅ **Animate.css** para animaciones
- ✅ **Modularización** del código en múltiples archivos
- ✅ **Interfaz amigable e intuitiva**

## 📁 Estructura del Proyecto

```
Ejercicio_guiado/
├── index.html          # Estructura HTML principal
├── styles.css          # Estilos personalizados
├── README.md          # Documentación
└── js/
    ├── Task.js        # Clase Task (modelo de datos)
    ├── TaskManager.js # Gestor de tareas con closures
    ├── StorageManager.js # Gestor de almacenamiento (LocalStorage, SessionStorage, Cookies)
    ├── DOMManager.js  # Gestor de manipulación del DOM
    └── App.js         # Aplicación principal (orquestador)
```

## 🚀 Uso

1. Abre `index.html` en un navegador moderno
2. La aplicación cargará automáticamente las tareas guardadas
3. Agrega nuevas tareas usando el formulario
4. Marca tareas como completadas usando el checkbox
5. Elimina tareas usando el botón de eliminar
6. Filtra tareas por estado (Todas, Pendientes, Completadas)

## 🛠 Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos personalizados
- **JavaScript ES6+** - Lógica de la aplicación
- **Bootstrap 5.3.2** - Framework CSS
- **SweetAlert2** - Alertas interactivas
- **Animate.css 4.1.1** - Animaciones

## 📚 Conceptos Implementados

### Clases (ES6)
- Clase `Task` que representa una tarea con métodos para serialización y validación

### Closures
- `TaskManager` utiliza closures para encapsular el estado privado de las tareas

### Asincronía
- Uso de `async/await` y `Promesas` para operaciones de guardado
- Simulación de retardo para demostrar asincronía

### Persistencia
- **LocalStorage**: Guarda las tareas permanentemente
- **SessionStorage**: Contador de tareas creadas en la sesión
- **Cookies**: Preferencias del usuario (nombre y último acceso)

### Manipulación del DOM
- Creación dinámica de elementos
- Delegación de eventos
- Actualización reactiva de la interfaz

### Validaciones
- Validación de tareas vacías
- Manejo de errores de almacenamiento
- Mensajes claros al usuario

## 🎨 Características de la Interfaz

- Diseño responsive con Bootstrap
- Animaciones suaves con Animate.css
- Alertas interactivas con SweetAlert2
- Indicador de guardado visual
- Contador de tareas en tiempo real
- Estadísticas de sesión
- Filtros de tareas

## 📝 Notas Técnicas

- El código está completamente modularizado
- No se utilizan variables globales (excepto la instancia de App)
- El estado está encapsulado mediante closures
- Las operaciones de guardado son asíncronas
- Se implementa debounce para evitar guardados excesivos
- Prevención de XSS mediante escape de HTML

## 🔒 Seguridad

- Escape de HTML para prevenir XSS
- Validación de entrada del usuario
- Manejo seguro de cookies
- Validación de datos antes de guardar

## 📖 Licencia

Este proyecto es un ejercicio educativo.

