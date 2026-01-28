// ============================================
// SISTEMA DE VENTAS PARA RESTAURANTE
// ============================================

// 1. BASE DE DATOS DE PRODUCTOS (Array de objetos)
// Cada producto tiene: id, nombre, categoria, precio, imagen
const productos = [
    // Entradas
    { id: 1, nombre: "Ensalada César", categoria: "entradas", precio: 8.50, imagen: "🥗" },
    { id: 2, nombre: "Sopa del Día", categoria: "entradas", precio: 6.00, imagen: "🍲" },
    { id: 3, nombre: "Nachos con Queso", categoria: "entradas", precio: 7.50, imagen: "🧀" },
    { id: 4, nombre: "Bruschetta", categoria: "entradas", precio: 9.00, imagen: "🍞" },
    
    // Platos Principales
    { id: 5, nombre: "Pasta Carbonara", categoria: "platos", precio: 15.00, imagen: "🍝" },
    { id: 6, nombre: "Pizza Margherita", categoria: "platos", precio: 12.50, imagen: "🍕" },
    { id: 7, nombre: "Hamburguesa Clásica", categoria: "platos", precio: 11.00, imagen: "🍔" },
    { id: 8, nombre: "Salmón a la Plancha", categoria: "platos", precio: 18.50, imagen: "🐟" },
    { id: 9, nombre: "Pollo a la Parrilla", categoria: "platos", precio: 14.00, imagen: "🍗" },
    { id: 10, nombre: "Tacos Mexicanos", categoria: "platos", precio: 13.50, imagen: "🌮" },
    
    // Bebidas
    { id: 11, nombre: "Coca Cola", categoria: "bebidas", precio: 2.50, imagen: "🥤" },
    { id: 12, nombre: "Agua Mineral", categoria: "bebidas", precio: 2.00, imagen: "💧" },
    { id: 13, nombre: "Jugo de Naranja", categoria: "bebidas", precio: 3.00, imagen: "🍹" },
    { id: 14, nombre: "Cerveza", categoria: "bebidas", precio: 4.50, imagen: "🍺" },
    { id: 15, nombre: "Vino Tinto", categoria: "bebidas", precio: 8.00, imagen: "🍷" },
    
    // Postres
    { id: 16, nombre: "Tarta de Chocolate", categoria: "postres", precio: 6.50, imagen: "🍰" },
    { id: 17, nombre: "Helado de Vainilla", categoria: "postres", precio: 5.00, imagen: "🍨" },
    { id: 18, nombre: "Flan Casero", categoria: "postres", precio: 5.50, imagen: "🍮" },
    { id: 19, nombre: "Brownie con Helado", categoria: "postres", precio: 7.00, imagen: "🧁" }
];

// 2. ESTADO DE LA APLICACIÓN
// Objeto que almacena el estado actual: carrito, categoría activa y cliente seleccionado
const estado = {
    carrito: [], // Array que guarda los productos agregados
    categoriaActiva: "todas", // Categoría que se está mostrando
    clienteSeleccionado: null // Cliente asociado a la venta actual
};

// 3. FUNCIONES DE LOCALSTORAGE PARA CLIENTES
// localStorage es una API del navegador que permite guardar datos localmente

// 3.1 Obtener todos los clientes desde localStorage
function obtenerClientes() {
    const clientesJSON = localStorage.getItem('clientes');
    return clientesJSON ? JSON.parse(clientesJSON) : [];
}

// 3.2 Guardar clientes en localStorage
function guardarClientes(clientes) {
    localStorage.setItem('clientes', JSON.stringify(clientes));
}

// 3.3 Obtener el siguiente ID para un nuevo cliente
function obtenerSiguienteIdCliente() {
    const clientes = obtenerClientes();
    if (clientes.length === 0) return 1;
    const maxId = Math.max(...clientes.map(c => c.id));
    return maxId + 1;
}

// 4. FUNCIONES DE LOCALSTORAGE PARA VENTAS
// Guardar historial de ventas

// 4.1 Obtener todas las ventas desde localStorage
function obtenerVentas() {
    const ventasJSON = localStorage.getItem('ventas');
    return ventasJSON ? JSON.parse(ventasJSON) : [];
}

