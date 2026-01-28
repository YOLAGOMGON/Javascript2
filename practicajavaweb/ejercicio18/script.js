// Estado: Matriz del tablero y contador global
const filas = 5;
const columnas = 5;
let tablero = [];
let contadorGlobal = 0;

// Inicializar el tablero
function inicializarTablero() {
    tablero = [];
    for (let i = 0; i < filas; i++) {
        tablero[i] = [];
        for (let j = 0; j < columnas; j++) {
            tablero[i][j] = { activa: false };
        }
    }
}

// Función para renderizar
function render() {
    const app = document.getElementById('app');
    
    // Calcular contador global
    contadorGlobal = 0;
    for (let i = 0; i < filas; i++) {
        for (let j = 0; j < columnas; j++) {
            if (tablero[i][j].activa) {
                contadorGlobal++;
            }
        }
    }
    
    app.innerHTML = `
        <h1>Tablero Interactivo</h1>
        <div class="contador-global">
            <div class="contador-label">Celdas Activadas</div>
            <div class="contador-valor">${contadorGlobal}</div>
        </div>
        <div class="tablero-container">
            <div class="tablero" id="tablero"></div>
        </div>
        <div class="controles">
            <button class="btn-reiniciar" onclick="reiniciarTablero()">Reiniciar Tablero</button>
        </div>
    `;
    
    const tableroDiv = document.getElementById('tablero');
    
    for (let i = 0; i < filas; i++) {
        for (let j = 0; j < columnas; j++) {
            const celda = document.createElement('div');
            celda.className = `celda ${tablero[i][j].activa ? 'activa' : ''}`;
            celda.textContent = tablero[i][j].activa ? '✓' : '';
            celda.addEventListener('click', () => toggleCelda(i, j));
            tableroDiv.appendChild(celda);
        }
    }
}

// Función para cambiar el estado de una celda
function toggleCelda(fila, columna) {
    tablero[fila][columna].activa = !tablero[fila][columna].activa;
    render();
}

// Función para reiniciar el tablero
function reiniciarTablero() {
    inicializarTablero();
    render();
}

// Inicializar
inicializarTablero();
render();

