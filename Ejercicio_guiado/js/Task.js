/**
 * Clase que representa una tarea
 * Cada tarea tiene un identificador único, título, estado y fecha de creación
 */
export class Task {
    /**
     * Crea una nueva instancia de Task
     * @param {string} title - Título de la tarea
     * @param {string} id - Identificador único (opcional, se genera si no se proporciona)
     * @param {boolean} completed - Estado de completado (por defecto false)
     * @param {Date} createdAt - Fecha de creación (por defecto fecha actual)
     */
    constructor(title, id = null, completed = false, createdAt = null) {
        this.id = id || this.generateId();
        this.title = title.trim();
        this.completed = completed;
        this.createdAt = createdAt ? new Date(createdAt) : new Date();
    }

    /**
     * Genera un identificador único basado en timestamp y número aleatorio
     * @returns {string} Identificador único
     */
    generateId() {
        return `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    /**
     * Marca la tarea como completada
     */
    complete() {
        this.completed = true;
    }

    /**
     * Marca la tarea como pendiente
     */
    uncomplete() {
        this.completed = false;
    }

    /**
     * Alterna el estado de completado
     */
    toggle() {
        this.completed = !this.completed;
    }

    /**
     * Convierte la tarea a un objeto plano para serialización
     * @returns {Object} Objeto serializable
     */
    toJSON() {
        return {
            id: this.id,
            title: this.title,
            completed: this.completed,
            createdAt: this.createdAt.toISOString()
        };
    }

    /**
     * Crea una instancia de Task desde un objeto JSON
     * @param {Object} data - Datos de la tarea
     * @returns {Task} Nueva instancia de Task
     */
    static fromJSON(data) {
        return new Task(data.title, data.id, data.completed, data.createdAt);
    }

    /**
     * Valida que la tarea tenga un título válido
     * @returns {boolean} true si es válida, false en caso contrario
     */
    isValid() {
        return this.title && this.title.length > 0;
    }
}

