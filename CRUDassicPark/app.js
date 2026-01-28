/**
 * CRUDassicPark - Sistema de Gestión de Dinosaurios
 * Aplicación web para gestionar dinosaurios en un parque experimental
 */

// ============================================
// ESTADO GLOBAL DEL PARQUE
// ============================================
const estadoParque = {
    dinosaurios: [],
    siguienteId: 1
};

// Estados posibles de un dinosaurio
const ESTADOS = {
    TRANQUILO: 'tranquilo',
    HAMBRIENTO: 'hambriento',
    AGRESIVO: 'agresivo',
    DORMIDO: 'dormido',
    CRITICO: 'critico'
};

// Niveles de peligro
const NIVELES_PELIGRO = {
    BAJO: 'bajo',
    MEDIO: 'medio',
    ALTO: 'alto'
};

// ============================================
// MODELO DE DATOS - Dinosaurio
// ============================================
class Dinosaurio {
    constructor(id, nombre, especie, nivelPeligro, energia) {
        this.id = id;
        this.nombre = nombre;
        this.especie = especie;
        this.nivelPeligro = nivelPeligro;
        this.energia = Math.max(0, Math.min(100, energia)); // Limitar entre 0 y 100
        this.estado = this.calcularEstado();
        this.fechaCreacion = new Date();
    }

    /**
     * Calcula el estado del dinosaurio basado en su energía
     */
    calcularEstado() {
        if (this.energia <= 10) {
            return ESTADOS.CRITICO;
        } else if (this.energia <= 30) {
            return ESTADOS.HAMBRIENTO;
        } else if (this.energia <= 50) {
            return ESTADOS.TRANQUILO;
        } else if (this.energia <= 80) {
            return ESTADOS.TRANQUILO;
        } else {
            return ESTADOS.TRANQUILO;
        }
    }

    /**
     * Actualiza la energía y recalcula el estado
     */
    actualizarEnergia(nuevaEnergia) {
        this.energia = Math.max(0, Math.min(100, nuevaEnergia));
        this.estado = this.calcularEstado();
    }

    /**
     * Alimenta al dinosaurio (aumenta energía)
     */
    alimentar() {
        if (this.estado === ESTADOS.DORMIDO) {
            return { exito: false, mensaje: 'No se puede alimentar a un dinosaurio dormido' };
        }
        const incremento = 20;
        this.actualizarEnergia(this.energia + incremento);
        return { exito: true, mensaje: `${this.nombre} ha sido alimentado. Energía: ${this.energia}%` };
    }

    /**
     * Hace dormir al dinosaurio (recupera energía)
     */
    dormir() {
        if (this.estado === ESTADOS.AGRESIVO) {
            return { exito: false, mensaje: 'No se puede hacer dormir a un dinosaurio agresivo' };
        }
        if (this.estado === ESTADOS.DORMIDO) {
            return { exito: false, mensaje: 'El dinosaurio ya está dormido' };
        }
        this.estado = ESTADOS.DORMIDO;
        const recuperacion = 30;
        this.actualizarEnergia(this.energia + recuperacion);
        return { exito: true, mensaje: `${this.nombre} está durmiendo. Energía: ${this.energia}%` };
    }

    /**
     * Enfurece al dinosaurio (cambia estado, baja energía)
     */
    enfurecer() {
        if (this.estado === ESTADOS.DORMIDO) {
            return { exito: false, mensaje: 'No se puede enfurecer a un dinosaurio dormido' };
        }
        if (this.estado === ESTADOS.AGRESIVO) {
            return { exito: false, mensaje: 'El dinosaurio ya está agresivo' };
        }
        this.estado = ESTADOS.AGRESIVO;
        const perdida = 15;
        this.actualizarEnergia(this.energia - perdida);
        return { exito: true, mensaje: `${this.nombre} está agresivo. Energía: ${this.energia}%` };
    }

