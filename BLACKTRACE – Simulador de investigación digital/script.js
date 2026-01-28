// ============================================
// BLACKTRACE - Simulador de Investigación Digital
// Script de aprendizaje paso a paso
// ============================================

// ============================================
// SECCIÓN 1: VARIABLES Y CONSTANTES
// ============================================

// Variables que pueden cambiar
let investigador = "Agente 007";
let casosResueltos = 0;

// Constantes que NO pueden cambiar
const nombreAgencia = "BLACKTRACE";
const version = "1.0.0";

// ============================================
// SECCIÓN 2: MÓDULO - GESTIÓN DE CASOS
// ============================================

const CasosManager = {
    // Propiedades del objeto
    casos: [],
    contadorId: 1,
    
    // Método: Agregar un nuevo caso
    agregarCaso: function(ip, fecha) {
        // Crear un objeto con la información del caso
        const nuevoCaso = {
            id: this.contadorId++,  // Incrementar el ID automáticamente
            ip: ip,
            fecha: fecha,
            estado: "activo",
            detalles: {
                pais: this.obtenerPaisAleatorio(),
                ciudad: this.obtenerCiudadAleatoria(),
                proveedor: "ISP Local"
            }
        };
        
        // Agregar el caso al array
        this.casos.push(nuevoCaso);
        
        // Guardar en localStorage
        this.guardar();
        
        // Retornar el caso creado
        return nuevoCaso;
    },
    
    // Método: Eliminar un caso por ID
    eliminarCaso: function(id) {
        // Filtrar: mantener solo los casos que NO tengan ese ID
        this.casos = this.casos.filter(caso => caso.id !== id);
        this.guardar();
    },
    
    // Método: Buscar un caso por ID
    obtenerCaso: function(id) {
        // Buscar el primer caso que coincida con el ID
        return this.casos.find(caso => caso.id === id);
    },
    
    // Método: Obtener todos los casos
    obtenerTodosLosCasos: function() {
        return this.casos;
    },
    
    // Método: Guardar casos en localStorage
    guardar: function() {
        // Convertir el array a string JSON y guardarlo
        localStorage.setItem("casos", JSON.stringify(this.casos));
        localStorage.setItem("contadorId", this.contadorId.toString());
    },
    
    // Método: Cargar casos desde localStorage
    cargar: function() {
        // Obtener el string guardado
        const datos = localStorage.getItem("casos");
        const contadorGuardado = localStorage.getItem("contadorId");
        
        // Si hay datos guardados, convertirlos de vuelta a array
        if (datos) {
            this.casos = JSON.parse(datos);
        }
        
        // Restaurar el contador de IDs
        if (contadorGuardado) {
            this.contadorId = parseInt(contadorGuardado);
        }
    },
    
    // Método: Limpiar todos los casos
    limpiarTodos: function() {
        this.casos = [];
        this.contadorId = 1;
        this.guardar();
    },
    
    // Método: Obtener estadísticas
    obtenerEstadisticas: function() {
        return {
            total: this.casos.length,
            activos: this.casos.filter(c => c.estado === "activo").length,
            inactivos: this.casos.filter(c => c.estado === "inactivo").length
        };
    },
    
    // Método auxiliar: Obtener país aleatorio (simulado)
    obtenerPaisAleatorio: function() {
        const paises = ["México", "Estados Unidos", "España", "Argentina", "Colombia"];
        return paises[Math.floor(Math.random() * paises.length)];
    },
    
    // Método auxiliar: Obtener ciudad aleatoria (simulado)
    obtenerCiudadAleatoria: function() {
        const ciudades = ["CDMX", "Buenos Aires", "Madrid", "Bogotá", "Nueva York"];
        return ciudades[Math.floor(Math.random() * ciudades.length)];
    }
};

// ============================================
// SECCIÓN 3: MÓDULO - INTERFAZ DE USUARIO
// ============================================

