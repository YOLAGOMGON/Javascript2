// Estado: Array de elementos
let elementos = [
    { id: 1, nombre: 'Elemento 1', activo: true },
    { id: 2, nombre: 'Elemento 2', activo: false },
    { id: 3, nombre: 'Elemento 3', activo: true },
    { id: 4, nombre: 'Elemento 4', activo: false },
    { id: 5, nombre: 'Elemento 5', activo: true }
];

// Función para calcular estadísticas desde el estado
function calcularEstadisticas() {
    const total = elementos.length;
    const activos = elementos.filter(e => e.activo).length;
    const inactivos = total - activos;
    
    return { total, activos, inactivos };
}

// Función para renderizar
function render() {
    const app = document.getElementById('app');
    const stats = calcularEstadisticas();
    
    app.innerHTML = `
        <h1>Contador de Elementos</h1>
        <div class="estadisticas">
            <div class="stat stat-total">
                <div class="stat-label">Total</div>
                <div class="stat-valor">${stats.total}</div>
            </div>
            <div class="stat stat-activos">
                <div class="stat-label">Activos</div>
                <div class="stat-valor">${stats.activos}</div>
            </div>
            <div class="stat stat-inactivos">
                <div class="stat-label">Inactivos</div>
                <div class="stat-valor">${stats.inactivos}</div>
            </div>
        </div>
        <div class="controles">
            <button class="btn btn-agregar" id="btnAgregar">Agregar Elemento</button>
        </div>
        <div class="elementos-container" id="elementosContainer"></div>
    `;
    
    const container = document.getElementById('elementosContainer');
    
    if (elementos.length === 0) {
        container.innerHTML = '<div class="vacio">No hay elementos</div>';
    } else {
        elementos.forEach(elemento => {
            const elementoDiv = document.createElement('div');
            elementoDiv.className = `elemento ${elemento.activo ? 'activo' : 'inactivo'}`;
            elementoDiv.innerHTML = `
                <span class="elemento-nombre">${elemento.nombre}</span>
                <div>
                    <button class="btn-toggle ${elemento.activo ? 'desactivar' : 'activar'}" 
                            onclick="toggleEstado(${elemento.id})">
                        ${elemento.activo ? 'Desactivar' : 'Activar'}
                    </button>
                </div>
            `;
            container.appendChild(elementoDiv);
        });
    }
    
    // Event listener
    document.getElementById('btnAgregar').addEventListener('click', agregarElemento);
}

// Función para agregar un elemento
function agregarElemento() {
    const nuevoId = elementos.length > 0 ? Math.max(...elementos.map(e => e.id)) + 1 : 1;
    elementos.push({
        id: nuevoId,
        nombre: `Elemento ${nuevoId}`,
        activo: true
    });
    render();
}

// Función para cambiar el estado
function toggleEstado(id) {
    const elemento = elementos.find(e => e.id === id);
    if (elemento) {
        elemento.activo = !elemento.activo;
        render();
    }
}

// Inicializar
render();

