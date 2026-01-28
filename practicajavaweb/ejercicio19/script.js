// Estado: Objeto con condiciones del sistema
let estado = {
    nivel: 5,
    puntos: 20,
    items: 3,
    premium: false
};

// Reglas del sistema
const reglas = [
    {
        id: 1,
        nombre: 'Acción Básica',
        requisitos: { nivel: 1 },
        descripcion: 'Requiere nivel mínimo 1'
    },
    {
        id: 2,
        nombre: 'Acción Avanzada',
        requisitos: { nivel: 5, puntos: 15 },
        descripcion: 'Requiere nivel 5 y 15 puntos'
    },
    {
        id: 3,
        nombre: 'Acción Premium',
        requisitos: { nivel: 10, premium: true },
        descripcion: 'Requiere nivel 10 y cuenta premium'
    },
    {
        id: 4,
        nombre: 'Acción Especial',
        requisitos: { items: 5, puntos: 25 },
        descripcion: 'Requiere 5 items y 25 puntos'
    }
];

// Función para verificar si se cumplen los requisitos
function cumpleRequisitos(requisitos) {
    for (const [clave, valor] of Object.entries(requisitos)) {
        if (estado[clave] < valor) {
            return false;
        }
    }
    return true;
}

// Función para renderizar
function render() {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <h1>Sistema de Reglas</h1>
        <div class="estado-sistema">
            <h2 style="margin-bottom: 15px; color: #333;">Estado Actual</h2>
            <div class="estado-item">
                <span class="estado-label">Nivel:</span>
                <span class="estado-valor">${estado.nivel}</span>
            </div>
            <div class="estado-item">
                <span class="estado-label">Puntos:</span>
                <span class="estado-valor">${estado.puntos}</span>
            </div>
            <div class="estado-item">
                <span class="estado-label">Items:</span>
                <span class="estado-valor">${estado.items}</span>
            </div>
            <div class="estado-item">
                <span class="estado-label">Premium:</span>
                <span class="estado-valor ${estado.premium ? 'cumple' : 'no-cumple'}">${estado.premium ? 'Sí' : 'No'}</span>
            </div>
        </div>
        
        <div class="reglas-container">
            <h2 style="margin-bottom: 15px; color: #333;">Reglas del Sistema</h2>
            ${reglas.map(regla => `
                <div class="regla">
                    <div class="regla-titulo">${regla.nombre}</div>
                    <div class="regla-descripcion">${regla.descripcion}</div>
                </div>
            `).join('')}
        </div>
        
        <div class="acciones-container">
            <h2 style="margin-bottom: 15px; color: #333;">Acciones Disponibles</h2>
            ${reglas.map(regla => {
                const puedeEjecutar = cumpleRequisitos(regla.requisitos);
                return `
                    <div class="accion">
                        <div class="accion-info">
                            <div class="accion-nombre">${regla.nombre}</div>
                            <div class="accion-requisitos">${regla.descripcion}</div>
                            ${!puedeEjecutar ? '<div class="mensaje-bloqueo">⚠️ Requisitos no cumplidos</div>' : ''}
                        </div>
                        <button class="btn-accion" ${!puedeEjecutar ? 'disabled' : ''} 
                                onclick="ejecutarAccion(${regla.id})">
                            Ejecutar
                        </button>
                    </div>
                `;
            }).join('')}
        </div>
        
        <div class="controles" style="background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); margin-top: 20px; text-align: center;">
            <button onclick="modificarEstado('nivel', 1)" style="padding: 8px 16px; margin: 5px; background: #2196F3; color: white; border: none; border-radius: 5px; cursor: pointer;">+ Nivel</button>
            <button onclick="modificarEstado('puntos', 5)" style="padding: 8px 16px; margin: 5px; background: #2196F3; color: white; border: none; border-radius: 5px; cursor: pointer;">+ Puntos</button>
            <button onclick="modificarEstado('items', 1)" style="padding: 8px 16px; margin: 5px; background: #2196F3; color: white; border: none; border-radius: 5px; cursor: pointer;">+ Items</button>
            <button onclick="togglePremium()" style="padding: 8px 16px; margin: 5px; background: #ff9800; color: white; border: none; border-radius: 5px; cursor: pointer;">Toggle Premium</button>
        </div>
    `;
}

// Función para ejecutar una acción
function ejecutarAccion(id) {
    const regla = reglas.find(r => r.id === id);
    if (regla && cumpleRequisitos(regla.requisitos)) {
        alert(`Acción "${regla.nombre}" ejecutada exitosamente!`);
    }
}

// Función para modificar el estado
function modificarEstado(propiedad, cantidad) {
    if (typeof estado[propiedad] === 'number') {
        estado[propiedad] = Math.max(0, estado[propiedad] + cantidad);
    }
    render();
}

// Función para toggle premium
function togglePremium() {
    estado.premium = !estado.premium;
    render();
}

// Inicializar
render();

