import { createTaskManager } from './TaskManager.js';
import { StorageManager } from './StorageManager.js';
import { DOMManager } from './DOMManager.js';

/**
 * Aplicación principal que orquesta todos los módulos
 */
class App {
    constructor() {
        this.taskManager = createTaskManager();
        this.storageManager = new StorageManager();
        this.domManager = new DOMManager();
        this.currentFilter = 'all';
        this.isSaving = false;
    }

    /**
     * Inicializa la aplicación
     */
    async init() {
        try {
            // Configurar preferencias de usuario
            this.setupUserPreferences();

            // Cargar tareas guardadas
            await this.loadTasks();

            // Configurar eventos
            this.setupEventListeners();

            // Suscribirse a cambios en las tareas
            this.taskManager.subscribe((tasks) => {
                this.onTasksChanged(tasks);
            });

            // Actualizar contador de sesión
            this.updateSessionCounter();

            // Mostrar mensaje de bienvenida
            this.domManager.showMessage('Aplicación cargada correctamente', 'success', 2000);
        } catch (error) {
            console.error('Error al inicializar la aplicación:', error);
            this.domManager.showMessage('Error al cargar la aplicación: ' + error.message, 'danger', 0);
        }
    }

    /**
     * Configura las preferencias del usuario (cookies)
     */
    setupUserPreferences() {
        // Obtener o solicitar nombre del usuario
        let userName = this.storageManager.getUserName();
        
        if (!userName) {
            // Si no hay nombre guardado, usar un nombre por defecto o solicitar
            userName = 'Usuario';
            this.storageManager.saveUserName(userName);
        }

        // Actualizar último acceso
        this.storageManager.saveLastAccess();

        // Actualizar UI
        this.domManager.updateUserGreeting(userName);
        this.domManager.updateLastAccess(this.storageManager.getFormattedLastAccess());
    }

    /**
     * Carga las tareas desde LocalStorage
     */
    async loadTasks() {
        try {
            const tasksData = await this.storageManager.loadTasks();
            this.taskManager.loadTasks(tasksData);
        } catch (error) {
            console.error('Error al cargar tareas:', error);
            this.domManager.showMessage('Error al cargar las tareas guardadas', 'warning', 5000);
        }
    }

    /**
     * Guarda las tareas en LocalStorage de forma asíncrona
     * Simula un retardo para demostrar asincronía
     */
    async saveTasks() {
        if (this.isSaving) return;

        this.isSaving = true;
        this.domManager.showSavingIndicator();

        try {
            // Simular retardo asíncrono (500ms)
            await new Promise(resolve => setTimeout(resolve, 500));

            const tasks = this.taskManager.getAllTasks();
            await this.storageManager.saveTasks(tasks);

            // Ocultar indicador después de un pequeño delay
            setTimeout(() => {
                this.domManager.hideSavingIndicator();
                this.isSaving = false;
            }, 300);
        } catch (error) {
            this.isSaving = false;
            this.domManager.hideSavingIndicator();
            console.error('Error al guardar tareas:', error);
            throw error;
        }
    }