// 4.2 Guardar una nueva venta en localStorage
function guardarVenta(venta) {
    const ventas = obtenerVentas();
    ventas.push(venta);
    localStorage.setItem('ventas', JSON.stringify(ventas));
}

// 5. FUNCIONES CRUD DE CLIENTES

// 5.1 CREAR - Agregar un nuevo cliente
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

// 5.2 READ - Leer/Obtener un cliente por ID
function obtenerClientePorId(id) {
    const clientes = obtenerClientes();
    return clientes.find(c => c.id === id);
}

// 5.3 UPDATE - Actualizar un cliente existente
function actualizarCliente(id, clienteData) {
    const clientes = obtenerClientes();
    const index = clientes.findIndex(c => c.id === id);
    
    if (index === -1) return null;
    
    clientes[index] = {
        ...clientes[index],
        nombre: clienteData.nombre,
        telefono: clienteData.telefono,
        email: clienteData.email || '',
        direccion: clienteData.direccion || '',
        fechaActualizacion: new Date().toISOString()
    };
    
    guardarClientes(clientes);
    return clientes[index];
}

// 5.4 DELETE - Eliminar un cliente
function eliminarCliente(id) {
    const clientes = obtenerClientes();
    const clientesFiltrados = clientes.filter(c => c.id !== id);
    guardarClientes(clientesFiltrados);
    return true;
}

// 6. FUNCIÓN PARA RENDERIZAR CLIENTES
// Muestra todos los clientes en la interfaz
function renderizarClientes() {
    const clientes = obtenerClientes();
    const contenedor = document.getElementById('clientes-container');
    const selectCliente = document.getElementById('select-cliente');
    
    // Limpiar y actualizar el select
    selectCliente.innerHTML = '<option value="">Seleccionar Cliente...</option>';
    
    if (clientes.length === 0) {
        contenedor.innerHTML = '<p class="text-gray-500 text-center col-span-3 py-8">No hay clientes registrados. Crea uno nuevo para comenzar.</p>';
        return;
    }
    
    // Renderizar tarjetas de clientes
    contenedor.innerHTML = clientes.map(cliente => `
        <div class="cliente-card bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div class="flex justify-between items-start mb-2">
                <div>
                    <h3 class="font-semibold text-lg text-gray-800">${cliente.nombre}</h3>
                    <p class="text-sm text-gray-600">📞 ${cliente.telefono}</p>
                    ${cliente.email ? `<p class="text-sm text-gray-600">✉️ ${cliente.email}</p>` : ''}
                </div>
                <div class="flex gap-1">
                    <button class="editar-cliente-btn text-blue-500 hover:text-blue-700" data-id="${cliente.id}" title="Editar">
                        ✏️
                    </button>
                    <button class="eliminar-cliente-btn text-red-500 hover:text-red-700" data-id="${cliente.id}" title="Eliminar">
                        🗑️
                    </button>
                </div>
            </div>
            ${cliente.direccion ? `<p class="text-xs text-gray-500 mt-2">📍 ${cliente.direccion}</p>` : ''}
            <button class="seleccionar-cliente-btn w-full mt-2 bg-blue-500 text-white py-1 px-3 rounded text-sm hover:bg-blue-600 transition" data-id="${cliente.id}">
                Seleccionar para Venta
            </button>
        </div>
    `).join('');
    
    // Agregar opciones al select
    clientes.forEach(cliente => {
        const option = document.createElement('option');
        option.value = cliente.id;
        option.textContent = `${cliente.nombre} - ${cliente.telefono}`;
        if (estado.clienteSeleccionado && estado.clienteSeleccionado.id === cliente.id) {
            option.selected = true;
        }
        selectCliente.appendChild(option);
    });
    
    // Agregar event listeners
    agregarEventListenersClientes();
}

// 7. FUNCIÓN PARA AGREGAR EVENT LISTENERS A CLIENTES
function agregarEventListenersClientes() {
    // Botones de seleccionar cliente
    document.querySelectorAll('.seleccionar-cliente-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const clienteId = parseInt(e.target.getAttribute('data-id'));
            seleccionarCliente(clienteId);
        });
    });
    
    // Botones de editar
    document.querySelectorAll('.editar-cliente-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const clienteId = parseInt(e.target.getAttribute('data-id'));
            abrirModalEditarCliente(clienteId);
        });
    });
    
    // Botones de eliminar
    document.querySelectorAll('.eliminar-cliente-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const clienteId = parseInt(e.target.getAttribute('data-id'));
            eliminarClienteConfirmacion(clienteId);
        });
    });
}

