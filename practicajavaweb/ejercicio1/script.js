// Estado: Array de tarjetas
let tarjetas = [];
let contadorId = 1;

// Función para renderizar todas las tarjetas
function render() {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <h1>Generador de Tarjetas</h1>
        <button class="btn-generar" id="btnGenerar">Generar Nueva Tarjeta</button>
        <div class="tarjetas-container" id="tarjetasContainer"></div>
    `;
    
    const container = document.getElementById('tarjetasContainer');
    
    tarjetas.forEach(tarjeta => {
        const tarjetaElement = document.createElement('div');
        tarjetaElement.className = `tarjeta color-${tarjeta.color}`;
        tarjetaElement.innerHTML = `
            <div class="tarjeta-header">
                <span class="tarjeta-id">ID: ${tarjeta.id}</span>
                <button class="btn-eliminar" onclick="eliminarTarjeta(${tarjeta.id})">Eliminar</button>
            </div>
            <p>Tarjeta generada dinámicamente</p>
            <button class="btn-color" onclick="cambiarColor(${tarjeta.id})">Cambiar Color</button>
        `;
        container.appendChild(tarjetaElement);
    });
    
    // Event listener para el botón generar
    document.getElementById('btnGenerar').addEventListener('click', generarTarjeta);
}

// Función para generar una nueva tarjeta
function generarTarjeta() {
    const nuevaTarjeta = {
        id: contadorId++,
        color: 1
    };
    tarjetas.push(nuevaTarjeta);
    render();
}

// Función para eliminar una tarjeta
function eliminarTarjeta(id) {
    tarjetas = tarjetas.filter(t => t.id !== id);
    render();
}

// Función para cambiar el color de una tarjeta
function cambiarColor(id) {
    const tarjeta = tarjetas.find(t => t.id === id);
    if (tarjeta) {
        tarjeta.color = tarjeta.color >= 5 ? 1 : tarjeta.color + 1;
        render();
    }
}

// Inicializar
render();