    /**
     * Configura todos los event listeners
     */
    setupEventListeners() {
        // Evento de envío del formulario
        if (this.domManager.taskForm) {
            this.domManager.taskForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmit();
            });
        }

        // Delegación de eventos para checkboxes y botones de eliminar
        if (this.domManager.tasksContainer) {
            this.domManager.tasksContainer.addEventListener('click', (e) => {
                if (e.target.classList.contains('task-checkbox') || 
                    e.target.closest('.task-checkbox')) {
                    const checkbox = e.target.classList.contains('task-checkbox') 
                        ? e.target 
                        : e.target.closest('.task-checkbox');
                    const taskId = checkbox.dataset.taskId;
                    this.handleTaskToggle(taskId);
                }

                if (e.target.classList.contains('delete-btn') || 
                    e.target.closest('.delete-btn')) {
                    const button = e.target.classList.contains('delete-btn') 
                        ? e.target 
                        : e.target.closest('.delete-btn');
                    const taskId = button.dataset.taskId;
                    this.handleTaskDelete(taskId);
                }
            });
        }

        // Eventos de filtros
        this.domManager.filterRadios.forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.currentFilter = e.target.value;
                this.applyFilter();
            });
        });
    }

    /**
     * Maneja el envío del formulario
     */
    async handleFormSubmit() {
        const title = this.domManager.taskTitleInput?.value;

        // Validación
        if (!title || title.trim().length === 0) {
            this.domManager.markInputAsInvalid();
            this.domManager.showMessage('Por favor, ingresa un título válido para la tarea', 'warning', 3000);
            return;
        }

        try {
            // Agregar tarea
            const task = this.taskManager.addTask(title);
            
            if (!task) {
                throw new Error('No se pudo crear la tarea');
            }

            // Incrementar contador de sesión
            const sessionCount = this.storageManager.incrementSessionCounter();
            this.domManager.updateSessionCounter(sessionCount);

            // Limpiar formulario
            this.domManager.clearForm();

            // Guardar tareas
            await this.saveTasks();

            // Mostrar mensaje de éxito
            this.domManager.showMessage('Tarea agregada correctamente', 'success', 2000);
            
            // Resaltar la nueva tarea
            setTimeout(() => {
                this.domManager.highlightTask(task.id);
            }, 100);

        } catch (error) {
            console.error('Error al agregar tarea:', error);
            this.domManager.showMessage('Error al agregar la tarea: ' + error.message, 'danger', 5000);
        }
    }

    /**
     * Maneja el cambio de estado de una tarea
     */
    async handleTaskToggle(taskId) {
        try {
            const updated = this.taskManager.toggleTask(taskId);
            
            if (updated) {
                await this.saveTasks();
                const task = this.taskManager.getTask(taskId);
                const message = task.completed 
                    ? 'Tarea completada ✓' 
                    : 'Tarea marcada como pendiente';
                this.domManager.showMessage(message, 'info', 2000);
            }
        } catch (error) {
            console.error('Error al actualizar tarea:', error);
            this.domManager.showMessage('Error al actualizar la tarea', 'danger', 3000);
        }
    }

    /**
     * Maneja la eliminación de una tarea
     */
    async handleTaskDelete(taskId) {
        try {
            // Confirmar eliminación con SweetAlert2
            const result = await Swal.fire({
                title: '¿Estás seguro?',
                text: 'Esta acción no se puede deshacer',
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#d33',
                cancelButtonColor: '#3085d6',
                confirmButtonText: 'Sí, eliminar',
                cancelButtonText: 'Cancelar'
            });

            if (result.isConfirmed) {
                const removed = this.taskManager.removeTask(taskId);
                
                if (removed) {
                    await this.saveTasks();
                    this.domManager.showMessage('Tarea eliminada', 'success', 2000);
                    
                    Swal.fire({
                        title: 'Eliminada',
                        text: 'La tarea ha sido eliminada',
                        icon: 'success',
                        timer: 1500,
                        showConfirmButton: false
                    });
                }
            }
        } catch (error) {
            console.error('Error al eliminar tarea:', error);
            this.domManager.showMessage('Error al eliminar la tarea', 'danger', 3000);
        }
    }

    /**
     * Aplica el filtro actual
     */
    applyFilter() {
        const filteredTasks = this.taskManager.getFilteredTasks(this.currentFilter);
        this.domManager.renderTasks(filteredTasks);
    }

    /**
     * Se ejecuta cuando cambian las tareas
     */
    async onTasksChanged(tasks) {
        // Aplicar filtro actual
        this.applyFilter();

        // Actualizar contadores
        const total = this.taskManager.getTaskCount();
        const pending = this.taskManager.getPendingCount();
        const completed = this.taskManager.getCompletedCount();
        this.domManager.updateTaskCount(total, pending, completed);

        // Guardar cambios (con debounce para evitar guardados excesivos)
        clearTimeout(this.saveTimeout);
        this.saveTimeout = setTimeout(async () => {
            try {
                await this.saveTasks();
            } catch (error) {
                console.error('Error al guardar automáticamente:', error);
            }
        }, 1000);
    }

    /**
     * Actualiza el contador de sesión en la UI
     */
    updateSessionCounter() {
        const count = this.storageManager.getSessionCounter();
        this.domManager.updateSessionCounter(count);
    }
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    const app = new App();
    app.init();
});

