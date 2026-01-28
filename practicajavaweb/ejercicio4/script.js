// Estado: Array de elementos de la lista
let elementos = [];

// Función para renderizar toda la interfaz
function render() {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <h1>Lista Interactiva</h1>
        <div class="formulario">
            <div class="form-group">
                <input type="text" id="inputTexto" placeholder="Ingresa un elemento...">
                <button class="btn-agregar" id="btnAgregar">Agregar</button>
            </div>
        </div>
        <div class="lista-container" id="listaContainer"></div>
    `;
    
    const container = document.getElementById('listaContainer');
    
    if (elementos.length === 0) {
        container.innerHTML = '<div class="vacio">No hay elementos en la lista</div>';
    } else {
        elementos.forEach(elemento => {
            const itemElement = document.createElement('div');
            itemElement.className = `lista-item ${elemento.activo ? 'activo' : 'inactivo'}`;
            itemElement.innerHTML = `
                <span class="item-texto">${elemento.texto}</span>
                <button class="btn-toggle ${elemento.activo ? 'desactivar' : 'activar'}" 
                        onclick="toggleEstado(${elemento.id})">
                    ${elemento.activo ? 'Desactivar' : 'Activar'}
                </button>
                <button class="btn-eliminar" onclick="eliminarElemento(${elemento.id})">Eliminar</button>
            `;
            container.appendChild(itemElement);
        });
    }
    
    // Event listeners
    document.getElementById('btnAgregar').addEventListener('click', agregarElemento);
    document.getElementById('inputTexto').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') agregarElemento();
    });
}

// Función para agregar un elemento
function agregarElemento() {
    const input = document.getElementById('inputTexto');
    const texto = input.value.trim();
    
    if (texto === '') return;
    
    const nuevoElemento = {
        id: Date.now(),
        texto: texto,
        activo: true
    };
    
    elementos.push(nuevoElemento);
    input.value = '';
    render();
}

// Función para cambiar el estado activo/inactivo
function toggleEstado(id) {
    const elemento = elementos.find(e => e.id === id);
    if (elemento) {
        elemento.activo = !elemento.activo;
        render();
    }
}

// Función para eliminar un elemento
function eliminarElemento(id) {
    elementos = elementos.filter(e => e.id !== id);
    render();
}

// Inicializar
render();