    /**
     * Despierta al dinosaurio
     */
    despertar() {
        if (this.estado !== ESTADOS.DORMIDO) {
            return { exito: false, mensaje: 'El dinosaurio no está dormido' };
        }
        this.estado = this.calcularEstado();
        return { exito: true, mensaje: `${this.nombre} se ha despertado` };
    }
}

// ============================================
// VALIDACIONES
// ============================================
function validarFormulario(nombre, especie, nivelPeligro, energia) {
    const errores = [];

    // Validar nombre
    if (!nombre || nombre.trim() === '') {
        errores.push({ campo: 'nombre', mensaje: 'El nombre es obligatorio' });
    } else if (nombre.length < 2) {
        errores.push({ campo: 'nombre', mensaje: 'El nombre debe tener al menos 2 caracteres' });
    }

    // Validar especie
    if (!especie || especie.trim() === '') {
        errores.push({ campo: 'especie', mensaje: 'La especie es obligatoria' });
    }

    // Validar nivel de peligro
    if (!nivelPeligro || !Object.values(NIVELES_PELIGRO).includes(nivelPeligro)) {
        errores.push({ campo: 'nivel-peligro', mensaje: 'Debe seleccionar un nivel de peligro válido' });
    }

    // Validar energía
    if (energia === null || energia === undefined || energia === '') {
        errores.push({ campo: 'energia', mensaje: 'La energía es obligatoria' });
    } else {
        const energiaNum = Number(energia);
        if (isNaN(energiaNum)) {
            errores.push({ campo: 'energia', mensaje: 'La energía debe ser un número' });
        } else if (energiaNum < 0 || energiaNum > 100) {
            errores.push({ campo: 'energia', mensaje: 'La energía debe estar entre 0 y 100' });
        }
    }

    // Validar nombre único
    const nombreExiste = estadoParque.dinosaurios.some(
        dino => dino.nombre.toLowerCase() === nombre.toLowerCase().trim()
    );
    if (nombreExiste) {
        errores.push({ campo: 'nombre', mensaje: 'Ya existe un dinosaurio con ese nombre' });
    }

    return errores;
}

// ============================================
// OPERACIONES CRUD
// ============================================
function crearDinosaurio(nombre, especie, nivelPeligro, energia) {
    const errores = validarFormulario(nombre, especie, nivelPeligro, energia);
    if (errores.length > 0) {
        return { exito: false, errores };
    }

    const nuevoDinosaurio = new Dinosaurio(
        estadoParque.siguienteId++,
        nombre.trim(),
        especie.trim(),
        nivelPeligro,
        Number(energia)
    );

    estadoParque.dinosaurios.push(nuevoDinosaurio);
    return { exito: true, dinosaurio: nuevoDinosaurio };
}

function eliminarDinosaurio(id) {
    const indice = estadoParque.dinosaurios.findIndex(dino => dino.id === id);
    if (indice === -1) {
        return { exito: false, mensaje: 'Dinosaurio no encontrado' };
    }

    const nombre = estadoParque.dinosaurios[indice].nombre;
    estadoParque.dinosaurios.splice(indice, 1);
    return { exito: true, mensaje: `${nombre} ha sido eliminado del parque` };
}

// ============================================
// FILTROS Y BÚSQUEDA
// ============================================
function obtenerDinosauriosFiltrados() {
    let dinosaurios = [...estadoParque.dinosaurios];

    // Filtro por estado
    const filtroEstado = document.getElementById('filtro-estado').value;
    if (filtroEstado) {
        dinosaurios = dinosaurios.filter(dino => dino.estado === filtroEstado);
    }

    // Filtro por nivel de peligro
    const filtroPeligro = document.getElementById('filtro-peligro').value;
    if (filtroPeligro) {
        dinosaurios = dinosaurios.filter(dino => dino.nivelPeligro === filtroPeligro);
    }

    // Búsqueda por nombre
    const buscarNombre = document.getElementById('buscar-nombre').value.toLowerCase().trim();
    if (buscarNombre) {
        dinosaurios = dinosaurios.filter(dino =>
            dino.nombre.toLowerCase().includes(buscarNombre) ||
            dino.especie.toLowerCase().includes(buscarNombre)
        );
    }

    // Solo críticos
    const soloCriticos = document.getElementById('solo-criticos').checked;
    if (soloCriticos) {
        dinosaurios = dinosaurios.filter(dino => dino.estado === ESTADOS.CRITICO);
    }

    return dinosaurios;
}

