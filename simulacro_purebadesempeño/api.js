// PokeAPI Integration Module
import { state } from './state.js';

const BASE_URL = 'https://pokeapi.co/api/v2';

class PokeAPI {
    constructor() {
        this.baseUrl = BASE_URL;
    }

    // Fetch with error handling
    async fetchData(url) {
        try {
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Error fetching data:', error);
            throw error;
        }
    }

    // Get list of Pokemon (first 151)
    async getPokemonList(limit = 151) {
        try {
            const url = `${this.baseUrl}/pokemon?limit=${limit}`;
            const data = await this.fetchData(url);
            
            // Store basic list
            state.pokemonList = data.results;
            
            return data.results;
        } catch (error) {
            throw new Error('Error al cargar la lista de Pokémon');
        }
    }

    // Get Pokemon details by name or ID
    async getPokemonDetail(nameOrId) {
        // Check cache first
        const cached = state.getCachedPokemon(nameOrId);
        if (cached) {
            return cached;
        }

        try {
            const url = `${this.baseUrl}/pokemon/${nameOrId}`;
            const data = await this.fetchData(url);

            // Transform data to our format
            const pokemon = {
                id: data.id,
                name: data.name,
                sprites: {
                    front_default: data.sprites.front_default,
                    front_shiny: data.sprites.front_shiny,
                    other: {
                        'official-artwork': {
                            front_default: data.sprites.other?.['official-artwork']?.front_default
                        }
                    }
                },
                types: data.types.map(t => ({
                    slot: t.slot,
                    type: {
                        name: t.type.name,
                        url: t.type.url
                    }
                })),
                stats: data.stats.map(s => ({
                    base_stat: s.base_stat,
                    effort: s.effort,
                    stat: {
                        name: s.stat.name,
                        url: s.stat.url
                    }
                })),
                abilities: data.abilities.map(a => ({
                    ability: {
                        name: a.ability.name,
                        url: a.ability.url
                    },
                    is_hidden: a.is_hidden,
                    slot: a.slot
                })),
                height: data.height,
                weight: data.weight,
                base_experience: data.base_experience
            };

            // Cache the result
            state.cachePokemon(nameOrId, pokemon);

            return pokemon;
        } catch (error) {
            throw new Error(`Error al cargar los detalles de ${nameOrId}`);
        }
    }

    // Get Pokemon species data
    async getPokemonSpecies(nameOrId) {
        try {
            const url = `${this.baseUrl}/pokemon-species/${nameOrId}`;
            const data = await this.fetchData(url);

            return {
                name: data.name,
                flavor_text_entries: data.flavor_text_entries,
                genera: data.genera,
                evolution_chain: data.evolution_chain,
                color: data.color,
                habitat: data.habitat
            };
        } catch (error) {
            console.error('Error fetching species:', error);
            return null;
        }
    }

    // Search Pokemon by name
    async searchPokemon(query) {
        try {
            // First try to get directly
            const pokemon = await this.getPokemonDetail(query.toLowerCase());
            return [pokemon];
        } catch (error) {
            // If not found, search in the list
            const list = state.pokemonList.length > 0 
                ? state.pokemonList 
                : await this.getPokemonList();

            const filtered = list.filter(p => 
                p.name.toLowerCase().includes(query.toLowerCase())
            );

            // Get details for filtered results
            const results = await Promise.all(
                filtered.slice(0, 20).map(p => this.getPokemonDetail(p.name))
            );

            return results;
        }
    }

    // Filter Pokemon by type
    async filterPokemonByType(type) {
        try {
            const list = state.pokemonList.length > 0 
                ? state.pokemonList 
                : await this.getPokemonList();

            // Get details for all and filter
            const allPokemon = await Promise.all(
                list.map(p => this.getPokemonDetail(p.name))
            );

            return allPokemon.filter(pokemon => 
                pokemon.types.some(t => 
                    t.type.name === type.toLowerCase()
                )
            );
        } catch (error) {
            throw new Error('Error al filtrar Pokémon por tipo');
        }
    }

    // Get all available types
    async getTypes() {
        try {
            const url = `${this.baseUrl}/type`;
            const data = await this.fetchData(url);
            return data.results.map(t => t.name);
        } catch (error) {
            // Return common types as fallback
            return [
                'normal', 'fire', 'water', 'electric', 'grass', 'ice',
                'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug',
                'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy'
            ];
        }
    }
}

// Export singleton instance
export const pokeAPI = new PokeAPI();