// 8. FUNCIÓN PARA SELECCIONAR UN CLIENTE
function seleccionarCliente(clienteId) {
    const cliente = obtenerClientePorId(clienteId);
    if (!cliente) return;
    
    estado.clienteSeleccionado = cliente;
    actualizarClienteSeleccionado();
    mostrarNotificacion(`Cliente ${cliente.nombre} seleccionado`, 'success');
}

// 9. FUNCIÓN PARA ACTUALIZAR LA VISTA DEL CLIENTE SELECCIONADO
function actualizarClienteSeleccionado() {
    const selectCliente = document.getElementById('select-cliente');
    const clienteSeleccionadoDiv = document.getElementById('cliente-seleccionado');
    
    if (estado.clienteSeleccionado) {
        selectCliente.value = estado.clienteSeleccionado.id;
        clienteSeleccionadoDiv.textContent = `Cliente: ${estado.clienteSeleccionado.nombre} - ${estado.clienteSeleccionado.telefono}`;
        clienteSeleccionadoDiv.className = 'mt-2 text-sm text-green-600 font-semibold';
    } else {
        selectCliente.value = '';
        clienteSeleccionadoDiv.textContent = 'No hay cliente seleccionado';
        clienteSeleccionadoDiv.className = 'mt-2 text-sm text-gray-500';
    }
}

// 10. FUNCIÓN PARA ABRIR MODAL DE NUEVO CLIENTE
function abrirModalNuevoCliente() {
    document.getElementById('modal-cliente-titulo').textContent = 'Nuevo Cliente';
    document.getElementById('form-cliente').reset();
    document.getElementById('cliente-id').value = '';
    document.getElementById('modal-cliente').classList.remove('hidden');
}

// 11. FUNCIÓN PARA ABRIR MODAL DE EDITAR CLIENTE
function abrirModalEditarCliente(clienteId) {
    const cliente = obtenerClientePorId(clienteId);
    if (!cliente) return;
    
    document.getElementById('modal-cliente-titulo').textContent = 'Editar Cliente';
    document.getElementById('cliente-id').value = cliente.id;
    document.getElementById('cliente-nombre').value = cliente.nombre;
    document.getElementById('cliente-telefono').value = cliente.telefono;
    document.getElementById('cliente-email').value = cliente.email || '';
    document.getElementById('cliente-direccion').value = cliente.direccion || '';
    document.getElementById('modal-cliente').classList.remove('hidden');
}

// 12. FUNCIÓN PARA GUARDAR CLIENTE (Crear o Actualizar)
function guardarCliente(e) {
    e.preventDefault();
    
    const id = document.getElementById('cliente-id').value;
    const clienteData = {
        nombre: document.getElementById('cliente-nombre').value.trim(),
        telefono: document.getElementById('cliente-telefono').value.trim(),
        email: document.getElementById('cliente-email').value.trim(),
        direccion: document.getElementById('cliente-direccion').value.trim()
    };
    
    // Validación básica
    if (!clienteData.nombre || !clienteData.telefono) {
        mostrarNotificacion('Nombre y teléfono son obligatorios', 'warning');
        return;
    }
    
    if (id) {
        // Actualizar cliente existente
        actualizarCliente(parseInt(id), clienteData);
        mostrarNotificacion('Cliente actualizado correctamente', 'success');
    } else {
        // Crear nuevo cliente
        crearCliente(clienteData);
        mostrarNotificacion('Cliente creado correctamente', 'success');
    }
    
    // Cerrar modal y actualizar vista
    document.getElementById('modal-cliente').classList.add('hidden');
    renderizarClientes();
}

// 13. FUNCIÓN PARA ELIMINAR CLIENTE CON CONFIRMACIÓN
function eliminarClienteConfirmacion(clienteId) {
    const cliente = obtenerClientePorId(clienteId);
    if (!cliente) return;
    
    if (confirm(`¿Estás seguro de eliminar al cliente ${cliente.nombre}?`)) {
        eliminarCliente(clienteId);
        
        // Si el cliente eliminado estaba seleccionado, limpiar selección
        if (estado.clienteSeleccionado && estado.clienteSeleccionado.id === clienteId) {
            estado.clienteSeleccionado = null;
            actualizarClienteSeleccionado();
        }
        
        renderizarClientes();
        mostrarNotificacion('Cliente eliminado', 'success');
    }
}

