// Authentication Module
import { state } from './state.js';

class Auth {
    constructor() {
        this.currentUser = null;
    }

    // Register new user
    register(name, email, password, role) {
        // Check if email already exists
        const existingUser = state.users.find(u => u.email === email);
        if (existingUser) {
            throw new Error('El email ya está registrado');
        }

        const newUser = {
            id: Date.now().toString(),
            name,
            email,
            password,
            role: role || 'trainer'
        };

        state.users.push(newUser);
        state.saveToStorage('users', state.users);

        return newUser;
    }

    // Login
    login(email, password) {
        const user = state.users.find(
            u => u.email === email && u.password === password
        );

        if (!user) {
            throw new Error('Credenciales inválidas');
        }

        // Remove password from user object
        const { password: _, ...userWithoutPassword } = user;
        state.setCurrentUser(userWithoutPassword);
        this.currentUser = userWithoutPassword;

        return userWithoutPassword;
    }

    // Logout
    logout() {
        state.clearCurrentUser();
        this.currentUser = null;
    }

    // Check if user is authenticated
    isAuthenticated() {
        const user = state.getCurrentUser();
        return user !== null;
    }

    // Check if user is admin
    isAdmin() {
        const user = state.getCurrentUser();
        return user?.role === 'admin';
    }

    // Get current user
    getCurrentUser() {
        return state.getCurrentUser();
    }

    // Check authentication on page load
    checkAuth() {
        const user = state.getCurrentUser();
        if (user) {
            this.currentUser = user;
            return true;
        }
        return false;
    }
}

// Export singleton instance
export const auth = new Auth();

