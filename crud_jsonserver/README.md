# 📚 CRUD de Clientes - Sin Express (Solo JavaScript)

Este proyecto es un sistema completo de gestión de clientes (CRUD) construido con **JavaScript puro**, **HTML** y **CSS (Tailwind)**. Los datos se leen desde un archivo `clientes.json` usando `fetch()` y se guardan en **localStorage** del navegador (y opcionalmente en el archivo JSON usando un servidor simple).

## 🎯 ¿Qué es un CRUD?

**CRUD** significa:
- **C**reate (Crear) - Agregar nuevos clientes
- **R**ead (Leer) - Ver la lista de clientes
- **U**pdate (Actualizar) - Modificar clientes existentes
- **D**elete (Eliminar) - Borrar clientes

## ⚠️ Importante: Limitaciones del Navegador

**JavaScript en el navegador NO puede escribir directamente en archivos del sistema** por razones de seguridad. Por eso este proyecto usa dos estrategias:

1. **localStorage**: Guarda los datos en el navegador (siempre funciona)
2. **Servidor simple**: Opcionalmente guarda en `clientes.json` (requiere servidor)

## 📋 Requisitos Previos

- **Node.js** (versión 14 o superior) - [Descargar aquí](https://nodejs.org/)
- Un editor de código (VS Code, Sublime Text, etc.)
- Un navegador web moderno

## 🚀 Instalación y Uso

### Opción 1: Sin Servidor (Solo localStorage)

1. Abre `public/index.html` directamente en tu navegador
2. Los datos se guardarán en **localStorage** del navegador
3. **Ventaja**: No necesitas instalar nada ni correr servidor
4. **Desventaja**: Los datos solo están en ese navegador

### Opción 2: Con Servidor Simple (Guarda en JSON)

1. **Iniciar el servidor simple:**
   ```bash
   npm start
   ```
   O:
   ```bash
   node server-simple.js
   ```

2. **Abrir en el navegador:**
   ```
   http://localhost:3000
   ```

3. **Ventaja**: Los datos se guardan en `clientes.json` (persisten)
4. **Desventaja**: Necesitas correr el servidor

---

## 📖 Explicación Paso a Paso del Código

### 🗂️ Estructura del Proyecto

```
crud_jsonserver/
│
├── server-simple.js    # Servidor simple SIN Express (opcional)
├── package.json        # Configuración del proyecto
├── clientes.json       # Archivo JSON con los datos (en public/)
├── README.md          # Este archivo
│
└── public/            # Archivos del frontend
    ├── index.html     # Estructura HTML
    ├── app.js         # Lógica JavaScript del CRUD
    └── clientes.json  # Archivo JSON (se lee con fetch)
```

---

## 🔧 Parte 1: El Frontend (app.js) - SIN SERVIDOR

Todo el CRUD funciona directamente en JavaScript sin necesidad de un servidor.

### ¿Cómo Funciona?

1. **Al cargar la página**: Intenta leer `clientes.json` con `fetch()`
2. **Si no puede leerlo**: Carga desde `localStorage`
3. **Al crear/actualizar/eliminar**: Guarda en `localStorage` (y opcionalmente en archivo si hay servidor)

### Conceptos Clave:

#### 1. **fetch() - Leer el Archivo JSON**

```javascript
async function cargarClientes() {
    try {
        // Intentar leer el archivo JSON
        const respuesta = await fetch('./clientes.json');
        
        if (respuesta.ok) {
            // Si se puede leer, convertir a objeto JavaScript
            const datos = await respuesta.json();
            clientes = Array.isArray(datos) ? datos : [];
        } else {
            // Si no se puede leer, cargar desde localStorage
            cargarDesdeLocalStorage();
        }
    } catch (error) {
        // Si hay error, usar localStorage
        cargarDesdeLocalStorage();
    }
}
```

**¿Qué hace?**
- `fetch('./clientes.json')` intenta leer el archivo JSON
- Si el archivo está en la carpeta `public/`, el navegador puede leerlo
- Si no está disponible, usa `localStorage` como respaldo

#### 2. **localStorage - Almacenamiento en el Navegador**

```javascript
// Guardar datos
localStorage.setItem('clientes_data', JSON.stringify(clientes));

// Leer datos
const datos = JSON.parse(localStorage.getItem('clientes_data'));
```

**¿Qué es localStorage?**
- Es un almacenamiento que el navegador proporciona
- Los datos persisten aunque cierres el navegador
- Solo está disponible en ese navegador específico
- Puede almacenar hasta ~5-10MB de datos

**Ventajas:**
- ✅ Funciona sin servidor
- ✅ Los datos persisten
- ✅ Muy rápido

**Desventajas:**
- ❌ Solo funciona en ese navegador
- ❌ No se puede compartir entre dispositivos
- ❌ Se puede borrar si limpias los datos del navegador

#### 3. **Operaciones CRUD Directas**

##### **CREAR Cliente**

```javascript
function crearCliente(clienteData) {
    // Generar nuevo ID
    const nuevoId = clientes.length > 0 
        ? Math.max(...clientes.map(c => c.id)) + 1 
        : 1;
    
    // Crear el cliente
    const nuevoCliente = {
        id: nuevoId,
        nombre: clienteData.nombre,
        email: clienteData.email,
        // ...
    };
    
    // Agregar al array en memoria
    clientes.push(nuevoCliente);
    
    // Guardar en localStorage
    guardarEnLocalStorage();
    
    // Intentar guardar en archivo (si hay servidor)
    guardarEnArchivo();
}
```

**Flujo:**
1. Crea el objeto cliente
2. Lo agrega al array `clientes` (en memoria)
3. Guarda en `localStorage`
4. Intenta guardar en archivo (si el servidor está disponible)

##### **LEER Clientes**

```javascript
function cargarClientes() {
    // Intenta leer desde JSON
    // Si falla, lee desde localStorage
    // Muestra en la tabla
    mostrarClientes(clientes);
}
```

##### **ACTUALIZAR Cliente**

```javascript
function actualizarCliente(id, clienteData) {
    // Buscar el cliente por ID
    const indice = clientes.findIndex(c => c.id === id);
    
    // Actualizar los datos
    clientes[indice] = {
        id: id,
        nombre: clienteData.nombre,
        // ...
    };
    
    // Guardar cambios
    guardarEnLocalStorage();
    guardarEnArchivo();
}
```

##### **ELIMINAR Cliente**

```javascript
function eliminarCliente(id) {
    // Buscar el índice
    const indice = clientes.findIndex(c => c.id === id);
    
    // Eliminar del array
    clientes.splice(indice, 1);
    
    // Guardar cambios
    guardarEnLocalStorage();
    guardarEnArchivo();
}
```

##### **BUSCAR Cliente**

```javascript
function buscarClientePorId(id) {
    return clientes.find(c => c.id === id);
}
```

---

## 🔧 Parte 2: Servidor Simple (Opcional)

Si quieres que los datos se guarden en el archivo `clientes.json` físico, puedes usar el servidor simple.

### ¿Qué hace el servidor simple?

1. **Sirve archivos estáticos**: HTML, CSS, JS desde la carpeta `public`
2. **Permite guardar en JSON**: Tiene un endpoint `/api/guardar` que escribe en `clientes.json`

### Código del Servidor Simple

```javascript
const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    // Si es POST a /api/guardar
    if (req.url === '/api/guardar' && req.method === 'POST') {
        let body = '';
        
        // Leer los datos
        req.on('data', chunk => {
            body += chunk.toString();
        });
        
        req.on('end', () => {
            const clientes = JSON.parse(body);
            // Guardar en clientes.json
            fs.writeFileSync('clientes.json', JSON.stringify(clientes, null, 2));
            res.end(JSON.stringify({ success: true }));
        });
    }
    
    // Servir archivos estáticos
    // ...
});
```

**Ventajas:**
- ✅ No usa Express (más ligero)
- ✅ Los datos se guardan en archivo físico
- ✅ Puedes compartir el archivo JSON

**Desventajas:**
- ❌ Necesitas correr el servidor
- ❌ Solo tiene un endpoint (guardar)

---

## 🔄 Flujo Completo de una Operación

### Ejemplo: Crear un Cliente (SIN servidor)

1. **Usuario llena el formulario** y hace clic en "Guardar Cliente"

2. **JavaScript intercepta el submit:**
   ```javascript
   document.getElementById('clienteForm').addEventListener('submit', ...)
   ```

3. **Se ejecuta crearCliente():**
   ```javascript
   // Crea el objeto cliente
   const nuevoCliente = { id: 1, nombre: 'Juan', ... };
   
   // Agrega al array en memoria
   clientes.push(nuevoCliente);
   
   // Guarda en localStorage
   localStorage.setItem('clientes_data', JSON.stringify(clientes));
   ```

4. **Se actualiza la tabla:**
   ```javascript
   mostrarClientes(clientes);
   ```

5. **¡Listo!** El cliente está guardado en `localStorage`

### Ejemplo: Crear un Cliente (CON servidor)

1-3. Igual que arriba

4. **Intenta guardar en archivo:**
   ```javascript
   fetch('http://localhost:3000/api/guardar', {
       method: 'POST',
       body: JSON.stringify(clientes)
   });
   ```

5. **El servidor recibe y guarda:**
   ```javascript
   fs.writeFileSync('clientes.json', JSON.stringify(clientes));
   ```

---

## 📝 Estructura del Archivo clientes.json

El archivo `clientes.json` tiene esta estructura:

```json
[
  {
    "id": 1,
    "nombre": "Juan Pérez",
    "email": "juan@example.com",
    "telefono": "123456789",
    "direccion": "Calle Principal 123"
  },
  {
    "id": 2,
    "nombre": "María García",
    "email": "maria@example.com",
    "telefono": "987654321",
    "direccion": "Avenida Secundaria 456"
  }
]
```

---

## 🎓 Conceptos que Aprendiste

### 1. **fetch() API**

```javascript
// Leer un archivo JSON
fetch('./clientes.json')
  .then(res => res.json())
  .then(data => console.log(data));
```

- Función nativa del navegador para hacer peticiones HTTP
- Puede leer archivos locales si están en la misma carpeta
- Retorna una Promesa

### 2. **localStorage**

```javascript
// Guardar
localStorage.setItem('clave', JSON.stringify(datos));

// Leer
const datos = JSON.parse(localStorage.getItem('clave'));

// Eliminar
localStorage.removeItem('clave');

// Limpiar todo
localStorage.clear();
```

- Almacenamiento persistente en el navegador
- Solo guarda strings, por eso usamos `JSON.stringify/parse`
- Límite de ~5-10MB

### 3. **Manipulación de Arrays**

```javascript
// Buscar
clientes.find(c => c.id === 5)

// Buscar índice
clientes.findIndex(c => c.id === 5)

// Eliminar
clientes.splice(indice, 1)

// Agregar
clientes.push(nuevoCliente)

// Obtener máximo ID
Math.max(...clientes.map(c => c.id))
```

### 4. **DOM Manipulation**

```javascript
// Obtener elemento
document.getElementById('nombre')

// Cambiar valor
element.value = 'Nuevo valor'

// Cambiar texto
element.textContent = 'Nuevo texto'

// Agregar clase
element.classList.add('hidden')

// Crear elemento
const fila = document.createElement('tr')
```

---

## 🧪 Pruebas

### Probar sin Servidor

1. Abre `public/index.html` directamente
2. Crea algunos clientes
3. Abre las herramientas de desarrollador (F12)
4. Ve a la pestaña "Application" → "Local Storage"
5. Verás la clave `clientes_data` con tus datos

### Probar con Servidor

1. Ejecuta `npm start`
2. Abre `http://localhost:3000`
3. Crea algunos clientes
4. Verifica que `clientes.json` se actualiza

---

## 🚨 Solución de Problemas

### No se cargan los clientes

- Verifica que `clientes.json` esté en la carpeta `public/`
- Abre la consola del navegador (F12) y revisa errores
- Si usas servidor, verifica que esté corriendo

### Los cambios no se guardan

- Si usas solo localStorage: Verifica en "Application" → "Local Storage"
- Si usas servidor: Verifica que el servidor esté corriendo
- Revisa la consola del navegador para errores

### Error CORS

- Si abres el HTML directamente (file://), algunos navegadores bloquean fetch()
- Solución: Usa el servidor simple o un servidor local

---

## 🎯 Diferencias: Con vs Sin Servidor

| Característica | Sin Servidor | Con Servidor Simple |
|---------------|-------------|---------------------|
| Instalación | No necesaria | `npm start` |
| Guardado | localStorage | localStorage + JSON |
| Persistencia | Solo en ese navegador | Archivo físico |
| Compartir datos | No | Sí (compartir JSON) |
| Complejidad | Muy simple | Simple |

---

## 📚 Recursos Adicionales

- [MDN - fetch() API](https://developer.mozilla.org/es/docs/Web/API/Fetch_API)
- [MDN - localStorage](https://developer.mozilla.org/es/docs/Web/API/Window/localStorage)
- [JavaScript.info - Async/Await](https://es.javascript.info/async-await)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

## ✅ Resumen

Has aprendido a crear un CRUD completo **sin usar Express**:

- ✅ Leer archivo JSON con `fetch()`
- ✅ Guardar en `localStorage`
- ✅ Operaciones CRUD directas en JavaScript
- ✅ Manipulación del DOM
- ✅ Servidor simple opcional (sin Express)

**Lo más importante:** Entendiste que el navegador no puede escribir directamente en archivos, por eso usamos `localStorage` como solución principal.

¡Felicidades! 🎉 Ahora puedes crear aplicaciones web sin necesidad de frameworks complejos.