// 14. FUNCIÓN PARA MOSTRAR LISTA DE CLIENTES EN MODAL
function mostrarListaClientesModal() {
    const clientes = obtenerClientes();
    const contenedor = document.getElementById('lista-clientes-modal');
    
    if (clientes.length === 0) {
        contenedor.innerHTML = '<p class="text-gray-500 text-center py-8">No hay clientes registrados</p>';
    } else {
        contenedor.innerHTML = clientes.map(cliente => `
            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div>
                    <p class="font-semibold">${cliente.nombre}</p>
                    <p class="text-sm text-gray-600">${cliente.telefono}</p>
                </div>
                <button class="seleccionar-cliente-modal-btn bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 transition" data-id="${cliente.id}">
                    Seleccionar
                </button>
            </div>
        `).join('');
        
        // Event listeners para seleccionar desde el modal
        document.querySelectorAll('.seleccionar-cliente-modal-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const clienteId = parseInt(e.target.getAttribute('data-id'));
                seleccionarCliente(clienteId);
                document.getElementById('modal-lista-clientes').classList.add('hidden');
            });
        });
    }
    
    document.getElementById('modal-lista-clientes').classList.remove('hidden');
}

// 15. FUNCIÓN PARA FORMATEAR PRECIOS
// Convierte un número a formato de moneda (ej: 10.5 -> "$10.50")
function formatearPrecio(precio) {
    return `$${precio.toFixed(2)}`;
}

// 16. FUNCIÓN PARA RENDERIZAR PRODUCTOS
// Muestra los productos en el contenedor del menú
function renderizarProductos() {
    const contenedor = document.getElementById('menu-container');
    
    // Filtrar productos según la categoría activa
    const productosFiltrados = estado.categoriaActiva === "todas" 
        ? productos 
        : productos.filter(p => p.categoria === estado.categoriaActiva);
    
    // Si no hay productos, mostrar mensaje
    if (productosFiltrados.length === 0) {
        contenedor.innerHTML = '<p class="text-gray-500 text-center col-span-2 py-8">No hay productos en esta categoría</p>';
        return;
    }
    
    // Crear HTML para cada producto
    contenedor.innerHTML = productosFiltrados.map(producto => `
        <div class="producto-card bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div class="text-4xl mb-2 text-center">${producto.imagen}</div>
            <h3 class="font-semibold text-lg text-gray-800 mb-1">${producto.nombre}</h3>
            <p class="text-green-600 font-bold text-xl mb-3">${formatearPrecio(producto.precio)}</p>
            <button 
                class="agregar-carrito-btn w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition"
                data-id="${producto.id}"
            >
                Agregar al Carrito
            </button>
        </div>
    `).join('');
    
    // Agregar event listeners a los botones
    agregarEventListenersProductos();
}

// 17. FUNCIÓN PARA AGREGAR EVENT LISTENERS A PRODUCTOS
// Escucha los clics en los botones "Agregar al Carrito"
function agregarEventListenersProductos() {
    const botones = document.querySelectorAll('.agregar-carrito-btn');
    botones.forEach(boton => {
        boton.addEventListener('click', (e) => {
            const productoId = parseInt(e.target.getAttribute('data-id'));
            agregarAlCarrito(productoId);
        });
    });
}

// 18. FUNCIÓN PARA AGREGAR PRODUCTO AL CARRITO
// Busca el producto y lo agrega al carrito (o incrementa cantidad si ya existe)
function agregarAlCarrito(productoId) {
    // Buscar el producto en la base de datos
    const producto = productos.find(p => p.id === productoId);
    
    if (!producto) return;
    
    // Buscar si el producto ya está en el carrito
    const itemExistente = estado.carrito.find(item => item.id === productoId);
    
    if (itemExistente) {
        // Si ya existe, incrementar la cantidad
        itemExistente.cantidad += 1;
    } else {
        // Si no existe, agregarlo con cantidad 1
        estado.carrito.push({
            ...producto, // Copia todas las propiedades del producto
            cantidad: 1
        });
    }
    
    // Actualizar la vista del carrito
    renderizarCarrito();
    
    // Mostrar notificación visual (opcional)
    mostrarNotificacion(`${producto.nombre} agregado al carrito`);
}

