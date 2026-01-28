// Estado: Valor del contador
let contador = 0;

// Función para renderizar la interfaz
function render() {
    const app = document.getElementById('app');
    
    // Determinar clase según el valor
    let claseValor = 'cero';
    if (contador > 0) claseValor = 'positivo';
    if (contador < 0) claseValor = 'negativo';
    if (Math.abs(contador) >= 10) claseValor += ' grande';
    
    app.innerHTML = `
        <h1>Contador Avanzado</h1>
        <div class="contador-container">
            <div class="valor ${claseValor}" id="valor">${contador}</div>
            <div class="controles">
                <button class="btn btn-disminuir" id="btnDisminuir">-</button>
                <button class="btn btn-reiniciar" id="btnReiniciar">Reiniciar</button>
                <button class="btn btn-aumentar" id="btnAumentar">+</button>
            </div>
        </div>
    `;
    
    // Event listeners
    document.getElementById('btnAumentar').addEventListener('click', aumentar);
    document.getElementById('btnDisminuir').addEventListener('click', disminuir);
    document.getElementById('btnReiniciar').addEventListener('click', reiniciar);
}

// Función para aumentar el contador
function aumentar() {
    contador++;
    render();
}

// Función para disminuir el contador
function disminuir() {
    contador--;
    render();
}

// Función para reiniciar el contador
function reiniciar() {
    contador = 0;
    render();
}

// Inicializar
render();

