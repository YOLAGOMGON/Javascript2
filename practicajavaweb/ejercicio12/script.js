// Estado: Array de entidades con prioridad
let entidades = [
    { id: 1, nombre: 'Tarea Urgente', prioridad: 'alta' },
    { id: 2, nombre: 'Revisión de código', prioridad: 'media' },
    { id: 3, nombre: 'Documentación', prioridad: 'baja' },
    { id: 4, nombre: 'Bug crítico', prioridad: 'alta' },
    { id: 5, nombre: 'Mejora menor', prioridad: 'baja' }
];

// Estado: Filtro de prioridad
let filtroPrioridad = 'todas';

// Prioridades disponibles
const prioridades = ['alta', 'media', 'baja'];

// Función para renderizar
function render() {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <h1>Sistema de Prioridades</h1>
        <div class="filtros">
            <button class="btn-filtro ${filtroPrioridad === 'todas' ? 'activo' : ''}" 
                    onclick="filtrarPorPrioridad('todas')">Todas</button>
            <button class="btn-filtro ${filtroPrioridad === 'alta' ? 'activo' : ''}" 
                    onclick="filtrarPorPrioridad('alta')">Alta</button>
            <button class="btn-filtro ${filtroPrioridad === 'media' ? 'activo' : ''}" 
                    onclick="filtrarPorPrioridad('media')">Media</button>
            <button class="btn-filtro ${filtroPrioridad === 'baja' ? 'activo' : ''}" 
                    onclick="filtrarPorPrioridad('baja')">Baja</button>
        </div>
        <div class="elementos-container" id="elementosContainer"></div>
    `;
    
    const container = document.getElementById('elementosContainer');
    
    entidades.forEach(entidad => {
        const mostrar = filtroPrioridad === 'todas' || entidad.prioridad === filtroPrioridad;
        const elementoDiv = document.createElement('div');
        elementoDiv.className = `elemento prioridad-${entidad.prioridad} ${mostrar ? '' : 'oculto'}`;
        elementoDiv.innerHTML = `
            <div class="elemento-info">
                <div class="elemento-nombre">${entidad.nombre}</div>
                <span class="elemento-prioridad">${entidad.prioridad}</span>
            </div>
            <div class="elemento-acciones">
                <button class="btn-cambiar" onclick="cambiarPrioridad(${entidad.id})">Cambiar Prioridad</button>
            </div>
        `;
        container.appendChild(elementoDiv);
    });
}

// Función para cambiar la prioridad
function cambiarPrioridad(id) {
    const entidad = entidades.find(e => e.id === id);
    if (entidad) {
        const indiceActual = prioridades.indexOf(entidad.prioridad);
        const siguienteIndice = (indiceActual + 1) % prioridades.length;
        entidad.prioridad = prioridades[siguienteIndice];
        render();
    }
}

// Función para filtrar por prioridad
function filtrarPorPrioridad(prioridad) {
    filtroPrioridad = prioridad;
    render();
}

// Inicializar
render();