// 19. FUNCIÓN PARA ELIMINAR PRODUCTO DEL CARRITO
// Elimina un producto completamente del carrito
function eliminarDelCarrito(productoId) {
    estado.carrito = estado.carrito.filter(item => item.id !== productoId);
    renderizarCarrito();
}

// 20. FUNCIÓN PARA ACTUALIZAR CANTIDAD
// Aumenta o disminuye la cantidad de un producto en el carrito
function actualizarCantidad(productoId, cambio) {
    const item = estado.carrito.find(item => item.id === productoId);
    
    if (!item) return;
    
    item.cantidad += cambio;
    
    // Si la cantidad llega a 0 o menos, eliminar el producto
    if (item.cantidad <= 0) {
        eliminarDelCarrito(productoId);
    } else {
        renderizarCarrito();
    }
}

// 21. FUNCIÓN PARA RENDERIZAR EL CARRITO
// Muestra todos los productos en el carrito y calcula los totales
function renderizarCarrito() {
    const contenedor = document.getElementById('carrito-items');
    
    if (estado.carrito.length === 0) {
        contenedor.innerHTML = '<p class="text-gray-500 text-center py-8">El carrito está vacío</p>';
        actualizarTotales();
        return;
    }
    
    // Crear HTML para cada item del carrito
    contenedor.innerHTML = estado.carrito.map(item => `
        <div class="carrito-item bg-gray-50 rounded-lg p-3 mb-2 border border-gray-200">
            <div class="flex items-center justify-between mb-2">
                <div class="flex items-center gap-2">
                    <span class="text-2xl">${item.imagen}</span>
                    <div>
                        <p class="font-semibold text-sm">${item.nombre}</p>
                        <p class="text-green-600 font-bold">${formatearPrecio(item.precio)}</p>
                    </div>
                </div>
                <button 
                    class="eliminar-item-btn text-red-500 hover:text-red-700 text-xl"
                    data-id="${item.id}"
                    title="Eliminar"
                >
                    ×
                </button>
            </div>
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                    <button 
                        class="cantidad-btn bg-gray-200 hover:bg-gray-300 w-8 h-8 rounded"
                        data-id="${item.id}"
                        data-cambio="-1"
                    >
                        −
                    </button>
                    <span class="font-semibold w-8 text-center">${item.cantidad}</span>
                    <button 
                        class="cantidad-btn bg-gray-200 hover:bg-gray-300 w-8 h-8 rounded"
                        data-id="${item.id}"
                        data-cambio="1"
                    >
                        +
                    </button>
                </div>
                <span class="font-bold text-gray-800">
                    ${formatearPrecio(item.precio * item.cantidad)}
                </span>
            </div>
        </div>
    `).join('');
    
    // Agregar event listeners a los botones del carrito
    agregarEventListenersCarrito();
    
    // Actualizar los totales
    actualizarTotales();
}

// 22. FUNCIÓN PARA AGREGAR EVENT LISTENERS AL CARRITO
// Escucha los clics en los botones del carrito (eliminar, cantidad)
function agregarEventListenersCarrito() {
    // Botones de eliminar
    document.querySelectorAll('.eliminar-item-btn').forEach(boton => {
        boton.addEventListener('click', (e) => {
            const productoId = parseInt(e.target.getAttribute('data-id'));
            eliminarDelCarrito(productoId);
        });
    });
    
    // Botones de cantidad
    document.querySelectorAll('.cantidad-btn').forEach(boton => {
        boton.addEventListener('click', (e) => {
            const productoId = parseInt(e.target.getAttribute('data-id'));
            const cambio = parseInt(e.target.getAttribute('data-cambio'));
            actualizarCantidad(productoId, cambio);
        });
    });
}

// 23. FUNCIÓN PARA CALCULAR Y ACTUALIZAR TOTALES
// Calcula subtotal, IVA y total, y los muestra en la interfaz
function actualizarTotales() {
    // Calcular subtotal (suma de todos los items)
    const subtotal = estado.carrito.reduce((suma, item) => {
        return suma + (item.precio * item.cantidad);
    }, 0);
    
    // Calcular IVA (16% del subtotal)
    const iva = subtotal * 0.16;
    
    // Calcular total (subtotal + IVA)
    const total = subtotal + iva;
    
    // Actualizar los elementos HTML
    document.getElementById('subtotal').textContent = formatearPrecio(subtotal);
    document.getElementById('iva').textContent = formatearPrecio(iva);
    document.getElementById('total').textContent = formatearPrecio(total);
}

