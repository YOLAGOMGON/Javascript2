// Estado: Vista actual
let vistaActual = 'home';

// Datos de ejemplo
const productos = [
    { id: 1, nombre: 'Producto A', precio: 100 },
    { id: 2, nombre: 'Producto B', precio: 200 },
    { id: 3, nombre: 'Producto C', precio: 150 }
];

// Función para renderizar
function render() {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <h1>Motor de Vistas</h1>
        <div class="navegacion">
            <button class="btn-vista ${vistaActual === 'home' ? 'activa' : ''}" 
                    onclick="cambiarVista('home')">Inicio</button>
            <button class="btn-vista ${vistaActual === 'productos' ? 'activa' : ''}" 
                    onclick="cambiarVista('productos')">Productos</button>
            <button class="btn-vista ${vistaActual === 'contacto' ? 'activa' : ''}" 
                    onclick="cambiarVista('contacto')">Contacto</button>
        </div>
        
        <div class="vista vista-home ${vistaActual === 'home' ? 'visible' : ''}">
            <div class="vista-titulo">Bienvenido</div>
            <div class="vista-contenido">
                <div class="icono">🏠</div>
                <p>Esta es la página de inicio.</p>
                <p>Navega usando los botones de arriba para ver otras secciones.</p>
            </div>
        </div>
        
        <div class="vista vista-productos ${vistaActual === 'productos' ? 'visible' : ''}">
            <div class="vista-titulo">Productos</div>
            <div class="vista-contenido">
                ${productos.map(p => `
                    <div class="producto">
                        <strong>${p.nombre}</strong> - $${p.precio}
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="vista vista-contacto ${vistaActual === 'contacto' ? 'visible' : ''}">
            <div class="vista-titulo">Contacto</div>
            <div class="vista-contenido">
                <form onsubmit="enviarFormulario(event)">
                    <input type="text" placeholder="Nombre" required>
                    <input type="email" placeholder="Email" required>
                    <textarea placeholder="Mensaje" rows="5" required></textarea>
                    <button type="submit">Enviar</button>
                </form>
            </div>
        </div>
    `;
}

// Función para cambiar la vista
function cambiarVista(vista) {
    vistaActual = vista;
    render();
}

// Función para enviar formulario
function enviarFormulario(e) {
    e.preventDefault();
    alert('Formulario enviado exitosamente!');
}

// Inicializar
render();

