// ============================================
// SERVIDOR HTTP CON EXPRESS
// ============================================
// Este archivo crea un servidor web que maneja las peticiones HTTP
// para crear, leer, actualizar y eliminar clientes

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

// Crear la aplicación Express
const app = express();
const PORT = 3000;
const CLIENTES_FILE = path.join(__dirname, 'clientes.json');

// ============================================
// CONFIGURACIÓN MIDDLEWARE
// ============================================
// CORS: Permite que el navegador haga peticiones desde el HTML
app.use(cors());

// body-parser: Convierte el cuerpo de las peticiones a JSON
app.use(bodyParser.json());

// Servir archivos estáticos (HTML, CSS, JS) desde la carpeta public
app.use(express.static('public'));

// ============================================
// FUNCIÓN AUXILIAR: Leer clientes del JSON
// ============================================
function leerClientes() {
    try {
        // Verificar si el archivo existe
        if (!fs.existsSync(CLIENTES_FILE)) {
            // Si no existe, crear uno vacío con un array
            fs.writeFileSync(CLIENTES_FILE, JSON.stringify([], null, 2));
            return [];
        }
        // Leer el archivo y convertir de JSON a objeto JavaScript
        const data = fs.readFileSync(CLIENTES_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error leyendo clientes:', error);
        return [];
    }
}

// ============================================
// FUNCIÓN AUXILIAR: Guardar clientes en JSON
// ============================================
function guardarClientes(clientes) {
    try {
        // Convertir el array de clientes a JSON con formato legible
        fs.writeFileSync(CLIENTES_FILE, JSON.stringify(clientes, null, 2));
        return true;
    } catch (error) {
        console.error('Error guardando clientes:', error);
        return false;
    }
}

// ============================================
// API: GET /api/clientes
// ============================================
// Obtener todos los clientes
app.get('/api/clientes', (req, res) => {
    console.log('GET /api/clientes - Obteniendo todos los clientes');
    const clientes = leerClientes();
    res.json(clientes);
});

// ============================================
// API: GET /api/clientes/:id
// ============================================
// Obtener un cliente por su ID
app.get('/api/clientes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    console.log(`GET /api/clientes/${id} - Buscando cliente con ID ${id}`);
    
    const clientes = leerClientes();
    const cliente = clientes.find(c => c.id === id);
    
    if (cliente) {
        res.json(cliente);
    } else {
        res.status(404).json({ error: 'Cliente no encontrado' });
    }
});

// ============================================
// API: POST /api/clientes
// ============================================
// Crear un nuevo cliente
app.post('/api/clientes', (req, res) => {
    console.log('POST /api/clientes - Creando nuevo cliente');
    console.log('Datos recibidos:', req.body);
    
    const { nombre, email, telefono, direccion } = req.body;
    
    // Validar que los campos requeridos estén presentes
    if (!nombre || !email) {
        return res.status(400).json({ 
            error: 'Nombre y email son requeridos' 
        });
    }
    
    const clientes = leerClientes();
    
    // Generar un nuevo ID (el siguiente número después del último ID)
    const nuevoId = clientes.length > 0 
        ? Math.max(...clientes.map(c => c.id)) + 1 
        : 1;
    
    // Crear el nuevo cliente
    const nuevoCliente = {
        id: nuevoId,
        nombre,
        email,
        telefono: telefono || '',
        direccion: direccion || ''
    };
    
    // Agregar el cliente al array
    clientes.push(nuevoCliente);
    
    // Guardar en el archivo JSON
    if (guardarClientes(clientes)) {
        res.status(201).json(nuevoCliente);
    } else {
        res.status(500).json({ error: 'Error al guardar el cliente' });
    }
});

// ============================================
// API: PUT /api/clientes/:id
// ============================================
// Actualizar un cliente existente
app.put('/api/clientes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    console.log(`PUT /api/clientes/${id} - Actualizando cliente`);
    console.log('Datos recibidos:', req.body);
    
    const { nombre, email, telefono, direccion } = req.body;
    
    // Validar que los campos requeridos estén presentes
    if (!nombre || !email) {
        return res.status(400).json({ 
            error: 'Nombre y email son requeridos' 
        });
    }
    
    const clientes = leerClientes();
    const indice = clientes.findIndex(c => c.id === id);
    
    if (indice === -1) {
        return res.status(404).json({ error: 'Cliente no encontrado' });
    }
    
    // Actualizar el cliente
    clientes[indice] = {
        id: id,
        nombre,
        email,
        telefono: telefono || '',
        direccion: direccion || ''
    };
    
    // Guardar en el archivo JSON
    if (guardarClientes(clientes)) {
        res.json(clientes[indice]);
    } else {
        res.status(500).json({ error: 'Error al actualizar el cliente' });
    }
});

// ============================================
// API: DELETE /api/clientes/:id
// ============================================
// Eliminar un cliente
app.delete('/api/clientes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    console.log(`DELETE /api/clientes/${id} - Eliminando cliente`);
    
    const clientes = leerClientes();
    const indice = clientes.findIndex(c => c.id === id);
    
    if (indice === -1) {
        return res.status(404).json({ error: 'Cliente no encontrado' });
    }
    
    // Eliminar el cliente del array
    clientes.splice(indice, 1);
    
    // Guardar en el archivo JSON
    if (guardarClientes(clientes)) {
        res.json({ message: 'Cliente eliminado correctamente' });
    } else {
        res.status(500).json({ error: 'Error al eliminar el cliente' });
    }
});

// ============================================
// INICIAR EL SERVIDOR
// ============================================
app.listen(PORT, () => {
    console.log('============================================');
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log('============================================');
    console.log('APIs disponibles:');
    console.log(`  GET    http://localhost:${PORT}/api/clientes`);
    console.log(`  GET    http://localhost:${PORT}/api/clientes/:id`);
    console.log(`  POST   http://localhost:${PORT}/api/clientes`);
    console.log(`  PUT    http://localhost:${PORT}/api/clientes/:id`);
    console.log(`  DELETE http://localhost:${PORT}/api/clientes/:id`);
    console.log('============================================');
});