// 24. FUNCIÓN PARA LIMPIAR EL CARRITO
// Vacía completamente el carrito
function limpiarCarrito() {
    if (estado.carrito.length === 0) {
        mostrarNotificacion('El carrito ya está vacío', 'warning');
        return;
    }
    
    if (confirm('¿Estás seguro de limpiar el carrito?')) {
        estado.carrito = [];
        renderizarCarrito();
        mostrarNotificacion('Carrito limpiado', 'success');
    }
}

// 25. FUNCIÓN PARA FINALIZAR LA VENTA
// Muestra un modal de confirmación y procesa la venta
function finalizarVenta() {
    if (estado.carrito.length === 0) {
        mostrarNotificacion('El carrito está vacío', 'warning');
        return;
    }
    
    // Validar que haya un cliente seleccionado
    if (!estado.clienteSeleccionado) {
        if (!confirm('No hay cliente seleccionado. ¿Deseas continuar sin cliente?')) {
            return;
        }
    }
    
    // Calcular totales
    const subtotal = estado.carrito.reduce((suma, item) => suma + (item.precio * item.cantidad), 0);
    const iva = subtotal * 0.16;
    const total = subtotal + iva;
    
    // Crear resumen de la venta
    const resumen = estado.carrito.map(item => 
        `${item.cantidad}x ${item.nombre} - ${formatearPrecio(item.precio * item.cantidad)}`
    ).join('<br>');
    
    // Información del cliente
    const infoCliente = estado.clienteSeleccionado 
        ? `<div class="mb-3 p-2 bg-blue-50 rounded">
            <p class="font-semibold text-sm">Cliente:</p>
            <p class="text-sm">${estado.clienteSeleccionado.nombre} - ${estado.clienteSeleccionado.telefono}</p>
           </div>`
        : '<div class="mb-3 p-2 bg-yellow-50 rounded"><p class="text-sm text-yellow-700">⚠️ Venta sin cliente asociado</p></div>';
    
    // Mostrar modal
    const modal = document.getElementById('modal');
    const modalContent = document.getElementById('modal-content');
    
    modalContent.innerHTML = `
        <div class="mb-4">
            ${infoCliente}
            <h4 class="font-semibold mb-2">Resumen de la venta:</h4>
            <div class="text-sm text-gray-600 mb-4">${resumen}</div>
            <div class="border-t pt-2">
                <div class="flex justify-between mb-1">
                    <span>Subtotal:</span>
                    <span>${formatearPrecio(subtotal)}</span>
                </div>
                <div class="flex justify-between mb-1">
                    <span>IVA (16%):</span>
                    <span>${formatearPrecio(iva)}</span>
                </div>
                <div class="flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span class="text-green-600">${formatearPrecio(total)}</span>
                </div>
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
}

// 26. FUNCIÓN PARA CONFIRMAR LA VENTA
// Procesa la venta, la guarda en localStorage y limpia el carrito
function confirmarVenta() {
    // Calcular totales
    const subtotal = estado.carrito.reduce((suma, item) => suma + (item.precio * item.cantidad), 0);
    const iva = subtotal * 0.16;
    const total = subtotal + iva;
    
    // Crear objeto de venta
    const venta = {
        id: Date.now(), // ID único basado en timestamp
        fecha: new Date().toISOString(),
        cliente: estado.clienteSeleccionado ? {
            id: estado.clienteSeleccionado.id,
            nombre: estado.clienteSeleccionado.nombre,
            telefono: estado.clienteSeleccionado.telefono
        } : null,
        items: estado.carrito.map(item => ({
            id: item.id,
            nombre: item.nombre,
            precio: item.precio,
            cantidad: item.cantidad,
            subtotal: item.precio * item.cantidad
        })),
        subtotal: subtotal,
        iva: iva,
        total: total
    };
    
    // Guardar venta en localStorage
    guardarVenta(venta);
    
    // Mostrar notificación
    const mensajeCliente = estado.clienteSeleccionado 
        ? ` para ${estado.clienteSeleccionado.nombre}`
        : '';
    mostrarNotificacion(`Venta completada${mensajeCliente} por ${formatearPrecio(total)}`, 'success');
    
    // Limpiar carrito y cliente seleccionado
    estado.carrito = [];
    estado.clienteSeleccionado = null;
    renderizarCarrito();
    actualizarClienteSeleccionado();
    
    // Cerrar modal
    document.getElementById('modal').classList.add('hidden');
}

// 27. FUNCIÓN PARA MOSTRAR NOTIFICACIONES
// Muestra mensajes temporales al usuario
function mostrarNotificacion(mensaje, tipo = 'success') {
    // Crear elemento de notificación
    const notificacion = document.createElement('div');
    notificacion.className = `fixed top-4 right-4 px-6 py-4 rounded-lg shadow-lg z-50 ${
        tipo === 'success' ? 'bg-green-500' : 'bg-yellow-500'
    } text-white font-semibold`;
    notificacion.textContent = mensaje;
    
    document.body.appendChild(notificacion);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notificacion.style.opacity = '0';
        notificacion.style.transition = 'opacity 0.3s';
        setTimeout(() => {
            document.body.removeChild(notificacion);
        }, 300);
    }, 3000);
}

// 28. FUNCIÓN PARA FILTRAR POR CATEGORÍA
// Cambia la categoría activa y vuelve a renderizar los productos
function filtrarPorCategoria(categoria) {
    estado.categoriaActiva = categoria;
    
    // Actualizar estilos de los botones
    document.querySelectorAll('.categoria-btn').forEach(btn => {
        if (btn.getAttribute('data-categoria') === categoria) {
            btn.className = 'categoria-btn px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition';
        } else {
            btn.className = 'categoria-btn px-4 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 transition';
        }
    });
    
    renderizarProductos();
}

// 29. INICIALIZACIÓN DE EVENT LISTENERS
// Configura todos los event listeners cuando se carga la página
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
    
    // Botones del modal de venta
    document.getElementById('btn-confirmar').addEventListener('click', confirmarVenta);
    document.getElementById('btn-cancelar').addEventListener('click', () => {
        document.getElementById('modal').classList.add('hidden');
    });
    
    // Cerrar modal de venta al hacer clic fuera
    document.getElementById('modal').addEventListener('click', (e) => {
        if (e.target.id === 'modal') {
            document.getElementById('modal').classList.add('hidden');
        }
    });
    
    // Event listeners de clientes
    document.getElementById('btn-nuevo-cliente').addEventListener('click', abrirModalNuevoCliente);
    document.getElementById('btn-gestionar-clientes').addEventListener('click', mostrarListaClientesModal);
    document.getElementById('btn-cerrar-lista-clientes').addEventListener('click', () => {
        document.getElementById('modal-lista-clientes').classList.add('hidden');
    });
    
    // Select de cliente
    document.getElementById('select-cliente').addEventListener('change', (e) => {
        const clienteId = e.target.value;
        if (clienteId) {
            seleccionarCliente(parseInt(clienteId));
        } else {
            estado.clienteSeleccionado = null;
            actualizarClienteSeleccionado();
        }
    });
    
    // Formulario de cliente
    document.getElementById('form-cliente').addEventListener('submit', guardarCliente);
    document.getElementById('btn-cancelar-cliente').addEventListener('click', () => {
        document.getElementById('modal-cliente').classList.add('hidden');
    });
    
    // Cerrar modal de cliente al hacer clic fuera
    document.getElementById('modal-cliente').addEventListener('click', (e) => {
        if (e.target.id === 'modal-cliente') {
            document.getElementById('modal-cliente').classList.add('hidden');
        }
    });
}

// 30. FUNCIÓN DE INICIALIZACIÓN
// Se ejecuta cuando la página carga completamente
function inicializar() {
    renderizarProductos();
    renderizarCarrito();
    renderizarClientes();
    actualizarClienteSeleccionado();
    inicializarEventListeners();
}

// 19. EJECUTAR CUANDO EL DOM ESTÉ LISTO
// Espera a que el HTML esté completamente cargado antes de ejecutar
document.addEventListener('DOMContentLoaded', inicializar);

