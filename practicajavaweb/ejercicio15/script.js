// Estado: Array de acciones en el historial
let historial = [];

// Función para obtener la hora actual formateada
function obtenerHora() {
    const ahora = new Date();
    return ahora.toLocaleTimeString('es-ES');
}

// Función para agregar una acción al historial
function agregarAccion(descripcion) {
    const accion = {
        id: Date.now(),
        descripcion: descripcion,
        tiempo: obtenerHora()
    };
    historial.push(accion);
    render();
}

// Función para limpiar el historial
function limpiarHistorial() {
    historial = [];
    render();
}

// Función para renderizar
function render() {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <h1>Historial de Acciones</h1>
        <div class="controles">
            <button class="btn btn-accion" onclick="agregarAccion('Acción 1 ejecutada')">Acción 1</button>
            <button class="btn btn-accion" onclick="agregarAccion('Acción 2 ejecutada')">Acción 2</button>
            <button class="btn btn-accion" onclick="agregarAccion('Acción 3 ejecutada')">Acción 3</button>
            <button class="btn btn-accion" onclick="agregarAccion('Elemento creado')">Crear Elemento</button>
            <button class="btn btn-accion" onclick="agregarAccion('Elemento eliminado')">Eliminar Elemento</button>
            <button class="btn btn-limpiar" onclick="limpiarHistorial()">Limpiar Historial</button>
        </div>
        <div class="historial-container">
            <div class="historial-header">
                <span class="historial-titulo">Historial</span>
                <span class="historial-contador">${historial.length} acciones</span>
            </div>
            <div class="historial-lista" id="historialLista"></div>
        </div>
    `;
    
    const lista = document.getElementById('historialLista');
    
    if (historial.length === 0) {
        lista.innerHTML = '<div class="vacio">No hay acciones registradas</div>';
    } else {
        // Mostrar en orden inverso (más reciente primero)
        historial.slice().reverse().forEach(accion => {
            const item = document.createElement('div');
            item.className = 'accion-item';
            item.innerHTML = `
                <div class="accion-info">
                    <div class="accion-descripcion">${accion.descripcion}</div>
                    <div class="accion-tiempo">${accion.tiempo}</div>
                </div>
            `;
            lista.appendChild(item);
        });
    }
}

// Inicializar
render();

