// Estado: Array de elementos editables
let elementos = [
    { id: 1, nombre: 'Elemento 1', color: 'azul', tamaño: 'mediano' },
    { id: 2, nombre: 'Elemento 2', color: 'rojo', tamaño: 'grande' }
];

// Función para renderizar
function render() {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <h1>Editor Simple</h1>
        <div class="controles">
            <button class="btn-agregar" id="btnAgregar">Agregar Elemento</button>
        </div>
        <div class="elementos-container" id="elementosContainer"></div>
    `;
    
    const container = document.getElementById('elementosContainer');
    
    elementos.forEach(elemento => {
        const elementoDiv = document.createElement('div');
        elementoDiv.className = 'elemento';
        elementoDiv.innerHTML = `
            <div class="elemento-header">
                <span class="elemento-nombre">${elemento.nombre}</span>
            </div>
            <div class="elemento-editable">
                <span class="elemento-label">Color:</span>
                <input type="text" class="elemento-input" id="color-${elemento.id}" 
                       value="${elemento.color}" 
                       onchange="actualizarAtributo(${elemento.id}, 'color', this.value)">
            </div>
            <div class="elemento-editable">
                <span class="elemento-label">Tamaño:</span>
                <input type="text" class="elemento-input" id="tamaño-${elemento.id}" 
                       value="${elemento.tamaño}" 
                       onchange="actualizarAtributo(${elemento.id}, 'tamaño', this.value)">
            </div>
        `;
        container.appendChild(elementoDiv);
    });
    
    // Event listener
    document.getElementById('btnAgregar').addEventListener('click', agregarElemento);
}

// Función para actualizar un atributo
function actualizarAtributo(id, atributo, valor) {
    const elemento = elementos.find(e => e.id === id);
    if (elemento) {
        elemento[atributo] = valor;
        // El DOM ya refleja el cambio porque usamos onchange
        // pero podríamos llamar a render() si quisiéramos
    }
}

// Función para agregar un elemento
function agregarElemento() {
    const nuevoId = elementos.length > 0 ? Math.max(...elementos.map(e => e.id)) + 1 : 1;
    elementos.push({
        id: nuevoId,
        nombre: `Elemento ${nuevoId}`,
        color: 'verde',
        tamaño: 'pequeño'
    });
    render();
}

// Inicializar
render();

