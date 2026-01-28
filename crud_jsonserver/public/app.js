// ============================================
// CRUD DE CLIENTES - SIN SERVIDOR EXPRESS
// ============================================
// Este archivo maneja todas las operaciones CRUD
// usando fetch() para leer el archivo JSON y localStorage para guardar

// ============================================
// CONFIGURACIÓN
// ============================================
// Ruta al archivo JSON (debe estar en la carpeta public)
const CLIENTES_JSON = './clientes.json';

// Clave para guardar en localStorage
const STORAGE_KEY = 'clientes_data';

// ============================================
// VARIABLES GLOBALES
// ============================================
let editandoCliente = false;
let clientes = []; // Array que mantiene los clientes en memoria

// ============================================
// FUNCIÓN: Cargar clientes desde JSON o localStorage
// ============================================
// Primero intenta cargar desde el archivo JSON con fetch()
// Si falla, carga desde localStorage
async function cargarClientes() {
    try {
        console.log('Intentando cargar clientes desde clientes.json...');
        
        // Intentar cargar desde el archivo JSON
        const respuesta = await fetch(CLIENTES_JSON);
        
        if (respuesta.ok) {
            // Si el archivo existe y se puede leer
            const datos = await respuesta.json();
            clientes = Array.isArray(datos) ? datos : [];
            console.log('Clientes cargados desde clientes.json:', clientes);
            
            // Guardar también en localStorage como respaldo
            guardarEnLocalStorage();
        } else {
            // Si no se puede leer el archivo, intentar desde localStorage
            console.log('No se pudo leer clientes.json, cargando desde localStorage...');
            cargarDesdeLocalStorage();
        }
    } catch (error) {
        console.log('Error al leer clientes.json:', error);
        console.log('Cargando desde localStorage...');
        cargarDesdeLocalStorage();
    }
    
    // Mostrar los clientes en la tabla
    mostrarClientes(clientes);
}

// ============================================
// FUNCIÓN: Cargar desde localStorage
// ============================================
function cargarDesdeLocalStorage() {
    try {
        const datosGuardados = localStorage.getItem(STORAGE_KEY);
        if (datosGuardados) {
            clientes = JSON.parse(datosGuardados);
            console.log('Clientes cargados desde localStorage:', clientes);
        } else {
            clientes = [];
            console.log('No hay datos guardados, iniciando con array vacío');
        }
    } catch (error) {
        console.error('Error al cargar desde localStorage:', error);
        clientes = [];
    }
}

// ============================================
// FUNCIÓN: Guardar en localStorage
// ============================================
function guardarEnLocalStorage() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(clientes));
        console.log('Datos guardados en localStorage');
    } catch (error) {
        console.error('Error al guardar en localStorage:', error);
    }
}

// ============================================
// FUNCIÓN: Guardar en archivo JSON (requiere servidor simple)
// ============================================
// Esta función intenta guardar en el archivo físico usando un servidor simple
async function guardarEnArchivo() {
    try {
        // Intentar guardar usando el servidor simple (si está disponible)
        const respuesta = await fetch('http://localhost:3000/api/guardar', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(clientes)
        });
        
        if (respuesta.ok) {
            console.log('Datos guardados en clientes.json');
            return true;
        } else {
            console.log('Servidor no disponible, solo guardando en localStorage');
            return false;
        }
    } catch (error) {
        console.log('No se pudo guardar en archivo (servidor no disponible):', error);
        console.log('Los datos se guardaron en localStorage');
        return false;
    }
}

