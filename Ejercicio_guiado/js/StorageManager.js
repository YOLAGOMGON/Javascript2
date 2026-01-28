/**
 * Gestor de almacenamiento que maneja LocalStorage, SessionStorage y Cookies
 */
export class StorageManager {
    constructor() {
        this.LOCAL_STORAGE_KEY = 'tasks';
        this.SESSION_COUNTER_KEY = 'sessionTaskCounter';
        this.USER_NAME_COOKIE = 'userName';
        this.LAST_ACCESS_COOKIE = 'lastAccess';
        this.COOKIE_EXPIRY_DAYS = 30;
    }

    // ==================== LocalStorage ====================

    /**
     * Guarda las tareas en LocalStorage
     * @param {Array<Task>} tasks - Array de tareas a guardar
     * @returns {Promise<void>}
     */
    async saveTasks(tasks) {
        return new Promise((resolve, reject) => {
            try {
                const tasksJSON = JSON.stringify(tasks.map(task => task.toJSON()));
                localStorage.setItem(this.LOCAL_STORAGE_KEY, tasksJSON);
                resolve();
            } catch (error) {
                reject(new Error('Error al guardar en LocalStorage: ' + error.message));
            }
        });
    }

    /**
     * Carga las tareas desde LocalStorage
     * @returns {Promise<Array>} Array de objetos de tareas
     */
    async loadTasks() {
        return new Promise((resolve, reject) => {
            try {
                const tasksJSON = localStorage.getItem(this.LOCAL_STORAGE_KEY);
                if (!tasksJSON) {
                    resolve([]);
                    return;
                }
                const tasks = JSON.parse(tasksJSON);
                resolve(tasks);
            } catch (error) {
                reject(new Error('Error al cargar desde LocalStorage: ' + error.message));
            }
        });
    }

    /**
     * Limpia todas las tareas del LocalStorage
     */
    clearTasks() {
        localStorage.removeItem(this.LOCAL_STORAGE_KEY);
    }

    // ==================== SessionStorage ====================

    /**
     * Incrementa el contador de tareas creadas en la sesión
     * @returns {number} Nuevo valor del contador
     */
    incrementSessionCounter() {
        const current = this.getSessionCounter();
        const newValue = current + 1;
        sessionStorage.setItem(this.SESSION_COUNTER_KEY, newValue.toString());
        return newValue;
    }

    /**
     * Obtiene el contador de tareas de la sesión actual
     * @returns {number} Valor del contador
     */
    getSessionCounter() {
        const value = sessionStorage.getItem(this.SESSION_COUNTER_KEY);
        return value ? parseInt(value, 10) : 0;
    }

    /**
     * Reinicia el contador de sesión
     */
    resetSessionCounter() {
        sessionStorage.removeItem(this.SESSION_COUNTER_KEY);
    }

    // ==================== Cookies ====================

    /**
     * Establece una cookie
     * @param {string} name - Nombre de la cookie
     * @param {string} value - Valor de la cookie
     * @param {number} days - Días hasta la expiración
     */
    setCookie(name, value, days = this.COOKIE_EXPIRY_DAYS) {
        const date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        const expires = `expires=${date.toUTCString()}`;
        document.cookie = `${name}=${value};${expires};path=/`;
    }

    /**
     * Obtiene el valor de una cookie
     * @param {string} name - Nombre de la cookie
     * @returns {string|null} Valor de la cookie o null si no existe
     */
    getCookie(name) {
        const nameEQ = name + '=';
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            let cookie = cookies[i];
            while (cookie.charAt(0) === ' ') {
                cookie = cookie.substring(1);
            }
            if (cookie.indexOf(nameEQ) === 0) {
                return cookie.substring(nameEQ.length);
            }
        }
        return null;
    }

    /**
     * Elimina una cookie
     * @param {string} name - Nombre de la cookie
     */
    deleteCookie(name) {
        document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
    }

    /**
     * Guarda el nombre del usuario en una cookie
     * @param {string} userName - Nombre del usuario
     */
    saveUserName(userName) {
        this.setCookie(this.USER_NAME_COOKIE, userName);
    }

    /**
     * Obtiene el nombre del usuario desde las cookies
     * @returns {string|null} Nombre del usuario o null
     */
    getUserName() {
        return this.getCookie(this.USER_NAME_COOKIE);
    }

    /**
     * Guarda la fecha del último acceso
     */
    saveLastAccess() {
        const now = new Date().toISOString();
        this.setCookie(this.LAST_ACCESS_COOKIE, now);
    }

    /**
     * Obtiene la fecha del último acceso
     * @returns {Date|null} Fecha del último acceso o null
     */
    getLastAccess() {
        const lastAccess = this.getCookie(this.LAST_ACCESS_COOKIE);
        return lastAccess ? new Date(lastAccess) : null;
    }

    /**
     * Formatea la fecha del último acceso para mostrar
     * @returns {string} Fecha formateada
     */
    getFormattedLastAccess() {
        const lastAccess = this.getLastAccess();
        if (!lastAccess) {
            return 'Primera visita';
        }
        const now = new Date();
        const diff = now - lastAccess;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        
        if (days === 0) {
            return 'Hoy';
        } else if (days === 1) {
            return 'Ayer';
        } else {
            return `Hace ${days} días`;
        }
    }
}

