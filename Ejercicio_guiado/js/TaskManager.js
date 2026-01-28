import { Task } from './Task.js';

/**
 * Gestor de tareas que utiliza closures para encapsular el estado
 * No expone directamente la lista interna de tareas
 */
export function createTaskManager() {
    // Estado privado (encapsulado mediante closure)
    let tasks = [];
    let listeners = [];

    /**
     * Notifica a todos los listeners sobre cambios
     */
    function notifyListeners() {
        listeners.forEach(listener => listener([...tasks]));
    }

    /**
     * Agrega un listener que se ejecutará cuando cambien las tareas
     * @param {Function} callback - Función a ejecutar cuando cambien las tareas
     * @returns {Function} Función para remover el listener
     */
    function subscribe(callback) {
        listeners.push(callback);
        // Retorna función para desuscribirse
        return () => {
            listeners = listeners.filter(listener => listener !== callback);
        };
    }

    /**
     * Agrega una nueva tarea
     * @param {string} title - Título de la tarea
     * @returns {Task|null} La tarea creada o null si es inválida
     */
    function addTask(title) {
        if (!title || title.trim().length === 0) {
            return null;
        }

        const task = new Task(title);
        if (!task.isValid()) {
            return null;
        }

        tasks.push(task);
        notifyListeners();
        return task;
    }

    /**
     * Elimina una tarea por su ID
     * @param {string} taskId - ID de la tarea a eliminar
     * @returns {boolean} true si se eliminó, false si no se encontró
     */
    function removeTask(taskId) {
        const initialLength = tasks.length;
        tasks = tasks.filter(task => task.id !== taskId);
        const removed = tasks.length < initialLength;
        
        if (removed) {
            notifyListeners();
        }
        
        return removed;
    }

    /**
     * Obtiene una tarea por su ID
     * @param {string} taskId - ID de la tarea
     * @returns {Task|undefined} La tarea encontrada o undefined
     */
    function getTask(taskId) {
        return tasks.find(task => task.id === taskId);
    }

    /**
     * Alterna el estado de completado de una tarea
     * @param {string} taskId - ID de la tarea
     * @returns {boolean} true si se actualizó, false si no se encontró
     */
    function toggleTask(taskId) {
        const task = getTask(taskId);
        if (task) {
            task.toggle();
            notifyListeners();
            return true;
        }
        return false;
    }

    /**
     * Obtiene todas las tareas (copia del array)
     * @returns {Array<Task>} Array de tareas
     */
    function getAllTasks() {
        return [...tasks];
    }

    /**
     * Obtiene tareas filtradas por estado
     * @param {string} filter - 'all', 'pending' o 'completed'
     * @returns {Array<Task>} Array de tareas filtradas
     */
    function getFilteredTasks(filter = 'all') {
        switch (filter) {
            case 'pending':
                return tasks.filter(task => !task.completed);
            case 'completed':
                return tasks.filter(task => task.completed);
            case 'all':
            default:
                return [...tasks];
        }
    }

    /**
     * Obtiene el número total de tareas
     * @returns {number} Cantidad de tareas
     */
    function getTaskCount() {
        return tasks.length;
    }

    /**
     * Obtiene el número de tareas pendientes
     * @returns {number} Cantidad de tareas pendientes
     */
    function getPendingCount() {
        return tasks.filter(task => !task.completed).length;
    }

    /**
     * Obtiene el número de tareas completadas
     * @returns {number} Cantidad de tareas completadas
     */
    function getCompletedCount() {
        return tasks.filter(task => task.completed).length;
    }

    /**
     * Carga tareas desde un array de objetos
     * @param {Array<Object>} tasksData - Array de datos de tareas
     */
    function loadTasks(tasksData) {
        tasks = tasksData.map(data => Task.fromJSON(data));
        notifyListeners();
    }

    /**
     * Limpia todas las tareas
     */
    function clearAllTasks() {
        tasks = [];
        notifyListeners();
    }

    // API pública (no expone directamente el array de tareas)
    return {
        addTask,
        removeTask,
        getTask,
        toggleTask,
        getAllTasks,
        getFilteredTasks,
        getTaskCount,
        getPendingCount,
        getCompletedCount,
        loadTasks,
        clearAllTasks,
        subscribe
    };
}

