// Estado: Objeto con recursos
let recursos = {
    energia: 50,
    puntos: 30,
    nivel: 5
};

// Función para verificar si un recurso es bajo
function esRecursoBajo(nombre, valor) {
    const limites = {
        energia: 20,
        puntos: 15,
        nivel: 2
    };
    return valor <= limites[nombre];
}

// Función para verificar si una acción está bloqueada
function estaAccionBloqueada() {
    return recursos.energia < 10 || recursos.puntos < 5;
}

// Función para renderizar
function render() {
    const app = document.getElementById('app');
    
    const energiaBajo = esRecursoBajo('energia', recursos.energia);
    const puntosBajo = esRecursoBajo('puntos', recursos.puntos);
    const nivelBajo = esRecursoBajo('nivel', recursos.nivel);
    const accionBloqueada = estaAccionBloqueada();
    
    app.innerHTML = `
        <h1>Simulador de Recursos</h1>
        <div class="recursos-container">
            <div class="recurso ${energiaBajo ? 'recurso-bajo' : ''}">
                <div class="recurso-header">
                    <span class="recurso-nombre">Energía</span>
                    <span class="recurso-valor">${recursos.energia}</span>
                </div>
                <div class="recurso-controls">
                    <button class="btn-recurso btn-disminuir" onclick="modificarRecurso('energia', -10)">-10</button>
                    <button class="btn-recurso btn-aumentar" onclick="modificarRecurso('energia', 10)">+10</button>
                </div>
                <div class="advertencia">⚠️ Energía baja! Acciones limitadas.</div>
            </div>
            
            <div class="recurso ${puntosBajo ? 'recurso-bajo' : ''}">
                <div class="recurso-header">
                    <span class="recurso-nombre">Puntos</span>
                    <span class="recurso-valor">${recursos.puntos}</span>
                </div>
                <div class="recurso-controls">
                    <button class="btn-recurso btn-disminuir" onclick="modificarRecurso('puntos', -5)">-5</button>
                    <button class="btn-recurso btn-aumentar" onclick="modificarRecurso('puntos', 5)">+5</button>
                </div>
                <div class="advertencia">⚠️ Puntos bajos! Acciones limitadas.</div>
            </div>
            
            <div class="recurso ${nivelBajo ? 'recurso-bajo' : ''}">
                <div class="recurso-header">
                    <span class="recurso-nombre">Nivel</span>
                    <span class="recurso-valor">${recursos.nivel}</span>
                </div>
                <div class="recurso-controls">
                    <button class="btn-recurso btn-disminuir" onclick="modificarRecurso('nivel', -1)">-1</button>
                    <button class="btn-recurso btn-aumentar" onclick="modificarRecurso('nivel', 1)">+1</button>
                </div>
                <div class="advertencia">⚠️ Nivel bajo!</div>
            </div>
        </div>
        
        <div class="acciones-container">
            <h2 style="margin-bottom: 20px; color: #333;">Acciones</h2>
            <div class="accion">
                <span class="accion-nombre">Acción Especial (requiere: Energía ≥10, Puntos ≥5)</span>
                <button class="btn-accion" id="btnAccion" ${accionBloqueada ? 'disabled' : ''} 
                        onclick="ejecutarAccion()">
                    Ejecutar
                </button>
            </div>
        </div>
    `;
}

// Función para modificar un recurso
function modificarRecurso(nombre, cantidad) {
    recursos[nombre] = Math.max(0, recursos[nombre] + cantidad);
    render();
}

// Función para ejecutar una acción
function ejecutarAccion() {
    if (!estaAccionBloqueada()) {
        recursos.energia -= 10;
        recursos.puntos -= 5;
        alert('Acción ejecutada exitosamente!');
        render();
    }
}

// Inicializar
render();

