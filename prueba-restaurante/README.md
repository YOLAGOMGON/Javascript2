# 🍽️ Sistema de Ventas para Restaurante

Un sistema completo de ventas para restaurante desarrollado con **HTML**, **CSS (Tailwind)** y **JavaScript puro**. Este proyecto te enseñará paso a paso cómo crear una aplicación funcional desde cero.

## 📋 Tabla de Contenidos

1. [Descripción del Proyecto](#descripción-del-proyecto)
2. [Estructura del Proyecto](#estructura-del-proyecto)
3. [Cómo Usar el Proyecto](#cómo-usar-el-proyecto)
4. [Explicación Paso a Paso del Código](#explicación-paso-a-paso-del-código)
5. [Sistema de Clientes y localStorage](#sistema-de-clientes-y-localstorage)
6. [Conceptos de JavaScript Aprendidos](#conceptos-de-javascript-aprendidos)
7. [Próximos Pasos y Mejoras](#próximos-pasos-y-mejoras)

---

## 📖 Descripción del Proyecto

Este sistema permite:
- ✅ Visualizar el menú del restaurante por categorías
- ✅ Agregar productos al carrito de compras
- ✅ Modificar cantidades de productos
- ✅ Calcular totales automáticamente (subtotal, IVA, total)
- ✅ **Gestión completa de clientes (CRUD)**
- ✅ **Asociar clientes a las ventas**
- ✅ **Persistencia de datos con localStorage**
- ✅ **Historial de ventas guardado**
- ✅ Finalizar ventas con confirmación
- ✅ Interfaz moderna y responsive

---

## 📁 Estructura del Proyecto

```
prueba-restaurante/
│
├── index.html      # Estructura HTML de la aplicación
├── app.js          # Lógica JavaScript principal
├── styles.css      # Estilos CSS personalizados
└── README.md       # Este archivo
```

---

## 🚀 Cómo Usar el Proyecto

### Opción 1: Abrir directamente en el navegador

1. Descarga o clona este proyecto
2. Abre el archivo `index.html` en tu navegador web
3. ¡Listo! El sistema está funcionando

### Opción 2: Usar un servidor local (recomendado)

Si quieres probar con un servidor local:

**Con Python:**
```bash
# Python 3
python -m http.server 8000

# Luego abre: http://localhost:8000
```

**Con Node.js (http-server):**
```bash
npx http-server
```

**Con VS Code:**
- Instala la extensión "Live Server"
- Haz clic derecho en `index.html` → "Open with Live Server"

---

## 📚 Explicación Paso a Paso del Código

### **PASO 1: Estructura HTML (index.html)**

#### 1.1 Configuración Inicial
```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sistema de Ventas - Restaurante</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="styles.css">
</head>
```

**¿Qué hace esto?**
- Define el documento HTML5
- Configura el idioma en español
- Incluye Tailwind CSS desde CDN (no necesitas instalarlo)
- Vincula nuestro archivo CSS personalizado

#### 1.2 Estructura Principal
El HTML está dividido en tres secciones principales:

1. **Header**: Título de la aplicación
2. **Menú de Productos**: Muestra los productos disponibles
3. **Carrito de Compras**: Muestra los productos seleccionados y totales

#### 1.3 Elementos Clave del HTML

- `id="menu-container"`: Contenedor donde se mostrarán los productos dinámicamente
- `id="carrito-items"`: Contenedor del carrito de compras
- `id="subtotal"`, `id="iva"`, `id="total"`: Elementos que mostrarán los cálculos
- `id="modal"`: Modal de confirmación de venta

**¿Por qué usar IDs?**
Los IDs nos permiten acceder a estos elementos desde JavaScript usando `document.getElementById()`.

---

### **PASO 2: Base de Datos de Productos (app.js)**

#### 2.1 Array de Productos
```javascript
const productos = [
    { id: 1, nombre: "Ensalada César", categoria: "entradas", precio: 8.50, imagen: "🥗" },
    // ... más productos
];
```

**Conceptos aprendidos:**
- **Array**: Lista ordenada de elementos
- **Objeto**: Estructura de datos con propiedades (id, nombre, categoria, etc.)
- **const**: Variable que no puede cambiar (constante)

**Estructura de un producto:**
- `id`: Identificador único
- `nombre`: Nombre del producto
- `categoria`: Categoría para filtrar (entradas, platos, bebidas, postres)
- `precio`: Precio en dólares
- `imagen`: Emoji que representa el producto

---

### **PASO 3: Estado de la Aplicación**

```javascript
const estado = {
    carrito: [],
    categoriaActiva: "todas"
};
```

**¿Qué es el estado?**
El estado es un objeto que guarda la información actual de la aplicación:
- `carrito`: Array que contiene los productos que el usuario ha agregado
- `categoriaActiva`: La categoría de productos que se está mostrando

**¿Por qué es importante?**
Toda la lógica de la aplicación se basa en modificar este estado y luego actualizar la vista.

---

### **PASO 4: Función para Formatear Precios**

```javascript
function formatearPrecio(precio) {
    return `$${precio.toFixed(2)}`;
}
```

**Explicación:**
- `function`: Define una función (bloque de código reutilizable)
- `precio.toFixed(2)`: Convierte el número a 2 decimales (ej: 10.5 → "10.50")
- `` `$${...}` ``: Template literal (permite insertar variables en strings)

**Ejemplo:**
```javascript
formatearPrecio(10.5)  // Retorna: "$10.50"
formatearPrecio(8)     // Retorna: "$8.00"
```

---

### **PASO 5: Renderizar Productos**

```javascript
function renderizarProductos() {
    const contenedor = document.getElementById('menu-container');
    // ... código de filtrado y creación de HTML
}
```

**¿Qué hace esta función?**
1. Obtiene el contenedor del menú del HTML
2. Filtra los productos según la categoría activa
3. Crea el HTML para cada producto
4. Inserta el HTML en el contenedor

**Conceptos importantes:**

**Filtrado:**
```javascript
const productosFiltrados = estado.categoriaActiva === "todas" 
    ? productos 
    : productos.filter(p => p.categoria === estado.categoriaActiva);
```

- **Operador ternario** (`? :`): If-else en una línea
- **`.filter()`**: Método de array que crea un nuevo array con elementos que cumplen una condición

**Creación de HTML dinámico:**
```javascript
contenedor.innerHTML = productosFiltrados.map(producto => `
    <div class="...">
        <h3>${producto.nombre}</h3>
        <p>${formatearPrecio(producto.precio)}</p>
        <button data-id="${producto.id}">Agregar</button>
    </div>
`).join('');
```

- **`.map()`**: Transforma cada elemento del array
- **Template literals**: Permiten crear strings con variables
- **`.join('')`**: Une todos los strings del array en uno solo
- **`data-id`**: Atributo personalizado para identificar el producto

---

### **PASO 6: Agregar al Carrito**

```javascript
function agregarAlCarrito(productoId) {
    const producto = productos.find(p => p.id === productoId);
    
    const itemExistente = estado.carrito.find(item => item.id === productoId);
    
    if (itemExistente) {
        itemExistente.cantidad += 1;
    } else {
        estado.carrito.push({
            ...producto,
            cantidad: 1
        });
    }
    
    renderizarCarrito();
}
```

**Explicación paso a paso:**

1. **Buscar el producto:**
   ```javascript
   const producto = productos.find(p => p.id === productoId);
   ```
   - `.find()`: Busca el primer elemento que cumple la condición

2. **Verificar si ya existe en el carrito:**
   ```javascript
   const itemExistente = estado.carrito.find(item => item.id === productoId);
   ```

3. **Lógica condicional:**
   - Si existe: incrementar cantidad
   - Si no existe: agregar nuevo item con cantidad 1

4. **Spread operator (`...`):**
   ```javascript
   {...producto, cantidad: 1}
   ```
   - Copia todas las propiedades del producto y agrega `cantidad: 1`

5. **Actualizar vista:**
   ```javascript
   renderizarCarrito();
   ```

---

### **PASO 7: Renderizar Carrito**

```javascript
function renderizarCarrito() {
    const contenedor = document.getElementById('carrito-items');
    
    if (estado.carrito.length === 0) {
        contenedor.innerHTML = '<p>El carrito está vacío</p>';
        return;
    }
    
    contenedor.innerHTML = estado.carrito.map(item => `
        <div>
            <p>${item.nombre}</p>
            <p>Cantidad: ${item.cantidad}</p>
            <p>Total: ${formatearPrecio(item.precio * item.cantidad)}</p>
        </div>
    `).join('');
    
    actualizarTotales();
}
```

**Conceptos:**
- **`.length`**: Propiedad que indica cuántos elementos tiene un array
- **Condicional if**: Verifica si el carrito está vacío
- **Cálculo de total por item**: `item.precio * item.cantidad`

---

### **PASO 8: Calcular Totales**

```javascript
function actualizarTotales() {
    const subtotal = estado.carrito.reduce((suma, item) => {
        return suma + (item.precio * item.cantidad);
    }, 0);
    
    const iva = subtotal * 0.16;
    const total = subtotal + iva;
    
    document.getElementById('subtotal').textContent = formatearPrecio(subtotal);
    document.getElementById('iva').textContent = formatearPrecio(iva);
    document.getElementById('total').textContent = formatearPrecio(total);
}
```

**Concepto clave: `.reduce()`**

El método `.reduce()` es muy poderoso. Suma todos los valores:

```javascript
array.reduce((acumulador, elemento) => {
    return acumulador + elemento.valor;
}, valorInicial);
```

**Ejemplo paso a paso:**
```javascript
// Carrito: [{precio: 10, cantidad: 2}, {precio: 5, cantidad: 3}]

// Iteración 1: suma = 0, item = {precio: 10, cantidad: 2}
// Retorna: 0 + (10 * 2) = 20

// Iteración 2: suma = 20, item = {precio: 5, cantidad: 3}
// Retorna: 20 + (5 * 3) = 35

// Resultado final: 35
```

**Actualizar el DOM:**
```javascript
document.getElementById('subtotal').textContent = formatearPrecio(subtotal);
```
- `getElementById()`: Obtiene un elemento del HTML
- `.textContent`: Cambia el texto del elemento

---

### **PASO 9: Event Listeners (Eventos)**

Los event listeners permiten que JavaScript reaccione a acciones del usuario.

#### 9.1 Agregar Event Listeners a Productos

```javascript
function agregarEventListenersProductos() {
    const botones = document.querySelectorAll('.agregar-carrito-btn');
    botones.forEach(boton => {
        boton.addEventListener('click', (e) => {
            const productoId = parseInt(e.target.getAttribute('data-id'));
            agregarAlCarrito(productoId);
        });
    });
}
```

**Explicación:**
- `querySelectorAll()`: Selecciona todos los elementos con esa clase
- `forEach()`: Ejecuta una función para cada elemento
- `addEventListener('click', ...)`: Escucha el evento de clic
- `e.target`: El elemento que disparó el evento
- `getAttribute('data-id')`: Obtiene el valor del atributo data-id
- `parseInt()`: Convierte string a número

#### 9.2 Inicializar Todos los Event Listeners

```javascript
function inicializarEventListeners() {
    // Botones de categoría
    document.querySelectorAll('.categoria-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const categoria = e.target.getAttribute('data-categoria');
            filtrarPorCategoria(categoria);
        });
    });
    
    // Botón limpiar carrito
    document.getElementById('btn-limpiar').addEventListener('click', limpiarCarrito);
    
    // Botón finalizar venta
    document.getElementById('btn-finalizar').addEventListener('click', finalizarVenta);
}
```

---

### **PASO 10: Finalizar Venta**

```javascript
function finalizarVenta() {
    if (estado.carrito.length === 0) {
        mostrarNotificacion('El carrito está vacío', 'warning');
        return;
    }
    
    // Calcular totales
    const subtotal = estado.carrito.reduce(...);
    const iva = subtotal * 0.16;
    const total = subtotal + iva;
    
    // Mostrar modal
    document.getElementById('modal').classList.remove('hidden');
}
```

**Conceptos:**
- **Validación**: Verificar que el carrito no esté vacío
- **`classList.remove('hidden')`**: Remueve la clase CSS "hidden" para mostrar el modal
- **Early return**: Si el carrito está vacío, salir de la función inmediatamente

---

### **PASO 11: Inicialización**

```javascript
function inicializar() {
    renderizarProductos();
    renderizarCarrito();
    inicializarEventListeners();
}

document.addEventListener('DOMContentLoaded', inicializar);
```

**¿Por qué `DOMContentLoaded`?**
Este evento se dispara cuando el HTML está completamente cargado. Es importante esperar a que el HTML esté listo antes de ejecutar JavaScript que manipula elementos del DOM.

**Flujo de inicialización:**
1. Renderizar productos en el menú
2. Renderizar carrito (vacío inicialmente)
3. Configurar todos los event listeners

---

## 👥 Sistema de Clientes y localStorage

### **¿Qué es localStorage?**

`localStorage` es una API del navegador que permite guardar datos en el navegador del usuario de forma persistente. Los datos se mantienen incluso después de cerrar el navegador.

**Características importantes:**
- Los datos se guardan como strings (texto)
- Tiene un límite de ~5-10MB por dominio
- Los datos persisten entre sesiones
- Solo se puede acceder desde el mismo dominio

### **Operaciones Básicas de localStorage**

```javascript
// Guardar datos
localStorage.setItem('clave', 'valor');

// Obtener datos
const valor = localStorage.getItem('clave');

// Eliminar datos
localStorage.removeItem('clave');

// Limpiar todo
localStorage.clear();
```

**⚠️ Importante:** localStorage solo guarda strings. Para guardar objetos o arrays, necesitamos usar `JSON.stringify()` y `JSON.parse()`:

```javascript
// Guardar un objeto
const cliente = { id: 1, nombre: "Juan" };
localStorage.setItem('cliente', JSON.stringify(cliente));

// Obtener un objeto
const clienteGuardado = JSON.parse(localStorage.getItem('cliente'));
```

---

### **PASO 1: Funciones de localStorage para Clientes**

#### 1.1 Obtener Clientes
```javascript
function obtenerClientes() {
    const clientesJSON = localStorage.getItem('clientes');
    return clientesJSON ? JSON.parse(clientesJSON) : [];
}
```

**Explicación:**
- `localStorage.getItem('clientes')`: Intenta obtener el string guardado
- Si existe, lo convierte de JSON a objeto con `JSON.parse()`
- Si no existe, retorna un array vacío `[]`

#### 1.2 Guardar Clientes
```javascript
function guardarClientes(clientes) {
    localStorage.setItem('clientes', JSON.stringify(clientes));
}
```

**Explicación:**
- `JSON.stringify(clientes)`: Convierte el array de objetos a string JSON
- `localStorage.setItem()`: Guarda el string en localStorage

---

### **PASO 2: CRUD de Clientes**

CRUD significa: **C**reate (Crear), **R**ead (Leer), **U**pdate (Actualizar), **D**elete (Eliminar)

#### 2.1 CREATE - Crear Cliente

```javascript
function crearCliente(clienteData) {
    const clientes = obtenerClientes();
    const nuevoCliente = {
        id: obtenerSiguienteIdCliente(),
        nombre: clienteData.nombre,
        telefono: clienteData.telefono,
        email: clienteData.email || '',
        direccion: clienteData.direccion || '',
        fechaCreacion: new Date().toISOString()
    };
    clientes.push(nuevoCliente);
    guardarClientes(clientes);
    return nuevoCliente;
}
```

**Conceptos:**
- **Generación de ID**: Cada cliente necesita un ID único
- **Valores por defecto**: `clienteData.email || ''` - Si no hay email, usa string vacío
- **Fecha**: `new Date().toISOString()` - Fecha actual en formato estándar
- **`.push()`**: Agrega el nuevo cliente al array
- **Guardar**: Después de modificar, guardamos en localStorage

#### 2.2 READ - Leer Cliente

```javascript
function obtenerClientePorId(id) {
    const clientes = obtenerClientes();
    return clientes.find(c => c.id === id);
}
```

**Conceptos:**
- **`.find()`**: Busca el primer elemento que cumple la condición
- Retorna `undefined` si no encuentra nada

#### 2.3 UPDATE - Actualizar Cliente

```javascript
function actualizarCliente(id, clienteData) {
    const clientes = obtenerClientes();
    const index = clientes.findIndex(c => c.id === id);
    
    if (index === -1) return null;
    
    clientes[index] = {
        ...clientes[index],  // Spread operator - mantiene propiedades existentes
        nombre: clienteData.nombre,
        telefono: clienteData.telefono,
        // ... más propiedades
    };
    
    guardarClientes(clientes);
    return clientes[index];
}
```

**Conceptos:**
- **`.findIndex()`**: Encuentra la posición del elemento en el array
- **Spread operator (`...`)**: Copia todas las propiedades del objeto
- **Actualización**: Modificamos el objeto en su posición y guardamos

#### 2.4 DELETE - Eliminar Cliente

```javascript
function eliminarCliente(id) {
    const clientes = obtenerClientes();
    const clientesFiltrados = clientes.filter(c => c.id !== id);
    guardarClientes(clientesFiltrados);
    return true;
}
```

**Conceptos:**
- **`.filter()`**: Crea un nuevo array sin el elemento que queremos eliminar
- **Inmutabilidad**: No modificamos el array original, creamos uno nuevo

---

### **PASO 3: Renderizar Clientes en la Interfaz**

```javascript
function renderizarClientes() {
    const clientes = obtenerClientes();
    const contenedor = document.getElementById('clientes-container');
    
    if (clientes.length === 0) {
        contenedor.innerHTML = '<p>No hay clientes registrados</p>';
        return;
    }
    
    contenedor.innerHTML = clientes.map(cliente => `
        <div class="cliente-card">
            <h3>${cliente.nombre}</h3>
            <p>${cliente.telefono}</p>
            <button data-id="${cliente.id}">Editar</button>
            <button data-id="${cliente.id}">Eliminar</button>
        </div>
    `).join('');
    
    agregarEventListenersClientes();
}
```

**Flujo:**
1. Obtener clientes de localStorage
2. Verificar si hay clientes
3. Crear HTML para cada cliente
4. Insertar HTML en el contenedor
5. Agregar event listeners a los botones

---

### **PASO 4: Asociar Cliente a Venta**

#### 4.1 Seleccionar Cliente

```javascript
function seleccionarCliente(clienteId) {
    const cliente = obtenerClientePorId(clienteId);
    if (!cliente) return;
    
    estado.clienteSeleccionado = cliente;
    actualizarClienteSeleccionado();
}
```

**Conceptos:**
- Guardamos el cliente seleccionado en el estado
- Actualizamos la vista para mostrar el cliente seleccionado

#### 4.2 Actualizar Vista del Cliente Seleccionado

```javascript
function actualizarClienteSeleccionado() {
    const selectCliente = document.getElementById('select-cliente');
    const clienteSeleccionadoDiv = document.getElementById('cliente-seleccionado');
    
    if (estado.clienteSeleccionado) {
        selectCliente.value = estado.clienteSeleccionado.id;
        clienteSeleccionadoDiv.textContent = `Cliente: ${estado.clienteSeleccionado.nombre}`;
    } else {
        selectCliente.value = '';
        clienteSeleccionadoDiv.textContent = 'No hay cliente seleccionado';
    }
}
```

---

### **PASO 5: Guardar Venta con Cliente**

#### 5.1 Estructura de una Venta

```javascript
const venta = {
    id: Date.now(),  // ID único basado en timestamp
    fecha: new Date().toISOString(),
    cliente: {
        id: cliente.id,
        nombre: cliente.nombre,
        telefono: cliente.telefono
    },
    items: [
        { id: 1, nombre: "Pizza", precio: 12.50, cantidad: 2, subtotal: 25.00 }
    ],
    subtotal: 25.00,
    iva: 4.00,
    total: 29.00
};
```

**¿Por qué guardar datos del cliente en la venta?**
- Si el cliente se elimina después, la venta mantiene su información
- Historial completo de ventas
- Reportes y estadísticas

#### 5.2 Función para Guardar Venta

```javascript
function guardarVenta(venta) {
    const ventas = obtenerVentas();
    ventas.push(venta);
    localStorage.setItem('ventas', JSON.stringify(ventas));
}
```

**Flujo completo de una venta:**
1. Usuario selecciona productos → se agregan al carrito
2. Usuario selecciona un cliente (opcional)
3. Usuario hace clic en "Finalizar Venta"
4. Se muestra modal de confirmación con cliente asociado
5. Usuario confirma → se crea objeto `venta`
6. Se guarda en localStorage
7. Se limpia el carrito y cliente seleccionado

---

### **PASO 6: Modales para Gestión de Clientes**

#### 6.1 Modal de Crear/Editar Cliente

```html
<div id="modal-cliente" class="hidden">
    <form id="form-cliente">
        <input type="hidden" id="cliente-id">
        <input type="text" id="cliente-nombre" required>
        <input type="tel" id="cliente-telefono" required>
        <input type="email" id="cliente-email">
        <textarea id="cliente-direccion"></textarea>
        <button type="submit">Guardar</button>
    </form>
</div>
```

**Funcionalidad:**
- Mismo modal para crear y editar
- Si hay `cliente-id`, es edición
- Si no hay `cliente-id`, es creación nueva

#### 6.2 Manejo del Formulario

```javascript
document.getElementById('form-cliente').addEventListener('submit', (e) => {
    e.preventDefault();  // Evita que la página se recargue
    
    const id = document.getElementById('cliente-id').value;
    const clienteData = {
        nombre: document.getElementById('cliente-nombre').value.trim(),
        telefono: document.getElementById('cliente-telefono').value.trim(),
        // ...
    };
    
    if (id) {
        actualizarCliente(parseInt(id), clienteData);
    } else {
        crearCliente(clienteData);
    }
    
    renderizarClientes();
    document.getElementById('modal-cliente').classList.add('hidden');
});
```

**Conceptos:**
- **`e.preventDefault()`**: Evita el comportamiento por defecto del formulario
- **`.trim()`**: Elimina espacios al inicio y final
- **Validación**: Verificar que los campos requeridos no estén vacíos

---

### **PASO 7: Integración Completa**

#### Flujo de Trabajo con Clientes:

```
1. Usuario abre la aplicación
   ↓
2. Se cargan clientes desde localStorage
   ↓
3. Usuario puede:
   - Crear nuevo cliente
   - Editar cliente existente
   - Eliminar cliente
   - Seleccionar cliente para venta
   ↓
4. Usuario agrega productos al carrito
   ↓
5. Usuario selecciona cliente (opcional)
   ↓
6. Usuario finaliza venta
   ↓
7. Se guarda venta con cliente asociado en localStorage
   ↓
8. Se limpia carrito y selección
```

---

### **Conceptos Clave Aprendidos**

#### **1. localStorage API**
- `setItem()`: Guardar datos
- `getItem()`: Obtener datos
- `removeItem()`: Eliminar datos
- `clear()`: Limpiar todo

#### **2. JSON**
- `JSON.stringify()`: Objeto/Array → String
- `JSON.parse()`: String → Objeto/Array

#### **3. CRUD Operations**
- **Create**: Agregar nuevos registros
- **Read**: Obtener/leer registros
- **Update**: Modificar registros existentes
- **Delete**: Eliminar registros

#### **4. Gestión de Estado**
- Mantener datos sincronizados entre localStorage y la interfaz
- Actualizar vista cuando cambian los datos

#### **5. Validación de Datos**
- Verificar campos requeridos
- Validar formatos (email, teléfono)
- Manejar casos edge (cliente no encontrado, etc.)

---

### **Ejercicios Prácticos con Clientes**

#### **Ejercicio 1: Agregar Validación de Email**
Modifica el formulario para validar que el email tenga formato correcto.

#### **Ejercicio 2: Búsqueda de Clientes**
Agrega un campo de búsqueda que filtre clientes por nombre o teléfono.

#### **Ejercicio 3: Estadísticas de Clientes**
Crea una función que muestre:
- Total de clientes
- Cliente con más ventas
- Total de ventas por cliente

#### **Ejercicio 4: Exportar Datos**
Crea un botón que exporte todos los clientes a un archivo JSON.

#### **Ejercicio 5: Historial de Ventas**
Crea una sección que muestre todas las ventas guardadas con su cliente asociado.

---

### **Ventajas de localStorage**

✅ **Persistencia**: Los datos se mantienen entre sesiones
✅ **Rápido**: Acceso inmediato sin servidor
✅ **Simple**: No requiere configuración
✅ **Gratis**: No necesita base de datos externa

### **Limitaciones de localStorage**

❌ **Solo strings**: Necesita JSON.stringify/parse
❌ **Límite de tamaño**: ~5-10MB máximo
❌ **Solo mismo dominio**: No se comparte entre sitios
❌ **No es seguro**: No usar para datos sensibles
❌ **Solo navegador**: No funciona en otros dispositivos

---

## 🎓 Conceptos de JavaScript Aprendidos

### **1. Variables y Constantes**
- `const`: Valor que no cambia
- `let`: Valor que puede cambiar (no usado en este proyecto, pero útil saberlo)

### **2. Funciones**
```javascript
function nombreFuncion(parametro) {
    // código
    return valor;
}
```

### **3. Arrays y Métodos**
- `.map()`: Transforma cada elemento
- `.filter()`: Filtra elementos
- `.find()`: Busca un elemento
- `.reduce()`: Reduce a un solo valor
- `.forEach()`: Ejecuta función para cada elemento
- `.push()`: Agrega elemento al final
- `.length`: Cantidad de elementos

### **4. Objetos**
```javascript
const objeto = {
    propiedad1: valor1,
    propiedad2: valor2
};
```

### **5. Template Literals**
```javascript
`Texto ${variable} más texto`
```

### **6. Spread Operator**
```javascript
{...objeto, nuevaPropiedad: valor}
```

### **7. DOM Manipulation**
- `getElementById()`: Obtener elemento por ID
- `querySelectorAll()`: Obtener elementos por selector
- `.textContent`: Cambiar texto
- `.innerHTML`: Cambiar HTML
- `.classList`: Manipular clases CSS
- `.addEventListener()`: Escuchar eventos

### **8. Eventos**
- `click`: Clic del mouse
- `DOMContentLoaded`: HTML cargado

---

## 🔄 Flujo de la Aplicación

```
1. Usuario abre la página
   ↓
2. Se cargan los productos del menú
   ↓
3. Usuario hace clic en "Agregar al Carrito"
   ↓
4. El producto se agrega al estado.carrito
   ↓
5. Se actualiza la vista del carrito
   ↓
6. Se recalculan los totales
   ↓
7. Usuario puede modificar cantidades o eliminar items
   ↓
8. Usuario hace clic en "Finalizar Venta"
   ↓
9. Se muestra modal de confirmación
   ↓
10. Usuario confirma → Se procesa la venta → Se limpia el carrito
```

---

## 🎨 Tailwind CSS - Conceptos Básicos

Tailwind CSS es un framework de utilidades. En lugar de escribir CSS personalizado, usas clases predefinidas:

- `bg-blue-500`: Fondo azul
- `text-white`: Texto blanco
- `p-4`: Padding de 1rem
- `rounded-lg`: Bordes redondeados
- `hover:bg-blue-600`: Cambio de color al pasar el mouse
- `grid grid-cols-2`: Grid de 2 columnas
- `flex`: Flexbox
- `shadow-md`: Sombra media

**Documentación completa:** https://tailwindcss.com/docs

---

## 🚀 Próximos Pasos y Mejoras

### **Mejoras Sugeridas:**

1. **Persistencia de Datos** ✅ (Implementado para clientes y ventas)
   - ✅ Guardar clientes en `localStorage`
   - ✅ Guardar ventas en `localStorage`
   - Guardar carrito en `localStorage` (para restaurar al recargar)

2. **Base de Datos Real**
   - Conectar con un backend (Node.js, Python, etc.)
   - Guardar ventas en una base de datos

3. **Funcionalidades Adicionales**
   - ✅ Gestión de clientes (CRUD completo)
   - ✅ Asociar clientes a ventas
   - ✅ Historial de ventas guardado
   - Búsqueda de productos
   - Búsqueda de clientes
   - Descuentos y cupones
   - Múltiples mesas/meseros
   - Impresión de tickets
   - Vista de historial de ventas

4. **Mejoras de UI/UX**
   - Animaciones más suaves
   - Modo oscuro
   - Mejores imágenes (en lugar de emojis)
   - Diseño más personalizado

5. **Validaciones**
   - Validar que no se agreguen productos con stock 0
   - Validar datos antes de finalizar venta

---

## 📝 Ejercicios Prácticos

### **Ejercicio 1: Agregar un Producto**
Modifica el array `productos` en `app.js` y agrega un nuevo producto. ¿Se muestra automáticamente?

### **Ejercicio 2: Cambiar el IVA**
Cambia el porcentaje de IVA del 16% al 19%. ¿Dónde necesitas hacer el cambio?

### **Ejercicio 3: Agregar Descuento**
Agrega un campo de descuento que reste un porcentaje del total.

### **Ejercicio 4: Guardar Carrito en localStorage** ✅ (Ya implementado para clientes)
Extiende el sistema para guardar el carrito en localStorage y restaurarlo al recargar la página.

### **Ejercicio 5: Agregar Búsqueda**
Crea un campo de búsqueda que filtre productos por nombre.

---

## 🐛 Solución de Problemas

### **El carrito no se actualiza**
- Verifica que `renderizarCarrito()` se esté llamando después de modificar el estado
- Revisa la consola del navegador (F12) para ver errores

### **Los botones no funcionan**
- Asegúrate de que `inicializarEventListeners()` se ejecute
- Verifica que los selectores CSS sean correctos

### **Los precios no se calculan bien**
- Revisa la función `actualizarTotales()`
- Verifica que los precios en el array `productos` sean números, no strings

---

## 📚 Recursos de Aprendizaje

- **MDN Web Docs**: https://developer.mozilla.org/es/docs/Web/JavaScript
- **JavaScript.info**: https://es.javascript.info/
- **Tailwind CSS**: https://tailwindcss.com/docs
- **W3Schools JavaScript**: https://www.w3schools.com/js/

---

## 📄 Licencia

Este proyecto es educativo y está disponible para uso libre.

---

## 👨‍💻 Autor

Proyecto creado para aprender JavaScript paso a paso.

**¡Disfruta aprendiendo! 🚀**

