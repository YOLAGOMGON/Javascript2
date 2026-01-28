// Estado: Array de elementos y el ID del seleccionado
let elementos = [
    { id: 1, nombre: 'Opción A', descripcion: 'Primera opción disponible' },
    { id: 2, nombre: 'Opción B', descripcion: 'Segunda opción disponible' },
    { id: 3, nombre: 'Opción C', descripcion: 'Tercera opción disponible' },
    { id: 4, nombre: 'Opción D', descripcion: 'Cuarta opción disponible' }
];

let elementoSeleccionadoId = null;

// Función para renderizar
function render() {
    const app = document.getElementById('app');
    
    const elementoSeleccionado = elementos.find(e => e.id === elementoSeleccionadoId);
    
    app.innerHTML = `
        <h1>Motor de Selección</h1>
        <div class="info-seleccion">
            <div>Elemento seleccionado: 
                <span class="seleccionado">${elementoSeleccionado ? elementoSeleccionado.nombre : 'Ninguno'}</span>
            </div>
        </div>
        <div class="elementos-container" id="elementosContainer"></div>
    `;
    
    const container = document.getElementById('elementosContainer');
    
    elementos.forEach(elemento => {
        const estaSeleccionado = elemento.id === elementoSeleccionadoId;
        const elementoDiv = document.createElement('div');
        elementoDiv.className = `elemento ${estaSeleccionado ? 'seleccionado' : ''}`;
        elementoDiv.innerHTML = `
            <div class="elemento-nombre">${elemento.nombre}</div>
            <div class="elemento-descripcion">${elemento.descripcion}</div>
            ${estaSeleccionado ? '<div class="elemento-seleccionado-badge">✓ Seleccionado</div>' : ''}
        `;
        elementoDiv.addEventListener('click', () => seleccionarElemento(elemento.id));
        container.appendChild(elementoDiv);
    });
}

// Función para seleccionar un elemento
function seleccionarElemento(id) {
    // Si se hace click en el mismo elemento, deseleccionar
    if (elementoSeleccionadoId === id) {
        elementoSeleccionadoId = null;
    } else {
        elementoSeleccionadoId = id;
    }
    render();
}

// Inicializar
render();

