// Estado: Array original de elementos (no se modifica)
const elementosOriginales = [
    { id: 1, nombre: 'React', categoria: 'tecnologia', descripcion: 'Biblioteca de JavaScript' },
    { id: 2, nombre: 'Figma', categoria: 'diseño', descripcion: 'Herramienta de diseño' },
    { id: 3, nombre: 'SEO', categoria: 'marketing', descripcion: 'Optimización web' },
    { id: 4, nombre: 'Vue.js', categoria: 'tecnologia', descripcion: 'Framework JavaScript' },
    { id: 5, nombre: 'Photoshop', categoria: 'diseño', descripcion: 'Editor de imágenes' },
    { id: 6, nombre: 'Google Ads', categoria: 'marketing', descripcion: 'Publicidad online' },
    { id: 7, nombre: 'Node.js', categoria: 'tecnologia', descripcion: 'Runtime de JavaScript' },
    { id: 8, nombre: 'Illustrator', categoria: 'diseño', descripcion: 'Diseño vectorial' }
];

// Estado: Categoría filtrada actual
let categoriaFiltro = 'todas';

// Función para renderizar
function render() {
    const app = document.getElementById('app');
    
    const categorias = ['todas', 'tecnologia', 'diseño', 'marketing'];
    
    app.innerHTML = `
        <h1>Filtro Visual</h1>
        <div class="filtros">
            ${categorias.map(cat => `
                <button class="btn-filtro ${categoriaFiltro === cat ? 'activo' : ''}" 
                        onclick="filtrarPorCategoria('${cat}')">
                    ${cat === 'todas' ? 'Todas' : cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
            `).join('')}
        </div>
        <div class="elementos-container" id="elementosContainer"></div>
    `;
    
    const container = document.getElementById('elementosContainer');
    
    elementosOriginales.forEach(elemento => {
        const mostrar = categoriaFiltro === 'todas' || elemento.categoria === categoriaFiltro;
        const elementoDiv = document.createElement('div');
        elementoDiv.className = `elemento ${mostrar ? '' : 'oculto'}`;
        elementoDiv.innerHTML = `
            <div class="elemento-categoria categoria-${elemento.categoria}">${elemento.categoria}</div>
            <div class="elemento-nombre">${elemento.nombre}</div>
            <div class="elemento-descripcion">${elemento.descripcion}</div>
        `;
        container.appendChild(elementoDiv);
    });
}

// Función para filtrar por categoría
function filtrarPorCategoria(categoria) {
    categoriaFiltro = categoria;
    render();
}

// Inicializar
render();

