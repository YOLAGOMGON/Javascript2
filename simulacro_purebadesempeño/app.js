// Main Application
import { auth } from './auth.js';
import { state } from './state.js';
import { pokeAPI } from './api.js';

class App {
    constructor() {
        this.currentView = 'login';
        this.currentTeamEdit = null;
        this.init();
    }

    init() {
        // Check if user is already logged in
        if (auth.checkAuth()) {
            this.showView('dashboard');
            this.showNavbar();
        } else {
            this.showView('login');
        }

        this.setupEventListeners();
        this.loadInitialData();
    }

    setupEventListeners() {
        // Login form
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        // Register form
        const registerForm = document.getElementById('register-form');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => this.handleRegister(e));
        }

        // Navigation links
        document.querySelectorAll('[data-view]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const view = link.getAttribute('data-view');
                this.showView(view);
            });
        });

        // Logout button
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.handleLogout());
        }

        // Register button
        const registerBtn = document.getElementById('register-btn');
        if (registerBtn) {
            registerBtn.addEventListener('click', () => this.showView('register'));
        }

        // Back to login
        const backToLogin = document.getElementById('back-to-login');
        if (backToLogin) {
            backToLogin.addEventListener('click', () => this.showView('login'));
        }

        // Demo users
        document.querySelectorAll('.demo-user').forEach(user => {
            user.addEventListener('click', () => {
                const email = user.getAttribute('data-email');
                const password = user.getAttribute('data-password');
                document.getElementById('login-email').value = email;
                document.getElementById('login-password').value = password;
            });
        });

        // Pokemon search
        const searchBtn = document.getElementById('search-btn');
        if (searchBtn) {
            searchBtn.addEventListener('click', () => this.handleSearch());
        }

        const searchInput = document.getElementById('pokemon-search');
        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.handleSearch();
                }
            });
        }

        // Type filter
        const typeFilter = document.getElementById('type-filter');
        if (typeFilter) {
            typeFilter.addEventListener('change', () => this.handleTypeFilter());
        }

        // Modal close
        document.querySelectorAll('.close-modal').forEach(btn => {
            btn.addEventListener('click', () => this.closeModal());
        });

        // Close modal when clicking outside
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal();
                }
            });
        });

        // Create team button
        const createTeamBtn = document.getElementById('create-team-btn');
        if (createTeamBtn) {
            createTeamBtn.addEventListener('click', () => this.showTeamModal());
        }

        // Team form
        const teamForm = document.getElementById('team-form');
        if (teamForm) {
            teamForm.addEventListener('submit', (e) => this.handleTeamSubmit(e));
        }
    }

    loadInitialData() {
        // Load Pokemon types for filter
        this.loadTypes();
    }

    async loadTypes() {
        try {
            const types = await pokeAPI.getTypes();
            const typeFilter = document.getElementById('type-filter');
            if (typeFilter) {
                types.forEach(type => {
                    const option = document.createElement('option');
                    option.value = type;
                    option.textContent = type.charAt(0).toUpperCase() + type.slice(1);
                    typeFilter.appendChild(option);
                });
            }
        } catch (error) {
            console.error('Error loading types:', error);
        }
    }

    // View Management
    showView(viewName) {
        // Hide all views
        document.querySelectorAll('.view').forEach(view => {
            view.classList.add('hidden');
        });

        // Show target view
        const targetView = document.getElementById(`${viewName}-view`);
        if (targetView) {
            targetView.classList.remove('hidden');
            this.currentView = viewName;
        }

        // Load view data
        this.loadViewData(viewName);
    }

    showNavbar() {
        const navbar = document.getElementById('navbar');
        if (navbar) {
            navbar.classList.remove('hidden');
        }

        // Show/hide admin link
        const adminLink = document.querySelector('.admin-only');
        if (adminLink) {
            if (auth.isAdmin()) {
                adminLink.classList.remove('hidden');
            } else {
                adminLink.classList.add('hidden');
            }
        }
    }

    hideNavbar() {
        const navbar = document.getElementById('navbar');
        if (navbar) {
            navbar.classList.add('hidden');
        }
    }

    loadViewData(viewName) {
        switch (viewName) {
            case 'dashboard':
                this.loadDashboard();
                break;
            case 'catalog':
                this.loadCatalog();
                break;
            case 'collection':
                this.loadCollection();
                break;
            case 'teams':
                this.loadTeams();
                break;
            case 'profile':
                this.loadProfile();
                break;
            case 'admin':
                if (auth.isAdmin()) {
                    this.loadAdmin();
                } else {
                    this.showView('dashboard');
                }
                break;
        }
    }

    // Authentication Handlers
    handleLogin(e) {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        const errorDiv = document.getElementById('login-error');

        try {
            const user = auth.login(email, password);
            errorDiv.classList.add('hidden');
            this.showView('dashboard');
            this.showNavbar();
        } catch (error) {
            errorDiv.textContent = error.message;
            errorDiv.classList.remove('hidden');
        }
    }

    handleRegister(e) {
        e.preventDefault();
        const name = document.getElementById('register-name').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;
        const role = document.getElementById('register-role').value;
        const errorDiv = document.getElementById('register-error');

        try {
            auth.register(name, email, password, role);
            errorDiv.classList.add('hidden');
            alert('Usuario registrado exitosamente. Por favor, inicia sesión.');
            this.showView('login');
        } catch (error) {
            errorDiv.textContent = error.message;
            errorDiv.classList.remove('hidden');
        }
    }

    handleLogout() {
        if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
            auth.logout();
            this.hideNavbar();
            this.showView('login');
        }
    }

    // Dashboard
    loadDashboard() {
        const stats = state.getUserStats();
        document.getElementById('stat-collection').textContent = stats.collectionCount;
        document.getElementById('stat-teams').textContent = stats.teamsCount;
        document.getElementById('stat-favorites').textContent = stats.favoriteCount;
    }

    // Catalog
    async loadCatalog() {
        const grid = document.getElementById('pokemon-grid');
        const spinner = document.getElementById('loading-spinner');
        const errorDiv = document.getElementById('error-message');

        grid.innerHTML = '';
        errorDiv.classList.add('hidden');
        spinner.classList.remove('hidden');

        try {
            const pokemonList = await pokeAPI.getPokemonList();
            spinner.classList.add('hidden');
            
            // Load first 20 for performance
            const limitedList = pokemonList.slice(0, 20);
            for (const pokemon of limitedList) {
                const detail = await pokeAPI.getPokemonDetail(pokemon.name);
                this.renderPokemonCard(detail, grid);
            }
        } catch (error) {
            spinner.classList.add('hidden');
            errorDiv.textContent = error.message;
            errorDiv.classList.remove('hidden');
        }
    }

    async handleSearch() {
        const query = document.getElementById('pokemon-search').value.trim();
        const grid = document.getElementById('pokemon-grid');
        const spinner = document.getElementById('loading-spinner');
        const errorDiv = document.getElementById('error-message');

        if (!query) {
            this.loadCatalog();
            return;
        }

        grid.innerHTML = '';
        errorDiv.classList.add('hidden');
        spinner.classList.remove('hidden');

        try {
            const results = await pokeAPI.searchPokemon(query);
            spinner.classList.add('hidden');
            
            if (results.length === 0) {
                errorDiv.textContent = 'No se encontraron Pokémon';
                errorDiv.classList.remove('hidden');
            } else {
                results.forEach(pokemon => {
                    this.renderPokemonCard(pokemon, grid);
                });
            }
        } catch (error) {
            spinner.classList.add('hidden');
            errorDiv.textContent = error.message;
            errorDiv.classList.remove('hidden');
        }
    }

    async handleTypeFilter() {
        const type = document.getElementById('type-filter').value;
        const grid = document.getElementById('pokemon-grid');
        const spinner = document.getElementById('loading-spinner');
        const errorDiv = document.getElementById('error-message');

        if (!type) {
            this.loadCatalog();
            return;
        }

        grid.innerHTML = '';
        errorDiv.classList.add('hidden');
        spinner.classList.remove('hidden');

        try {
            const results = await pokeAPI.filterPokemonByType(type);
            spinner.classList.add('hidden');
            
            if (results.length === 0) {
                errorDiv.textContent = 'No se encontraron Pokémon de este tipo';
                errorDiv.classList.remove('hidden');
            } else {
                results.forEach(pokemon => {
                    this.renderPokemonCard(pokemon, grid);
                });
            }
        } catch (error) {
            spinner.classList.add('hidden');
            errorDiv.textContent = error.message;
            errorDiv.classList.remove('hidden');
        }
    }

    renderPokemonCard(pokemon, container) {
        const card = document.createElement('div');
        card.className = 'pokemon-card';
        card.innerHTML = `
            <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}" loading="lazy">
            <h3>${pokemon.name}</h3>
            <div class="pokemon-types">
                ${pokemon.types.map(t => 
                    `<span class="type-badge type-${t.type.name}">${t.type.name}</span>`
                ).join('')}
            </div>
            <div class="pokemon-actions">
                <button class="btn btn-primary btn-small" onclick="app.showPokemonDetail('${pokemon.name}')">
                    Ver Detalle
                </button>
                <button class="btn btn-secondary btn-small" onclick="app.addToCollection('${pokemon.name}')">
                    Agregar
                </button>
            </div>
        `;
        container.appendChild(card);
    }

    async showPokemonDetail(name) {
        const modal = document.getElementById('pokemon-modal');
        const detailDiv = document.getElementById('pokemon-detail');
        const spinner = document.getElementById('loading-spinner');

        modal.classList.remove('hidden');
        detailDiv.innerHTML = '';
        detailDiv.appendChild(spinner);
        spinner.classList.remove('hidden');

        try {
            const pokemon = await pokeAPI.getPokemonDetail(name);
            const species = await pokeAPI.getPokemonSpecies(name);
            
            spinner.classList.add('hidden');
            
            const imageUrl = pokemon.sprites.other?.['official-artwork']?.front_default 
                || pokemon.sprites.front_default;

            detailDiv.innerHTML = `
                <div class="pokemon-detail-header">
                    <img src="${imageUrl}" alt="${pokemon.name}">
                    <h2>${pokemon.name}</h2>
                    <div class="pokemon-types">
                        ${pokemon.types.map(t => 
                            `<span class="type-badge type-${t.type.name}">${t.type.name}</span>`
                        ).join('')}
                    </div>
                </div>
                <div class="pokemon-stats">
                    <h3>Estadísticas</h3>
                    ${pokemon.stats.map(stat => {
                        const statName = stat.stat.name.replace('-', ' ');
                        const maxStat = 255;
                        const percentage = (stat.base_stat / maxStat) * 100;
                        return `
                            <div class="stat-row">
                                <span class="stat-label">${statName}</span>
                                <div class="stat-bar-container">
                                    <div class="stat-bar" style="width: ${percentage}%"></div>
                                </div>
                                <span>${stat.base_stat}</span>
                            </div>
                        `;
                    }).join('')}
                </div>
                <div class="pokemon-info">
                    <p><strong>Altura:</strong> ${pokemon.height / 10}m</p>
                    <p><strong>Peso:</strong> ${pokemon.weight / 10}kg</p>
                    <p><strong>Experiencia Base:</strong> ${pokemon.base_experience}</p>
                    <h3>Habilidades</h3>
                    <ul>
                        ${pokemon.abilities.map(a => 
                            `<li>${a.ability.name}${a.is_hidden ? ' (Oculta)' : ''}</li>`
                        ).join('')}
                    </ul>
                </div>
                <div class="pokemon-actions" style="margin-top: 1rem;">
                    <button class="btn btn-primary" onclick="app.addToCollection('${pokemon.name}')">
                        Agregar a Colección
                    </button>
                </div>
            `;
        } catch (error) {
            spinner.classList.add('hidden');
            detailDiv.innerHTML = `<div class="error-message">${error.message}</div>`;
        }
    }

    closeModal() {
        const pokemonModal = document.getElementById('pokemon-modal');
        const teamModal = document.getElementById('team-modal');
        if (pokemonModal) pokemonModal.classList.add('hidden');
        if (teamModal) teamModal.classList.add('hidden');
        this.currentTeamEdit = null;
    }

    async addToCollection(name) {
        try {
            const pokemon = await pokeAPI.getPokemonDetail(name);
            const added = state.addToCollection(pokemon);
            
            if (added) {
                this.showNotification(`${pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)} agregado a tu colección`, 'success');
                if (this.currentView === 'collection') {
                    this.loadCollection();
                }
                this.loadDashboard();
            } else {
                this.showNotification(`${pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)} ya está en tu colección`, 'warning');
            }
        } catch (error) {
            this.showNotification(`Error: ${error.message}`, 'error');
        }
    }

    showNotification(message, type = 'info') {
        // Simple notification - could be enhanced with a toast library
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            border-radius: 0.5rem;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
            z-index: 3000;
            animation: slideIn 0.3s ease-out;
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Collection
    loadCollection() {
        const grid = document.getElementById('collection-grid');
        const emptyState = document.getElementById('empty-collection');
        const collection = state.getCollection();

        grid.innerHTML = '';

        if (collection.length === 0) {
            emptyState.classList.remove('hidden');
        } else {
            emptyState.classList.add('hidden');
            collection.forEach(pokemon => {
                this.renderCollectionCard(pokemon, grid);
            });
        }
    }

    renderCollectionCard(pokemon, container) {
        const card = document.createElement('div');
        card.className = 'pokemon-card';
        card.innerHTML = `
            <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}" loading="lazy">
            <h3>${pokemon.name}</h3>
            <div class="pokemon-types">
                ${pokemon.types.map(t => 
                    `<span class="type-badge type-${t.type.name}">${t.type.name}</span>`
                ).join('')}
            </div>
            <div class="pokemon-actions">
                <button class="btn btn-primary btn-small" onclick="app.showPokemonDetail('${pokemon.name}')">
                    Ver Detalle
                </button>
                <button class="btn btn-secondary btn-small" onclick="app.removeFromCollection(${pokemon.id})">
                    Eliminar
                </button>
            </div>
        `;
        container.appendChild(card);
    }

    removeFromCollection(pokemonId) {
        if (confirm('¿Estás seguro de que deseas eliminar este Pokémon de tu colección?')) {
            state.removeFromCollection(pokemonId);
            this.loadCollection();
            this.loadDashboard();
            this.showNotification('Pokémon eliminado de tu colección', 'success');
        }
    }

    // Teams
    loadTeams() {
        const teamsList = document.getElementById('teams-list');
        const teams = state.getTeams();

        teamsList.innerHTML = '';

        if (teams.length === 0) {
            teamsList.innerHTML = '<p class="empty-state">No tienes equipos creados aún.</p>';
        } else {
            teams.forEach(team => {
                this.renderTeamCard(team, teamsList);
            });
        }
    }

    renderTeamCard(team, container) {
        const collection = state.getCollection();
        const teamPokemon = team.pokemonIds
            .map(id => collection.find(p => p.id === id))
            .filter(p => p !== undefined);

        const card = document.createElement('div');
        card.className = 'team-card';
        card.innerHTML = `
            <h3>${team.name}</h3>
            <div class="team-pokemon-grid">
                ${Array.from({ length: 6 }).map((_, i) => {
                    const pokemon = teamPokemon[i];
                    if (pokemon) {
                        return `
                            <div class="team-pokemon-item">
                                <strong>${pokemon.name}</strong>
                            </div>
                        `;
                    } else {
                        return '<div class="team-pokemon-item empty">Vacío</div>';
                    }
                }).join('')}
            </div>
            <div class="team-actions">
                <button class="btn btn-primary btn-small" onclick="app.editTeam('${team.id}')">
                    Editar
                </button>
                <button class="btn btn-secondary btn-small" onclick="app.deleteTeam('${team.id}')">
                    Eliminar
                </button>
            </div>
        `;
        container.appendChild(card);
    }

    showTeamModal(teamId = null) {
        const modal = document.getElementById('team-modal');
        const title = document.getElementById('team-modal-title');
        const form = document.getElementById('team-form');
        const nameInput = document.getElementById('team-name');
        const selectionDiv = document.getElementById('team-pokemon-selection');
        const listDiv = document.getElementById('team-pokemon-list');

        this.currentTeamEdit = teamId;
        
        if (teamId) {
            const team = state.getTeams().find(t => t.id === teamId);
            title.textContent = 'Editar Equipo';
            nameInput.value = team.name;
            this.loadTeamPokemonSelection(team.pokemonIds);
        } else {
            title.textContent = 'Crear Equipo';
            nameInput.value = '';
            this.loadTeamPokemonSelection([]);
        }

        modal.classList.remove('hidden');
    }

    loadTeamPokemonSelection(selectedIds = []) {
        const collection = state.getCollection();
        const listDiv = document.getElementById('team-pokemon-list');

        listDiv.innerHTML = '';

        if (collection.length === 0) {
            listDiv.innerHTML = '<p>No tienes Pokémon en tu colección. Agrega algunos primero.</p>';
            return;
        }

        collection.forEach(pokemon => {
            const isSelected = selectedIds.includes(pokemon.id);
            const card = document.createElement('div');
            card.className = 'pokemon-card';
            card.innerHTML = `
                <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}" loading="lazy">
                <h3>${pokemon.name}</h3>
                <input type="checkbox" ${isSelected ? 'checked' : ''} 
                       data-pokemon-id="${pokemon.id}" 
                       onchange="app.updateTeamSelection()">
            `;
            listDiv.appendChild(card);
        });
    }

    updateTeamSelection() {
        // This will be called when checkboxes change
        // The actual selection is handled in handleTeamSubmit
    }

    handleTeamSubmit(e) {
        e.preventDefault();
        const nameInput = document.getElementById('team-name');
        const teamName = nameInput.value.trim();

        if (!teamName) {
            alert('Por favor ingresa un nombre para el equipo');
            return;
        }

        const checkboxes = document.querySelectorAll('#team-pokemon-list input[type="checkbox"]:checked');
        const selectedIds = Array.from(checkboxes).map(cb => parseInt(cb.getAttribute('data-pokemon-id')));

        if (selectedIds.length > 6) {
            alert('Un equipo puede tener máximo 6 Pokémon');
            return;
        }

        if (this.currentTeamEdit) {
            state.updateTeam(this.currentTeamEdit, teamName, selectedIds);
            this.showNotification('Equipo actualizado exitosamente', 'success');
        } else {
            state.createTeam(teamName, selectedIds);
            this.showNotification('Equipo creado exitosamente', 'success');
        }

        this.closeModal();
        this.loadTeams();
        this.loadDashboard();
    }

    editTeam(teamId) {
        this.showTeamModal(teamId);
    }

    deleteTeam(teamId) {
        if (confirm('¿Estás seguro de que deseas eliminar este equipo?')) {
            state.deleteTeam(teamId);
            this.loadTeams();
            this.loadDashboard();
            this.showNotification('Equipo eliminado', 'success');
        }
    }

    // Profile
    loadProfile() {
        const user = auth.getCurrentUser();
        document.getElementById('profile-name').textContent = user.name;
        document.getElementById('profile-email').textContent = user.email;
        document.getElementById('profile-role').textContent = 
            user.role === 'admin' ? 'Administrador' : 'Entrenador';

        const stats = state.getUserStats();
        document.getElementById('profile-collection-count').textContent = stats.collectionCount;
        document.getElementById('profile-teams-count').textContent = stats.teamsCount;
    }

    // Admin
    loadAdmin() {
        const stats = state.getAdminStats();
        
        document.getElementById('admin-total-users').textContent = stats.totalUsers;
        document.getElementById('admin-total-pokemon').textContent = stats.totalPokemon;

        const typesList = document.getElementById('admin-types-list');
        typesList.innerHTML = stats.mostCommonTypes.map(t => 
            `<div>${t.type}: ${t.count}</div>`
        ).join('');

        this.loadAdminTrainers();
        this.loadAdminCollections();
    }

    loadAdminTrainers() {
        const trainers = state.getAllUsers();
        const list = document.getElementById('admin-trainers-list');
        
        list.innerHTML = trainers.map(trainer => {
            const trainerStats = state.getUserStats(trainer.id);
            return `
                <div class="admin-item">
                    <div>
                        <strong>${trainer.name}</strong><br>
                        <small>${trainer.email}</small><br>
                        <small>Pokémon: ${trainerStats.collectionCount} | Equipos: ${trainerStats.teamsCount}</small>
                    </div>
                </div>
            `;
        }).join('');
    }

    loadAdminCollections() {
        const allCollections = state.getAllCollections();
        const list = document.getElementById('admin-collections-list');
        
        let html = '';
        Object.entries(allCollections).forEach(([userId, pokemon]) => {
            const user = state.users.find(u => u.id === userId);
            if (user && pokemon.length > 0) {
                html += `
                    <div class="admin-item">
                        <div>
                            <strong>${user.name}</strong><br>
                            <small>${pokemon.length} Pokémon</small>
                        </div>
                        <button class="btn btn-secondary btn-small" 
                                onclick="app.viewUserCollection('${userId}')">
                            Ver
                        </button>
                    </div>
                `;
            }
        });

        list.innerHTML = html || '<p>No hay colecciones registradas</p>';
    }

    viewUserCollection(userId) {
        // This could open a modal or navigate to a view
        const collection = state.getCollection(userId);
        const user = state.users.find(u => u.id === userId);
        alert(`${user.name} tiene ${collection.length} Pokémon en su colección`);
    }
}

// Initialize app
const app = new App();

// Make app globally available for onclick handlers
window.app = app;