const UI = {
    // Método: Mostrar resultado de rastreo
    mostrarCaso: function(caso) {
        const div = document.getElementById("resultado");
        
        // Usar template string para crear HTML dinámico
        div.innerHTML = `
            <div class="caso-detalle">
                <h3>✅ Caso #${caso.id} - IP Rastreada</h3>
                <div class="info-grid">
                    <div class="info-item">
                        <strong>IP:</strong> 
                        <span class="valor">${caso.ip}</span>
                    </div>
                    <div class="info-item">
                        <strong>Fecha:</strong> 
                        <span class="valor">${caso.fecha}</span>
                    </div>
                    <div class="info-item">
                        <strong>Estado:</strong> 
                        <span class="valor estado-activo">${caso.estado}</span>
                    </div>
                    <div class="info-item">
                        <strong>País:</strong> 
                        <span class="valor">${caso.detalles.pais}</span>
                    </div>
                    <div class="info-item">
                        <strong>Ciudad:</strong> 
                        <span class="valor">${caso.detalles.ciudad}</span>
                    </div>
                    <div class="info-item">
                        <strong>Proveedor:</strong> 
                        <span class="valor">${caso.detalles.proveedor}</span>
                    </div>
                </div>
            </div>
        `;
        
        // Agregar clase para animación
        div.classList.add("mostrar");
    },
    
    // Método: Mostrar error
    mostrarError: function(mensaje) {
        const div = document.getElementById("resultado");
        div.innerHTML = `
            <div class="error">
                <p>⚠️ ${mensaje}</p>
            </div>
        `;
        div.classList.add("mostrar");
    },
    
    // Método: Limpiar resultado
    limpiar: function() {
        const div = document.getElementById("resultado");
        div.innerHTML = "";
        div.classList.remove("mostrar");
    },
    
    // Método: Mostrar lista de casos
    mostrarListaCasos: function() {
        const div = document.getElementById("lista-casos");
        const casos = CasosManager.obtenerTodosLosCasos();
        
        if (casos.length === 0) {
            div.innerHTML = '<p class="sin-casos">No hay casos registrados aún.</p>';
            return;
        }
        
        // Crear HTML para cada caso
        let html = '<div class="casos-grid">';
        
        // Recorrer cada caso con forEach
        casos.forEach((caso) => {
            html += `
                <div class="caso-card">
                    <div class="caso-header">
                        <span class="caso-id">Caso #${caso.id}</span>
                        <button class="btn-eliminar" onclick="eliminarCaso(${caso.id})">✕</button>
                    </div>
                    <div class="caso-body">
                        <p><strong>IP:</strong> ${caso.ip}</p>
                        <p><strong>Fecha:</strong> ${caso.fecha}</p>
                        <p><strong>Estado:</strong> <span class="estado-activo">${caso.estado}</span></p>
                    </div>
                </div>
            `;
        });
        
        html += '</div>';
        div.innerHTML = html;
    },
    
    // Método: Mostrar estadísticas
    mostrarEstadisticas: function() {
        const div = document.getElementById("stats");
        const stats = CasosManager.obtenerEstadisticas();
        
        div.innerHTML = `
            <div class="stats-grid">
                <div class="stat-item">
                    <div class="stat-numero">${stats.total}</div>
                    <div class="stat-label">Total de Casos</div>
                </div>
                <div class="stat-item">
                    <div class="stat-numero activo">${stats.activos}</div>
                    <div class="stat-label">Casos Activos</div>
                </div>
                <div class="stat-item">
                    <div class="stat-numero inactivo">${stats.inactivos}</div>
                    <div class="stat-label">Casos Inactivos</div>
                </div>
            </div>
        `;
    },
    
    // Método: Actualizar toda la interfaz
    actualizar: function() {
        this.mostrarListaCasos();
        this.mostrarEstadisticas();
    }
};

// ============================================
// SECCIÓN 4: FUNCIONES AUXILIARES
// ============================================