// ============================================
// FUNCIÓN: Mostrar clientes en la tabla
// ============================================
function mostrarClientes(clientesArray) {
    const tbody = document.getElementById('clientesBody');
    const tabla = document.getElementById('clientesTable');
    const mensajeVacio = document.getElementById('emptyMessage');
    
    // Limpiar el contenido anterior
    tbody.innerHTML = '';
    
    if (clientesArray.length === 0) {
        // Si no hay clientes, mostrar el mensaje vacío
        tabla.classList.add('hidden');
        mensajeVacio.classList.remove('hidden');
    } else {
        // Si hay clientes, mostrar la tabla
        tabla.classList.remove('hidden');
        mensajeVacio.classList.add('hidden');
        
        // Crear una fila (tr) por cada cliente
        clientesArray.forEach(cliente => {
            const fila = document.createElement('tr');
            fila.className = 'hover:bg-gray-50 fade-in';
            
            // Crear las celdas (td) con los datos del cliente
            fila.innerHTML = `
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ${cliente.id}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    ${cliente.nombre}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ${cliente.email}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ${cliente.telefono || '-'}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ${cliente.direccion || '-'}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button 
                        onclick="editarCliente(${cliente.id})" 
                        class="text-blue-600 hover:text-blue-900 mr-3"
                    >
                        Editar
                    </button>
                    <button 
                        onclick="eliminarCliente(${cliente.id})" 
                        class="text-red-600 hover:text-red-900"
                    >
                        Eliminar
                    </button>
                </td>
            `;
            
            // Agregar la fila al cuerpo de la tabla
            tbody.appendChild(fila);
        });
    }
}

// ============================================
// FUNCIÓN: Buscar un cliente por ID
// ============================================
function buscarClientePorId(id) {
    return clientes.find(c => c.id === id);
}

// ============================================
// FUNCIÓN: Crear un nuevo cliente
// ============================================
function crearCliente(clienteData) {
    try {
        console.log('Creando cliente:', clienteData);
        
        // Validar campos requeridos
        if (!clienteData.nombre || !clienteData.email) {
            throw new Error('Nombre y email son requeridos');
        }
        
        // Generar un nuevo ID
        const nuevoId = clientes.length > 0 
            ? Math.max(...clientes.map(c => c.id)) + 1 
            : 1;
        
        // Crear el nuevo cliente
        const nuevoCliente = {
            id: nuevoId,
            nombre: clienteData.nombre.trim(),
            email: clienteData.email.trim(),
            telefono: clienteData.telefono ? clienteData.telefono.trim() : '',
            direccion: clienteData.direccion ? clienteData.direccion.trim() : ''
        };
        
        // Agregar al array
        clientes.push(nuevoCliente);
        
        // Guardar en localStorage
        guardarEnLocalStorage();
        
        // Intentar guardar en archivo (si el servidor está disponible)
        guardarEnArchivo();
        
        // Mostrar los clientes actualizados
        mostrarClientes(clientes);
        
        // Limpiar el formulario
        limpiarFormulario();
        
        alert('Cliente creado exitosamente');
        
    } catch (error) {
        console.error('Error:', error);
        alert('Error al crear el cliente: ' + error.message);
    }
}

// ============================================
// FUNCIÓN: Actualizar un cliente existente
// ============================================
function actualizarCliente(id, clienteData) {
    try {
        console.log(`Actualizando cliente ${id}:`, clienteData);
        
        // Validar campos requeridos
        if (!clienteData.nombre || !clienteData.email) {
            throw new Error('Nombre y email son requeridos');
        }
        
        // Buscar el cliente
        const indice = clientes.findIndex(c => c.id === id);
        
        if (indice === -1) {
            throw new Error('Cliente no encontrado');
        }
        
        // Actualizar el cliente
        clientes[indice] = {
            id: id,
            nombre: clienteData.nombre.trim(),
            email: clienteData.email.trim(),
            telefono: clienteData.telefono ? clienteData.telefono.trim() : '',
            direccion: clienteData.direccion ? clienteData.direccion.trim() : ''
        };
        
        // Guardar en localStorage
        guardarEnLocalStorage();
        
        // Intentar guardar en archivo
        guardarEnArchivo();
        
        // Mostrar los clientes actualizados
        mostrarClientes(clientes);
        
        // Salir del modo edición
        cancelarEdicion();
        
        alert('Cliente actualizado exitosamente');
        
    } catch (error) {
        console.error('Error:', error);
        alert('Error al actualizar el cliente: ' + error.message);
    }
}

