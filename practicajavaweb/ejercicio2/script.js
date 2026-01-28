// Estado: Array de perfiles
let perfiles = [];

// Función para renderizar toda la interfaz
function render() {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <h1>Constructor de Perfiles</h1>
        <div class="formulario">
            <form id="formPerfil">
                <div class="form-group">
                    <label for="nombre">Nombre:</label>
                    <input type="text" id="nombre" required>
                </div>
                <div class="form-group">
                    <label for="edad">Edad:</label>
                    <input type="number" id="edad" required>
                </div>
                <div class="form-group">
                    <label for="profesion">Profesión:</label>
                    <input type="text" id="profesion" required>
                </div>
                <button type="submit" class="btn-submit">Crear Perfil</button>
            </form>
        </div>
        <div class="perfiles-container" id="perfilesContainer"></div>
    `;
    
    // Renderizar perfiles
    const container = document.getElementById('perfilesContainer');
    
    if (perfiles.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #666; grid-column: 1/-1;">No hay perfiles creados aún</p>';
    } else {
        perfiles.forEach(perfil => {
            const perfilElement = document.createElement('div');
            perfilElement.className = 'perfil';
            perfilElement.innerHTML = `
                <div class="perfil-header">
                    <span class="perfil-nombre">${perfil.nombre}</span>
                    <button class="btn-eliminar" onclick="eliminarPerfil(${perfil.id})">Eliminar</button>
                </div>
                <div class="perfil-info">
                    <span class="perfil-label">Edad:</span>
                    <span class="perfil-valor">${perfil.edad} años</span>
                </div>
                <div class="perfil-info">
                    <span class="perfil-label">Profesión:</span>
                    <span class="perfil-valor">${perfil.profesion}</span>
                </div>
            `;
            container.appendChild(perfilElement);
        });
    }
    
    // Event listener para el formulario
    document.getElementById('formPerfil').addEventListener('submit', crearPerfil);
}

// Función para crear un nuevo perfil
function crearPerfil(e) {
    e.preventDefault();
    
    const nombre = document.getElementById('nombre').value;
    const edad = document.getElementById('edad').value;
    const profesion = document.getElementById('profesion').value;
    
    const nuevoPerfil = {
        id: Date.now(),
        nombre: nombre,
        edad: parseInt(edad),
        profesion: profesion
    };
    
    perfiles.push(nuevoPerfil);
    render();
}

// Función para eliminar un perfil
function eliminarPerfil(id) {
    perfiles = perfiles.filter(p => p.id !== id);
    render();
}

// Inicializar
render();

