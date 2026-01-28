// Estado: Array de elementos con estados
let elementos = [
    { id: 1, nombre: 'Tarea 1', estado: 'activo' },
    { id: 2, nombre: 'Tarea 2', estado: 'pausa' },
    { id: 3, nombre: 'Tarea 3', estado: 'terminado' },
    { id: 4, nombre: 'Tarea 4', estado: 'activo' }
];

// Estados posibles
const estados = ['activo', 'pausa', 'terminado'];

// Función para renderizar
function render() {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <h1>Cambios de Estado Visuales</h1>
        <div class="elementos-container" id="elementosContainer"></div>
    `;
    
    const container = document.getElementById('elementosContainer');
    
    elementos.forEach(elemento => {
        const elementoDiv = document.createElement('div');
        elementoDiv.className = `elemento ${elemento.estado}`;
        elementoDiv.innerHTML = `
            <div class="elemento-nombre">${elemento.nombre}</div>
            <div class="elemento-estado">${elemento.estado}</div>
        `;
        elementoDiv.addEventListener('click', () => cambiarEstado(elemento.id));
        container.appendChild(elementoDiv);
    });
}

// Función para cambiar el estado
function cambiarEstado(id) {
    const elemento = elementos.find(e => e.id === id);
    if (elemento) {
        const indiceActual = estados.indexOf(elemento.estado);
        const siguienteIndice = (indiceActual + 1) % estados.length;
        elemento.estado = estados[siguienteIndice];
        render();
    }
}

// Inicializar
render();

