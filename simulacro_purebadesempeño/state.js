// Central State Management
class State {
    constructor() {
        this.currentUser = null;
        this.pokemonList = [];
        this.pokemonCache = new Map();
        this.collections = this.loadFromStorage('collections') || {};
        this.teams = this.loadFromStorage('teams') || {};
        this.users = this.loadFromStorage('users') || this.initializeUsers();
    }

    initializeUsers() {
        const defaultUsers = [
            {
                id: '1',
                name: 'Administrador',
                email: 'admin@pokemanager.com',
                password: 'admin123',
                role: 'admin'
            },
            {
                id: '2',
                name: 'Ash Ketchum',
                email: 'ash@pokemanager.com',
                password: 'trainer123',
                role: 'trainer'
            },
            {
                id: '3',
                name: 'Misty',
                email: 'misty@pokemanager.com',
                password: 'trainer123',
                role: 'trainer'
            }
        ];
        this.saveToStorage('users', defaultUsers);
        return defaultUsers;
    }

    // Storage helpers
    saveToStorage(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
        } catch (error) {
            console.error('Error saving to localStorage:', error);
        }
    }

    loadFromStorage(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error loading from localStorage:', error);
            return null;
        }
    }

    // User management
    setCurrentUser(user) {
        this.currentUser = user;
        this.saveToStorage('currentUser', user);
    }

    getCurrentUser() {
        if (!this.currentUser) {
            this.currentUser = this.loadFromStorage('currentUser');
        }
        return this.currentUser;
    }

    clearCurrentUser() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
    }

    // Pokemon collection
    addToCollection(pokemon) {
        const userId = this.currentUser.id;
        if (!this.collections[userId]) {
            this.collections[userId] = [];
        }

        // Check if already exists
        const exists = this.collections[userId].some(p => p.id === pokemon.id);
        if (exists) {
            return false;
        }

        const collectionItem = {
            ...pokemon,
            trainerId: userId,
            addedAt: new Date().toISOString()
        };

        this.collections[userId].push(collectionItem);
        this.saveToStorage('collections', this.collections);
        return true;
    }

    removeFromCollection(pokemonId) {
        const userId = this.currentUser.id;
        if (this.collections[userId]) {
            this.collections[userId] = this.collections[userId].filter(
                p => p.id !== pokemonId
            );
            this.saveToStorage('collections', this.collections);
            return true;
        }
        return false;
    }

    getCollection(userId = null) {
        const id = userId || this.currentUser?.id;
        return this.collections[id] || [];
    }

    // Teams management
    createTeam(teamName, pokemonIds) {
        const userId = this.currentUser.id;
        if (!this.teams[userId]) {
            this.teams[userId] = [];
        }

        const team = {
            id: Date.now().toString(),
            name: teamName,
            pokemonIds: pokemonIds,
            trainerId: userId,
            createdAt: new Date().toISOString()
        };

        this.teams[userId].push(team);
        this.saveToStorage('teams', this.teams);
        return team;
    }

    updateTeam(teamId, teamName, pokemonIds) {
        const userId = this.currentUser.id;
        if (this.teams[userId]) {
            const teamIndex = this.teams[userId].findIndex(t => t.id === teamId);
            if (teamIndex !== -1) {
                this.teams[userId][teamIndex] = {
                    ...this.teams[userId][teamIndex],
                    name: teamName,
                    pokemonIds: pokemonIds
                };
                this.saveToStorage('teams', this.teams);
                return true;
            }
        }
        return false;
    }

    deleteTeam(teamId) {
        const userId = this.currentUser.id;
        if (this.teams[userId]) {
            this.teams[userId] = this.teams[userId].filter(t => t.id !== teamId);
            this.saveToStorage('teams', this.teams);
            return true;
        }
        return false;
    }

    getTeams(userId = null) {
        const id = userId || this.currentUser?.id;
        return this.teams[id] || [];
    }

    // Pokemon cache
    cachePokemon(name, data) {
        this.pokemonCache.set(name.toLowerCase(), data);
    }

    getCachedPokemon(name) {
        return this.pokemonCache.get(name.toLowerCase());
    }

    // Statistics
    getUserStats(userId = null) {
        const id = userId || this.currentUser?.id;
        const collection = this.getCollection(id);
        const teams = this.getTeams(id);

        return {
            collectionCount: collection.length,
            teamsCount: teams.length,
            favoriteCount: collection.filter(p => p.favorite).length
        };
    }

    getAllCollections() {
        return this.collections;
    }

    getAllUsers() {
        return this.users.filter(u => u.role === 'trainer');
    }

    getAdminStats() {
        const allCollections = Object.values(this.collections).flat();
        const allUsers = this.users;
        const trainers = this.getAllUsers();

        // Count types
        const typeCounts = {};
        allCollections.forEach(pokemon => {
            if (pokemon.types) {
                pokemon.types.forEach(type => {
                    const typeName = type.type?.name || type;
                    typeCounts[typeName] = (typeCounts[typeName] || 0) + 1;
                });
            }
        });

        const mostCommonTypes = Object.entries(typeCounts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([type, count]) => ({ type, count }));

        return {
            totalUsers: allUsers.length,
            totalTrainers: trainers.length,
            totalPokemon: allCollections.length,
            mostCommonTypes
        };
    }

    // Remove pokemon from all collections (admin)
    removePokemonFromAllCollections(pokemonId) {
        let removed = 0;
        Object.keys(this.collections).forEach(userId => {
            const before = this.collections[userId].length;
            this.collections[userId] = this.collections[userId].filter(
                p => p.id !== pokemonId
            );
            const after = this.collections[userId].length;
            removed += (before - after);
        });
        this.saveToStorage('collections', this.collections);
        return removed;
    }
}

// Export singleton instance
export const state = new State();