// ============================================
// ESTADÍSTICAS
// ============================================
function calcularEstadisticas() {
    const total = estadoParque.dinosaurios.length;
    const criticos = estadoParque.dinosaurios.filter(dino => dino.estado === ESTADOS.CRITICO).length;
    const peligroAlto = estadoParque.dinosaurios.filter(dino => dino.nivelPeligro === NIVELES_PELIGRO.ALTO).length;
    
    let energiaPromedio = 0;
    if (total > 0) {
        const sumaEnergia = estadoParque.dinosaurios.reduce((sum, dino) => sum + dino.energia, 0);
        energiaPromedio = Math.round(sumaEnergia / total);
    }

    return {
        total,
        criticos,
        peligroAlto,
        energiaPromedio
    };
}

function renderizarEstadisticas() {
    const stats = calcularEstadisticas();
    const container = document.getElementById('stats-container');

    container.innerHTML = `
        <div class="col-md-3">
            <div class="card stat-card total">
                <div class="card-body">
                    <h5 class="card-title"><i class="bi bi-collection"></i> Total</h5>
                    <h2 class="mb-0">${stats.total}</h2>
                    <small class="text-muted">Dinosaurios</small>
                </div>
            </div>
        </div>
        <div class="col-md-3">
            <div class="card stat-card criticos">
                <div class="card-body">
                    <h5 class="card-title"><i class="bi bi-exclamation-triangle"></i> Críticos</h5>
                    <h2 class="mb-0">${stats.criticos}</h2>
                    <small class="text-muted">En peligro</small>
                </div>
            </div>
        </div>
        <div class="col-md-3">
            <div class="card stat-card peligro-alto">
                <div class="card-body">
                    <h5 class="card-title"><i class="bi bi-shield-exclamation"></i> Peligro Alto</h5>
                    <h2 class="mb-0">${stats.peligroAlto}</h2>
                    <small class="text-muted">Alto riesgo</small>
                </div>
            </div>
        </div>
        <div class="col-md-3">
            <div class="card stat-card energia-promedio">
                <div class="card-body">
                    <h5 class="card-title"><i class="bi bi-battery-half"></i> Energía Promedio</h5>
                    <h2 class="mb-0">${stats.energiaPromedio}%</h2>
                    <small class="text-muted">Del parque</small>
                </div>
            </div>
        </div>
    `;
}

// ============================================
// RENDERIZADO DINÁMICO
// ============================================
function obtenerClaseEnergia(energia) {
    if (energia >= 60) return 'alta';
    if (energia >= 30) return 'media';
    return 'baja';
}

function obtenerIconoDinosaurio(especie) {
    const iconos = ['🦖', '🦕', '🦎', '🐊', '🦗'];
    const hash = especie.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return iconos[hash % iconos.length];
}

