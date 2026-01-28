// ============================================
// SERVIDOR SIMPLE SIN EXPRESS
// ============================================
// Este servidor solo sirve archivos estáticos y permite
// guardar datos en clientes.json
// NO usa Express, solo Node.js nativo

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 3000;
const CLIENTES_FILE = path.join(__dirname, 'clientes.json');

// ============================================
// FUNCIÓN: Determinar el tipo MIME
// ============================================
function getMimeType(filePath) {
    const ext = path.extname(filePath).toLowerCase();
    const mimeTypes = {
        '.html': 'text/html',
        '.js': 'text/javascript',
        '.css': 'text/css',
        '.json': 'application/json',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.gif': 'image/gif',
        '.svg': 'image/svg+xml'
    };
    return mimeTypes[ext] || 'application/octet-stream';
}

// ============================================
// FUNCIÓN: Servir archivos estáticos
// ============================================
function servirArchivo(req, res, filePath) {
    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('404 - Archivo no encontrado');
            return;
        }
        
        const mimeType = getMimeType(filePath);
        res.writeHead(200, { 'Content-Type': mimeType });
        res.end(data);
    });
}

// ============================================
// FUNCIÓN: Leer clientes del JSON
// ============================================
function leerClientes() {
    try {
        if (!fs.existsSync(CLIENTES_FILE)) {
            fs.writeFileSync(CLIENTES_FILE, JSON.stringify([], null, 2));
            return [];
        }
        const data = fs.readFileSync(CLIENTES_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error leyendo clientes:', error);
        return [];
    }
}

// ============================================
// FUNCIÓN: Guardar clientes en JSON
// ============================================
function guardarClientes(clientes) {
    try {
        fs.writeFileSync(CLIENTES_FILE, JSON.stringify(clientes, null, 2));
        return true;
    } catch (error) {
        console.error('Error guardando clientes:', error);
        return false;
    }
}

// ============================================
// CREAR EL SERVIDOR HTTP
// ============================================
const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    const method = req.method;
    
    console.log(`${method} ${pathname}`);
    
    // ============================================
    // ENDPOINT: Guardar clientes en archivo JSON
    // ============================================
    if (pathname === '/api/guardar' && method === 'POST') {
        let body = '';
        
        // Leer los datos del cuerpo de la petición
        req.on('data', chunk => {
            body += chunk.toString();
        });
        
        req.on('end', () => {
            try {
                const clientes = JSON.parse(body);
                
                if (guardarClientes(clientes)) {
                    res.writeHead(200, { 
                        'Content-Type': 'application/json',
                        'Access-Control-Allow-Origin': '*'
                    });
                    res.end(JSON.stringify({ success: true, message: 'Datos guardados' }));
                } else {
                    res.writeHead(500, { 
                        'Content-Type': 'application/json',
                        'Access-Control-Allow-Origin': '*'
                    });
                    res.end(JSON.stringify({ success: false, error: 'Error al guardar' }));
                }
            } catch (error) {
                res.writeHead(400, { 
                    'Content-Type': 'application/json',
                    'Access-Control-Allow-Origin': '*'
                });
                res.end(JSON.stringify({ success: false, error: 'JSON inválido' }));
            }
        });
        return;
    }
    
    // ============================================
    // SERVIR ARCHIVOS ESTÁTICOS
    // ============================================
    let filePath;
    
    if (pathname === '/') {
        filePath = path.join(__dirname, 'public', 'index.html');
    } else if (pathname === '/clientes.json') {
        // Servir el archivo clientes.json desde la raíz
        filePath = CLIENTES_FILE;
    } else {
        // Buscar en la carpeta public
        filePath = path.join(__dirname, 'public', pathname);
    }
    
    // Verificar que el archivo existe y está dentro del directorio permitido
    const publicPath = path.join(__dirname, 'public');
    const rootPath = __dirname;
    
    if (!filePath.startsWith(publicPath) && !filePath.startsWith(rootPath + path.sep + 'clientes.json')) {
        res.writeHead(403, { 'Content-Type': 'text/plain' });
        res.end('403 - Acceso denegado');
        return;
    }
    
    servirArchivo(req, res, filePath);
});

// ============================================
// INICIAR EL SERVIDOR
// ============================================
server.listen(PORT, () => {
    console.log('============================================');
    console.log(`Servidor simple corriendo en http://localhost:${PORT}`);
    console.log('============================================');
    console.log('Este servidor:');
    console.log('  - Sirve archivos estáticos desde /public');
    console.log('  - Permite guardar datos en clientes.json');
    console.log('  - NO usa Express, solo Node.js nativo');
    console.log('============================================');
});

