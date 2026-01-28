// Estado: Array de elementos generados
let elementosGenerados = [];

// Función para renderizar
function render() {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <h1>Generador Dinámico</h1>
        <div class="formulario-generador">
            <form id="formGenerador">
                <div class="form-group">
                    <label for="cantidad">Cantidad de elementos:</label>
                    <input type="number" id="cantidad" min="1" max="20" value="5" required>
                </div>
                <div class="form-group">
                    <label for="tipo">Tipo de elemento:</label>
                    <select id="tipo" required>
                        <option value="tarjeta">Tarjeta</option>
                        <option value="nota">Nota</option>
                        <option value="item">Item</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="color">Color base:</label>
                    <input type="color" id="color" value="#4CAF50">
                </div>
                <button type="submit" class="btn-generar">Generar Elementos</button>
            </form>
        </div>
        <div class="elementos-generados">
            <h2 style="margin-bottom: 20px; color: #333;">Elementos Generados (${elementosGenerados.length})</h2>
            <div class="elementos-grid" id="elementosGrid"></div>
        </div>
    `;
    
    const grid = document.getElementById('elementosGrid');
    
    if (elementosGenerados.length === 0) {
        grid.innerHTML = '<div class="vacio">No hay elementos generados aún</div>';
    } else {
        elementosGenerados.forEach((elemento, index) => {
            const elementoDiv = document.createElement('div');
            elementoDiv.className = 'elemento';
            elementoDiv.style.borderColor = elemento.color;
            elementoDiv.innerHTML = `
                <div class="elemento-propiedad">
                    <div class="elemento-propiedad-label">Tipo</div>
                    <div class="elemento-propiedad-valor">${elemento.tipo}</div>
                </div>
                <div class="elemento-propiedad">
                    <div class="elemento-propiedad-label">ID</div>
                    <div class="elemento-propiedad-valor">#${elemento.id}</div>
                </div>
                <div class="elemento-propiedad">
                    <div class="elemento-propiedad-label">Color</div>
                    <div class="elemento-propiedad-valor" style="color: ${elemento.color}">●</div>
                </div>
            `;
            grid.appendChild(elementoDiv);
        });
    }
    
    // Event listener
    document.getElementById('formGenerador').addEventListener('submit', generarElementos);
}

// Función para generar elementos
function generarElementos(e) {
    e.preventDefault();
    
    const cantidad = parseInt(document.getElementById('cantidad').value);
    const tipo = document.getElementById('tipo').value;
    const color = document.getElementById('color').value;
    
    elementosGenerados = [];
    
    for (let i = 0; i < cantidad; i++) {
        elementosGenerados.push({
            id: Date.now() + i,
            tipo: tipo,
            color: color,
            indice: i + 1
        });
    }
    
    render();
}

// Inicializar
render();