function renderizarDinosaurio(dinosaurio) {
    const card = document.createElement('div');
    card.className = `col-md-6 col-lg-4`;
    
    const energiaClase = obtenerClaseEnergia(dinosaurio.energia);
    const icono = obtenerIconoDinosaurio(dinosaurio.especie);

    card.innerHTML = `
        <div class="card dinosaurio-card estado-${dinosaurio.estado} fade-in" data-id="${dinosaurio.id}">
            <div class="card-body">
                <div class="text-center dinosaurio-icon">${icono}</div>
                <h4 class="card-title text-center">${dinosaurio.nombre}</h4>
                <p class="text-muted text-center mb-3">
                    <i class="bi bi-tag"></i> ${dinosaurio.especie}
                </p>
                
                <div class="mb-3">
                    <div class="d-flex justify-content-between mb-1">
                        <small><strong>Energía</strong></small>
                        <small><strong>${dinosaurio.energia}%</strong></small>
                    </div>
                    <div class="energia-bar">
                        <div class="energia-fill ${energiaClase}" style="width: ${dinosaurio.energia}%">
                            ${dinosaurio.energia}%
                        </div>
                    </div>
                </div>

                <div class="mb-3">
                    <span class="badge badge-estado ${dinosaurio.estado}">
                        <i class="bi bi-circle-fill"></i> ${dinosaurio.estado}
                    </span>
                    <span class="badge badge-peligro ${dinosaurio.nivelPeligro} ms-2">
                        Peligro: ${dinosaurio.nivelPeligro}
                    </span>
                </div>

                <hr>

                <div class="d-grid gap-2">
                    <button class="btn btn-success btn-sm btn-accion" 
                            onclick="manejarAlimentar(${dinosaurio.id})"
                            ${dinosaurio.estado === ESTADOS.DORMIDO ? 'disabled' : ''}>
                        <i class="bi bi-cup-hot"></i> Alimentar
                    </button>
                    <button class="btn btn-info btn-sm btn-accion" 
                            onclick="manejarDormir(${dinosaurio.id})"
                            ${dinosaurio.estado === ESTADOS.AGRESIVO || dinosaurio.estado === ESTADOS.DORMIDO ? 'disabled' : ''}>
                        <i class="bi bi-moon"></i> ${dinosaurio.estado === ESTADOS.DORMIDO ? 'Despertar' : 'Dormir'}
                    </button>
                    <button class="btn btn-warning btn-sm btn-accion" 
                            onclick="manejarEnfurecer(${dinosaurio.id})"
                            ${dinosaurio.estado === ESTADOS.DORMIDO || dinosaurio.estado === ESTADOS.AGRESIVO ? 'disabled' : ''}>
                        <i class="bi bi-lightning-charge"></i> Enfurecer
                    </button>
                    <button class="btn btn-danger btn-sm btn-accion" 
                            onclick="manejarEliminar(${dinosaurio.id})">
                        <i class="bi bi-trash"></i> Eliminar
                    </button>
                </div>
            </div>
        </div>
    `;

    return card;
}

function renderizarDinosaurios() {
    const container = document.getElementById('dinosaurios-container');
    const sinDinosaurios = document.getElementById('sin-dinosaurios');
    const contador = document.getElementById('contador-dinosaurios');

    const dinosauriosFiltrados = obtenerDinosauriosFiltrados();
    contador.textContent = dinosauriosFiltrados.length;

    container.innerHTML = '';

    if (dinosauriosFiltrados.length === 0) {
        sinDinosaurios.classList.remove('d-none');
    } else {
        sinDinosaurios.classList.add('d-none');
        dinosauriosFiltrados.forEach(dinosaurio => {
            const card = renderizarDinosaurio(dinosaurio);
            container.appendChild(card);
        });
    }

    renderizarEstadisticas();
}

// ============================================
// MANEJO DE ACCIONES
// ============================================
function manejarAlimentar(id) {
    const dinosaurio = estadoParque.dinosaurios.find(dino => dino.id === id);
    if (!dinosaurio) return;

    const resultado = dinosaurio.alimentar();
    mostrarMensaje(resultado.exito, resultado.mensaje);
    renderizarDinosaurios();
}

function manejarDormir(id) {
    const dinosaurio = estadoParque.dinosaurios.find(dino => dino.id === id);
    if (!dinosaurio) return;

    let resultado;
    if (dinosaurio.estado === ESTADOS.DORMIDO) {
        resultado = dinosaurio.despertar();
    } else {
        resultado = dinosaurio.dormir();
    }
    mostrarMensaje(resultado.exito, resultado.mensaje);
    renderizarDinosaurios();
}