// Función: Validar formato de IP (básico)
function validarIP(ip) {
    // Verificar que no esté vacía
    if (ip === "" || ip.trim() === "") {
        return { valida: false, mensaje: "Por favor ingresa una dirección IP" };
    }
    
    // Verificar que tenga al menos 7 caracteres (IP mínima: 0.0.0.0)
    if (ip.length < 7) {
        return { valida: false, mensaje: "La IP es demasiado corta" };
    }
    
    // Verificar que contenga al menos un punto
    if (!ip.includes(".")) {
        return { valida: false, mensaje: "Formato de IP inválido (debe contener puntos)" };
    }
    
    // Si pasa todas las validaciones
    return { valida: true, mensaje: "IP válida" };
}

// Función: Rastrear IP (función principal)
function rastrearIP() {
    // Obtener el valor del input
    const inputIP = document.getElementById("input-ip");
    const ip = inputIP.value.trim();
    
    // Validar la IP
    const validacion = validarIP(ip);
    
    if (!validacion.valida) {
        UI.mostrarError(validacion.mensaje);
        return;
    }
    
    // Obtener fecha actual
    const fecha = new Date().toLocaleDateString("es-ES", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
    
    // Agregar el caso
    const nuevoCaso = CasosManager.agregarCaso(ip, fecha);
    
    // Mostrar el resultado
    UI.mostrarCaso(nuevoCaso);
    
    // Actualizar la lista y estadísticas
    UI.actualizar();
    
    // Limpiar el input
    inputIP.value = "";
    
    // Mostrar mensaje de éxito en consola (para aprendizaje)
    console.log("✅ Caso agregado:", nuevoCaso);
}

// Función: Eliminar caso (llamada desde el HTML)
function eliminarCaso(id) {
    // Confirmar eliminación
    if (confirm("¿Estás seguro de eliminar este caso?")) {
        CasosManager.eliminarCaso(id);
        UI.actualizar();
        UI.limpiar();
        console.log(`🗑️ Caso #${id} eliminado`);
    }
}

// Función: Limpiar todo el historial
function limpiarHistorial() {
    if (confirm("¿Estás seguro de eliminar TODOS los casos? Esta acción no se puede deshacer.")) {
        CasosManager.limpiarTodos();
        UI.actualizar();
        UI.limpiar();
        console.log("🗑️ Historial limpiado");
    }
}

// ============================================
// SECCIÓN 5: INICIALIZACIÓN Y EVENTOS
// ============================================

// Función principal: Inicializar la aplicación
function iniciar() {
    console.log("🚀 Iniciando BLACKTRACE...");
    console.log(`Agencia: ${nombreAgencia} v${version}`);
    console.log(`Investigador: ${investigador}`);
    
    // Cargar datos guardados
    CasosManager.cargar();
    console.log(`📂 Casos cargados: ${CasosManager.casos.length}`);
    
    // Actualizar la interfaz
    UI.actualizar();
    
    // ============================================
    // CONFIGURAR EVENTOS (Event Listeners)
    // ============================================
    
    // Evento: Click en el botón de rastrear
    const botonRastrear = document.getElementById("btn-rastrear");
    botonRastrear.addEventListener("click", rastrearIP);
    
    // Evento: Presionar Enter en el input
    const inputIP = document.getElementById("input-ip");
    inputIP.addEventListener("keypress", function(evento) {
        // Si se presiona Enter (código 13)
        if (evento.key === "Enter") {
            rastrearIP();
        }
    });
    
    // Evento: Click en el botón de limpiar
    const botonLimpiar = document.getElementById("btn-limpiar");
    botonLimpiar.addEventListener("click", limpiarHistorial);
    
    // Evento: Focus en el input (cuando haces clic en él)
    inputIP.addEventListener("focus", function() {
        this.style.borderColor = "#00ff00";
    });
    
    // Evento: Blur en el input (cuando sales del input)
    inputIP.addEventListener("blur", function() {
        this.style.borderColor = "#333";
    });
    
    console.log("✅ Aplicación iniciada correctamente");
}

// ============================================
// SECCIÓN 6: EJECUTAR CUANDO LA PÁGINA CARGUE
// ============================================

// Esperar a que el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", iniciar);

// También podemos usar window.onload como alternativa:
// window.onload = iniciar;

