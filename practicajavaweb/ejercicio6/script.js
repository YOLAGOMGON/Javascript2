// Estado: Array de objetos
let items = [
    { id: 1, nombre: 'Item 1', categoria: 'A', activo: true },
    { id: 2, nombre: 'Item 2', categoria: 'B', activo: false },
    { id: 3, nombre: 'Item 3', categoria: 'A', activo: true }
];

// Función render() que pinta toda la interfaz desde el array
function render() {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <h1>Renderizador Manual</h1>
        <div class="controles">
            <button class="btn btn-agregar" id="btnAgregar">Agregar Item</button>
        </div>
        <div class="items-container">
            <div class="items-grid" id="itemsGrid"></div>
        </div>
    `;
    
    const grid = document.getElementById('itemsGrid');
    
    if (items.length === 0) {
        grid.innerHTML = '<div class="vacio" style="grid-column: 1/-1;">No hay items</div>';
    } else {
        items.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'item';
            itemElement.innerHTML = `
                <div class="item-header">
                    <span class="item-nombre">${item.nombre}</span>
                    <button class="btn btn-eliminar" onclick="eliminarItem(${item.id})">Eliminar</button>
                </div>
                <div class="item-info">Categoría: ${item.categoria}</div>
                <div class="item-info">Estado: ${item.activo ? 'Activo' : 'Inactivo'}</div>
            `;
            grid.appendChild(itemElement);
        });
    }
    
    // Event listener
    document.getElementById('btnAgregar').addEventListener('click', agregarItem);
}

// Función para agregar un item
function agregarItem() {
    const nuevoId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
    const categorias = ['A', 'B', 'C'];
    const nuevoItem = {
        id: nuevoId,
        nombre: `Item ${nuevoId}`,
        categoria: categorias[Math.floor(Math.random() * categorias.length)],
        activo: Math.random() > 0.5
    };
    
    items.push(nuevoItem);
    render(); // Modificar estado y llamar a render()
}

// Función para eliminar un item
function eliminarItem(id) {
    items = items.filter(item => item.id !== id);
    render(); // Modificar estado y llamar a render()
}

// Inicializar
render();