// ============================================
// FUNCIÓN: Eliminar un cliente
// ============================================
function eliminarCliente(id) {
    // Confirmar antes de eliminar
    if (!confirm(`¿Estás seguro de que quieres eliminar el cliente con ID ${id}?`)) {
        return;
    }
    
    try {
        console.log(`Eliminando cliente ${id}`);
        
        // Buscar el cliente
        const indice = clientes.findIndex(c => c.id === id);
        
        if (indice === -1) {
            throw new Error('Cliente no encontrado');
        }
        
        // Eliminar del array
        clientes.splice(indice, 1);
        
        // Guardar en localStorage
        guardarEnLocalStorage();
        
        // Intentar guardar en archivo
        guardarEnArchivo();
        
        // Mostrar los clientes actualizados
        mostrarClientes(clientes);
        
        alert('Cliente eliminado exitosamente');
        
    } catch (error) {
        console.error('Error:', error);
        alert('Error al eliminar el cliente: ' + error.message);
    }
}

// ============================================
// FUNCIÓN: Editar un cliente
// ============================================
function editarCliente(id) {
    try {
        console.log(`Editando cliente ${id}`);
        
        // Buscar el cliente
        const cliente = buscarClientePorId(id);
        
        if (!cliente) {
            throw new Error('Cliente no encontrado');
        }
        
        // Llenar el formulario con los datos del cliente
        document.getElementById('clienteId').value = cliente.id;
        document.getElementById('nombre').value = cliente.nombre;
        document.getElementById('email').value = cliente.email;
        document.getElementById('telefono').value = cliente.telefono || '';
        document.getElementById('direccion').value = cliente.direccion || '';
        
        // Cambiar el modo a edición
        editandoCliente = true;
        document.getElementById('formTitle').textContent = 'Editar Cliente';
        document.getElementById('submitBtn').textContent = 'Actualizar Cliente';
        document.getElementById('cancelBtn').classList.remove('hidden');
        
        // Hacer scroll al formulario
        document.querySelector('form').scrollIntoView({ behavior: 'smooth' });
        
    } catch (error) {
        console.error('Error:', error);
        alert('Error al cargar el cliente: ' + error.message);
    }
}

// ============================================
// FUNCIÓN: Cancelar edición
// ============================================
function cancelarEdicion() {
    editandoCliente = false;
    limpiarFormulario();
    document.getElementById('formTitle').textContent = 'Agregar Nuevo Cliente';
    document.getElementById('submitBtn').textContent = 'Guardar Cliente';
    document.getElementById('cancelBtn').classList.add('hidden');
}

// ============================================
// FUNCIÓN: Limpiar formulario
// ============================================
function limpiarFormulario() {
    document.getElementById('clienteForm').reset();
    document.getElementById('clienteId').value = '';
}

// ============================================
// MANEJADOR DEL FORMULARIO
// ============================================
// Cuando se envía el formulario, crear o actualizar el cliente
document.getElementById('clienteForm').addEventListener('submit', (e) => {
    // Prevenir el comportamiento por defecto (recargar la página)
    e.preventDefault();
    
    // Obtener los valores del formulario
    const clienteData = {
        nombre: document.getElementById('nombre').value.trim(),
        email: document.getElementById('email').value.trim(),
        telefono: document.getElementById('telefono').value.trim(),
        direccion: document.getElementById('direccion').value.trim()
    };
    
    // Validar campos requeridos
    if (!clienteData.nombre || !clienteData.email) {
        alert('Por favor, completa los campos requeridos (Nombre y Email)');
        return;
    }
    
    // Obtener el ID si estamos editando
    const id = document.getElementById('clienteId').value;
    
    if (editandoCliente && id) {
        // Si estamos editando, actualizar
        actualizarCliente(parseInt(id), clienteData);
    } else {
        // Si no, crear uno nuevo
        crearCliente(clienteData);
    }
});

// ============================================
// INICIALIZACIÓN
// ============================================
// Cuando la página carga, cargar los clientes
document.addEventListener('DOMContentLoaded', () => {
    console.log('Página cargada, cargando clientes...');
    cargarClientes();
});