function manejarEnfurecer(id) {
    const dinosaurio = estadoParque.dinosaurios.find(dino => dino.id === id);
    if (!dinosaurio) return;

    const resultado = dinosaurio.enfurecer();
    mostrarMensaje(resultado.exito, resultado.mensaje);
    renderizarDinosaurios();
}

function manejarEliminar(id) {
    if (!confirm('¿Está seguro de eliminar este dinosaurio del parque?')) {
        return;
    }

    const resultado = eliminarDinosaurio(id);
    mostrarMensaje(resultado.exito, resultado.mensaje);
    renderizarDinosaurios();
}

// ============================================
// MENSAJES Y FEEDBACK
// ============================================
function mostrarMensaje(exito, mensaje) {
    const alerta = document.getElementById('mensaje-alerta');
    alerta.className = `alert ${exito ? 'alert-success' : 'alert-danger'} d-block`;
    alerta.innerHTML = `
        <i class="bi ${exito ? 'bi-check-circle' : 'bi-exclamation-circle'}"></i>
        ${mensaje}
    `;

    setTimeout(() => {
        alerta.classList.add('d-none');
    }, 5000);
}

function mostrarErrores(errores) {
    // Limpiar errores previos
    document.querySelectorAll('.is-invalid').forEach(el => {
        el.classList.remove('is-invalid');
    });
    document.querySelectorAll('.invalid-feedback').forEach(el => {
        el.textContent = '';
    });

    // Mostrar nuevos errores
    errores.forEach(error => {
        const campo = document.getElementById(error.campo);
        if (campo) {
            campo.classList.add('is-invalid');
            const feedback = campo.nextElementSibling;
            if (feedback && feedback.classList.contains('invalid-feedback')) {
                feedback.textContent = error.mensaje;
            }
        }
    });
}

// ============================================
// EVENTOS
// ============================================
function inicializarEventos() {
    // Formulario de registro
    const formulario = document.getElementById('form-dinosaurio');
    formulario.addEventListener('submit', (e) => {
        e.preventDefault();

        const nombre = document.getElementById('nombre').value;
        const especie = document.getElementById('especie').value;
        const nivelPeligro = document.getElementById('nivel-peligro').value;
        const energia = document.getElementById('energia').value;

        const resultado = crearDinosaurio(nombre, especie, nivelPeligro, energia);

        if (resultado.exito) {
            mostrarMensaje(true, `${resultado.dinosaurio.nombre} ha sido registrado en el parque`);
            formulario.reset();
            renderizarDinosaurios();
        } else {
            mostrarErrores(resultado.errores);
            mostrarMensaje(false, 'Por favor, corrija los errores en el formulario');
        }
    });

    // Filtros
    document.getElementById('filtro-estado').addEventListener('change', renderizarDinosaurios);
    document.getElementById('filtro-peligro').addEventListener('change', renderizarDinosaurios);
    document.getElementById('buscar-nombre').addEventListener('input', renderizarDinosaurios);
    document.getElementById('solo-criticos').addEventListener('change', renderizarDinosaurios);

    // Simulación automática de cambios de estado
    setInterval(() => {
        estadoParque.dinosaurios.forEach(dino => {
            // Si está dormido, no pierde energía
            if (dino.estado === ESTADOS.DORMIDO) return;

            // Pérdida natural de energía (1% cada 10 segundos)
            if (Math.random() < 0.1) {
                dino.actualizarEnergia(dino.energia - 1);
            }
        });
        renderizarDinosaurios();
    }, 10000); // Cada 10 segundos
}

// ============================================
// INICIALIZACIÓN
// ============================================
function inicializar() {
    // Agregar algunos dinosaurios de ejemplo
    crearDinosaurio('Rex', 'Tyrannosaurus Rex', 'alto', 75);
    crearDinosaurio('Trixie', 'Triceratops', 'medio', 60);
    crearDinosaurio('Steggy', 'Stegosaurus', 'bajo', 45);
    crearDinosaurio('Raptor', 'Velociraptor', 'alto', 25);

    inicializarEventos();
    renderizarDinosaurios();
}

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializar);
} else {
    inicializar();
}

