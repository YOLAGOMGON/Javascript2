// Estado: Array de mensajes
let mensajes = [];

// Función para renderizar toda la interfaz
function render() {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <h1>Panel de Mensajes</h1>
        <div class="formulario">
            <div class="form-group">
                <textarea id="inputMensaje" placeholder="Escribe tu mensaje aquí..."></textarea>
            </div>
            <div class="controles-form">
                <button class="btn btn-agregar" id="btnAgregar">Agregar Mensaje</button>
            </div>
        </div>
        <div class="mensajes-container" id="mensajesContainer"></div>
    `;
    
    const container = document.getElementById('mensajesContainer');
    
    if (mensajes.length === 0) {
        container.innerHTML = '<div class="vacio">No hay mensajes</div>';
    } else {
        mensajes.forEach(mensaje => {
            const mensajeElement = document.createElement('div');
            mensajeElement.className = `mensaje ${mensaje.importante ? 'importante' : ''}`;
            mensajeElement.innerHTML = `
                <div class="mensaje-texto">${mensaje.texto}</div>
                <div class="mensaje-acciones">
                    <button class="btn-marcar" onclick="marcarImportante(${mensaje.id})">
                        ${mensaje.importante ? 'Quitar Importante' : 'Marcar Importante'}
                    </button>
                    <button class="btn-eliminar" onclick="eliminarMensaje(${mensaje.id})">Eliminar</button>
                </div>
            `;
            container.appendChild(mensajeElement);
        });
    }
    
    // Event listener
    document.getElementById('btnAgregar').addEventListener('click', agregarMensaje);
}

// Función para agregar un mensaje
function agregarMensaje() {
    const input = document.getElementById('inputMensaje');
    const texto = input.value.trim();
    
    if (texto === '') return;
    
    const nuevoMensaje = {
        id: Date.now(),
        texto: texto,
        importante: false
    };
    
    mensajes.push(nuevoMensaje);
    input.value = '';
    render();
}

// Función para marcar/desmarcar como importante
function marcarImportante(id) {
    const mensaje = mensajes.find(m => m.id === id);
    if (mensaje) {
        mensaje.importante = !mensaje.importante;
        render();
    }
}

// Función para eliminar un mensaje
function eliminarMensaje(id) {
    mensajes = mensajes.filter(m => m.id !== id);
    render();
}

// Inicializar
render();

