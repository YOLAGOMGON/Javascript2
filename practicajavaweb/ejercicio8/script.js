// Estado: Objeto con interruptores
let interruptores = {
    'Luz 1': false,
    'Luz 2': true,
    'Ventilador': false,
    'Calefacción': true,
    'Alarma': false
};

// Función para renderizar
function render() {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <h1>Simulador de Interruptores</h1>
        <div class="controles-globales">
            <button class="btn-global btn-encender-todos" id="btnEncenderTodos">Encender Todos</button>
            <button class="btn-global btn-apagar-todos" id="btnApagarTodos">Apagar Todos</button>
        </div>
        <div class="interruptores-container" id="interruptoresContainer"></div>
    `;
    
    const container = document.getElementById('interruptoresContainer');
    
    Object.keys(interruptores).forEach(nombre => {
        const estado = interruptores[nombre];
        const interruptorDiv = document.createElement('div');
        interruptorDiv.className = 'interruptor';
        interruptorDiv.innerHTML = `
            <div class="interruptor-nombre">${nombre}</div>
            <div class="interruptor-switch ${estado ? 'encendido' : 'apagado'}"></div>
            <div class="interruptor-estado">${estado ? 'Encendido' : 'Apagado'}</div>
        `;
        interruptorDiv.addEventListener('click', () => toggleInterruptor(nombre));
        container.appendChild(interruptorDiv);
    });
    
    // Event listeners para controles globales
    document.getElementById('btnEncenderTodos').addEventListener('click', encenderTodos);
    document.getElementById('btnApagarTodos').addEventListener('click', apagarTodos);
}

// Función para cambiar el estado de un interruptor
function toggleInterruptor(nombre) {
    interruptores[nombre] = !interruptores[nombre];
    render();
}

// Función para encender todos
function encenderTodos() {
    Object.keys(interruptores).forEach(nombre => {
        interruptores[nombre] = true;
    });
    render();
}

// Función para apagar todos
function apagarTodos() {
    Object.keys(interruptores).forEach(nombre => {
        interruptores[nombre] = false;
    });
    render();
}

// Inicializar
render();

