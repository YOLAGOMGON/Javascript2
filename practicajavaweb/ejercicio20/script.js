// Estado central del sistema
let estado = {
    tareas: [
        { id: 1, nombre: 'Tarea ejemplo', categoria: 'trabajo', completada: false, urgente: false }
    ],
    historial: [],
    filtro: 'todas'
};

// Función para mostrar feedback visual
function mostrarFeedback(mensaje) {
    const feedback = document.getElementById('feedback');
    if (feedback) {
        feedback.textContent = mensaje;
        feedback.classList.add('mostrar');
        setTimeout(() => {
            feedback.classList.remove('mostrar');
        }, 2000);
    }
}

// Función para agregar al historial
function agregarHistorial(accion) {
    estado.historial.unshift({
        accion: accion,
        tiempo: new Date().toLocaleTimeString('es-ES')
    });
    if (estado.historial.length > 10) {
        estado.historial.pop();
    }
}

// Función para calcular estadísticas
function calcularEstadisticas() {
    const total = estado.tareas.length;
    const completadas = estado.tareas.filter(t => t.completada).length;
    const pendientes = total - completadas;
    return { total, completadas, pendientes };
}

// Función render() principal
function render() {
    const app = document.getElementById('app');
    const stats = calcularEstadisticas();
    const tareasFiltradas = estado.filtro === 'todas' 
        ? estado.tareas 
        : estado.tareas.filter(t => {
            if (estado.filtro === 'completadas') return t.completada;
            if (estado.filtro === 'pendientes') return !t.completada;
            if (estado.filtro === 'urgentes') return t.urgente;
            return t.categoria === estado.filtro;
        });
    
    app.innerHTML = `
        <div class="header">
            <div class="estadisticas">
                <div class="stat">
                    <div class="stat-label">Total</div>
                    <div class="stat-valor">${stats.total}</div>
                </div>
                <div class="stat">
                    <div class="stat-label">Completadas</div>
                    <div class="stat-valor">${stats.completadas}</div>
                </div>
                <div class="stat">
                    <div class="stat-label">Pendientes</div>
                    <div class="stat-valor">${stats.pendientes}</div>
                </div>
            </div>
            <div class="filtros">
                <button class="btn-filtro ${estado.filtro === 'todas' ? 'activo' : ''}" 
                        onclick="aplicarFiltro('todas')">Todas</button>
                <button class="btn-filtro ${estado.filtro === 'pendientes' ? 'activo' : ''}" 
                        onclick="aplicarFiltro('pendientes')">Pendientes</button>
                <button class="btn-filtro ${estado.filtro === 'completadas' ? 'activo' : ''}" 
                        onclick="aplicarFiltro('completadas')">Completadas</button>
                <button class="btn-filtro ${estado.filtro === 'urgentes' ? 'activo' : ''}" 
                        onclick="aplicarFiltro('urgentes')">Urgentes</button>
            </div>
        </div>
        
        <div class="contenido-principal">
            <div class="panel-izquierdo">
                <div class="formulario">
                    <h2 style="margin-bottom: 20px; color: #333;">Nueva Tarea</h2>
                    <form id="formTarea">
                        <div class="form-group">
                            <label for="nombre">Nombre:</label>
                            <input type="text" id="nombre" required>
                        </div>
                        <div class="form-group">
                            <label for="categoria">Categoría:</label>
                            <select id="categoria" required>
                                <option value="trabajo">Trabajo</option>
                                <option value="personal">Personal</option>
                                <option value="estudio">Estudio</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>
                                <input type="checkbox" id="urgente"> Marcar como urgente
                            </label>
                        </div>
                        <button type="submit" class="btn-agregar">Agregar Tarea</button>
                    </form>
                </div>
                
                <div class="lista-tareas">
                    <h2 style="margin-bottom: 20px; color: #333;">Tareas (${tareasFiltradas.length})</h2>
                    <div id="tareasLista"></div>
                </div>
            </div>
            
            <div class="panel-derecho">
                <div class="historial">
                    <h2 style="margin-bottom: 15px; color: #333;">Historial</h2>
                    <div id="historialLista"></div>
                </div>
            </div>
        </div>
        
        <div class="feedback" id="feedback"></div>
    `;
    
    // Renderizar tareas
    const tareasLista = document.getElementById('tareasLista');
    if (tareasFiltradas.length === 0) {
        tareasLista.innerHTML = '<div class="vacio">No hay tareas</div>';
    } else {
        tareasFiltradas.forEach(tarea => {
            const tareaDiv = document.createElement('div');
            tareaDiv.className = `tarea ${tarea.completada ? 'completada' : ''} ${tarea.urgente ? 'urgente' : ''}`;
            tareaDiv.innerHTML = `
                <div class="tarea-header">
                    <span class="tarea-nombre">${tarea.nombre}</span>
                    <span class="tarea-categoria">${tarea.categoria}</span>
                </div>
                <div class="tarea-acciones">
                    ${!tarea.completada ? 
                        `<button class="btn-accion btn-completar" onclick="completarTarea(${tarea.id})">Completar</button>` 
                        : ''}
                    <button class="btn-accion btn-eliminar" onclick="eliminarTarea(${tarea.id})">Eliminar</button>
                </div>
            `;
            tareasLista.appendChild(tareaDiv);
        });
    }
    
    // Renderizar historial
    const historialLista = document.getElementById('historialLista');
    if (estado.historial.length === 0) {
        historialLista.innerHTML = '<div class="vacio" style="padding: 20px;">Sin historial</div>';
    } else {
        estado.historial.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'historial-item';
            itemDiv.textContent = `${item.accion} - ${item.tiempo}`;
            historialLista.appendChild(itemDiv);
        });
    }
    
    // Event listeners
    document.getElementById('formTarea').addEventListener('submit', agregarTarea);
}

// Función para agregar tarea
function agregarTarea(e) {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value;
    const categoria = document.getElementById('categoria').value;
    const urgente = document.getElementById('urgente').checked;
    
    const nuevaTarea = {
        id: Date.now(),
        nombre: nombre,
        categoria: categoria,
        completada: false,
        urgente: urgente
    };
    
    estado.tareas.push(nuevaTarea);
    agregarHistorial(`Tarea "${nombre}" agregada`);
    mostrarFeedback('Tarea agregada exitosamente');
    render();
}

// Función para completar tarea
function completarTarea(id) {
    const tarea = estado.tareas.find(t => t.id === id);
    if (tarea) {
        tarea.completada = true;
        agregarHistorial(`Tarea "${tarea.nombre}" completada`);
        mostrarFeedback('Tarea completada');
        render();
    }
}

// Función para eliminar tarea
function eliminarTarea(id) {
    const tarea = estado.tareas.find(t => t.id === id);
    if (tarea) {
        estado.tareas = estado.tareas.filter(t => t.id !== id);
        agregarHistorial(`Tarea "${tarea.nombre}" eliminada`);
        mostrarFeedback('Tarea eliminada');
        render();
    }
}

// Función para aplicar filtro
function aplicarFiltro(filtro) {
    estado.filtro = filtro;
    render();
}

// Inicializar
render();

