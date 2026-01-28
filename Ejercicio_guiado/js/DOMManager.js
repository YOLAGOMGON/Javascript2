import { Task } from './Task.js';

/**
 * Gestor de manipulación del DOM
 * Se encarga de renderizar las tareas y actualizar la interfaz
 */
export class DOMManager {
    constructor() {
        this.tasksContainer = document.getElementById('tasksContainer');
        this.taskForm = document.getElementById('taskForm');
        this.taskTitleInput = document.getElementById('taskTitle');
        this.messageArea = document.getElementById('messageArea');
        this.savingIndicator = document.getElementById('savingIndicator');
        this.taskCount = document.getElementById('taskCount');
        this.sessionCounter = document.getElementById('sessionCounter');
        this.userGreeting = document.getElementById('userGreeting');
        this.lastAccess = document.getElementById('lastAccess');
        this.filterRadios = document.querySelectorAll('input[name="filter"]');
    }

    /**
     * Renderiza las tareas en el contenedor
     * @param {Array<Task>} tasks - Array de tareas a renderizar
     */
    renderTasks(tasks) {
        if (!this.tasksContainer) return;

        // Limpiar contenedor
        this.tasksContainer.innerHTML = '';

        if (tasks.length === 0) {
            this.tasksContainer.innerHTML = `
                <p class="text-muted text-center animate__animated animate__fadeIn">
                    No hay tareas para mostrar.
                </p>
            `;
            return;
        }

        // Crear elementos para cada tarea
        tasks.forEach((task, index) => {
            const taskElement = this.createTaskElement(task, index);
            this.tasksContainer.appendChild(taskElement);
        });
    }

    /**
     * Crea un elemento DOM para una tarea
     * @param {Task} task - Tarea a renderizar
     * @param {number} index - Índice para animación
     * @returns {HTMLElement} Elemento DOM de la tarea
     */
    createTaskElement(task, index) {
        const taskDiv = document.createElement('div');
        taskDiv.className = `task-item card mb-3 animate__animated animate__fadeInUp`;
        taskDiv.style.animationDelay = `${index * 0.1}s`;
        taskDiv.dataset.taskId = task.id;

        if (task.completed) {
            taskDiv.classList.add('completed');
        } else {
            taskDiv.classList.add('pending');
        }

        const formattedDate = this.formatDate(task.createdAt);

        taskDiv.innerHTML = `
            <div class="card-body">
                <div class="d-flex justify-content-between align-items-start">
                    <div class="flex-grow-1">
                        <div class="form-check">
                            <input 
                                class="form-check-input task-checkbox" 
                                type="checkbox" 
                                ${task.completed ? 'checked' : ''}
                                data-task-id="${task.id}"
                            >
                            <label class="form-check-label ${task.completed ? 'text-decoration-line-through text-muted' : ''}" 
                                   for="task-${task.id}">
                                ${this.escapeHtml(task.title)}
                            </label>
                        </div>
                        <small class="text-muted d-block mt-2">
                            <i class="bi bi-calendar"></i> Creada: ${formattedDate}
                        </small>
                    </div>
                    <button 
                        class="btn btn-sm btn-danger ms-3 delete-btn" 
                        data-task-id="${task.id}"
                        title="Eliminar tarea"
                    >
                        🗑️
                    </button>
                </div>
            </div>
        `;

        return taskDiv;
    }

    /**
     * Formatea una fecha para mostrar
     * @param {Date} date - Fecha a formatear
     * @returns {string} Fecha formateada
     */
    formatDate(date) {
        const d = new Date(date);
        const now = new Date();
        const diff = now - d;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));

        if (days === 0) {
            return 'Hoy';
        } else if (days === 1) {
            return 'Ayer';
        } else if (days < 7) {
            return `Hace ${days} días`;
        } else {
            return d.toLocaleDateString('es-ES', {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
            });
        }
    }

    /**
     * Escapa HTML para prevenir XSS
     * @param {string} text - Texto a escapar
     * @returns {string} Texto escapado
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    /**
     * Muestra un mensaje en el área de mensajes
     * @param {string} message - Mensaje a mostrar
     * @param {string} type - Tipo de mensaje (success, danger, warning, info)
     * @param {number} duration - Duración en milisegundos (0 para no ocultar automáticamente)
     */
    showMessage(message, type = 'info', duration = 3000) {
        if (!this.messageArea) return;

        this.messageArea.className = `alert alert-${type} animate__animated animate__fadeIn`;
        this.messageArea.textContent = message;
        this.messageArea.classList.remove('d-none');

        if (duration > 0) {
            setTimeout(() => {
                this.hideMessage();
            }, duration);
        }
    }

    /**
     * Oculta el mensaje
     */
    hideMessage() {
        if (this.messageArea) {
            this.messageArea.classList.add('d-none');
        }
    }

    /**
     * Muestra el indicador de guardado
     */
    showSavingIndicator() {
        if (this.savingIndicator) {
            this.savingIndicator.classList.remove('d-none');
            this.savingIndicator.classList.add('animate__animated', 'animate__fadeIn');
        }
    }

    /**
     * Oculta el indicador de guardado
     */
    hideSavingIndicator() {
        if (this.savingIndicator) {
            this.savingIndicator.classList.add('d-none');
        }
    }

    /**
     * Actualiza el contador de tareas
     * @param {number} total - Total de tareas
     * @param {number} pending - Tareas pendientes
     * @param {number} completed - Tareas completadas
     */
    updateTaskCount(total, pending, completed) {
        if (this.taskCount) {
            this.taskCount.textContent = `${total} tareas (${pending} pendientes, ${completed} completadas)`;
        }
    }

    /**
     * Actualiza el contador de sesión
     * @param {number} count - Número de tareas creadas en la sesión
     */
    updateSessionCounter(count) {
        if (this.sessionCounter) {
            this.sessionCounter.textContent = count;
        }
    }

    /**
     * Actualiza el saludo del usuario
     * @param {string} userName - Nombre del usuario
     */
    updateUserGreeting(userName) {
        if (this.userGreeting) {
            this.userGreeting.textContent = userName 
                ? `¡Hola, ${userName}! 👋` 
                : 'Bienvenido';
        }
    }

    /**
     * Actualiza la fecha del último acceso
     * @param {string} lastAccessText - Texto del último acceso
     */
    updateLastAccess(lastAccessText) {
        if (this.lastAccess) {
            this.lastAccess.textContent = `Último acceso: ${lastAccessText}`;
        }
    }

    /**
     * Limpia el formulario
     */
    clearForm() {
        if (this.taskTitleInput) {
            this.taskTitleInput.value = '';
            this.taskTitleInput.classList.remove('is-invalid');
        }
    }

    /**
     * Marca el campo de entrada como inválido
     */
    markInputAsInvalid() {
        if (this.taskTitleInput) {
            this.taskTitleInput.classList.add('is-invalid');
        }
    }

    /**
     * Obtiene el valor del filtro seleccionado
     * @returns {string} Valor del filtro ('all', 'pending', 'completed')
     */
    getSelectedFilter() {
        const selected = document.querySelector('input[name="filter"]:checked');
        return selected ? selected.value : 'all';
    }

    /**
     * Resalta visualmente una tarea
     * @param {string} taskId - ID de la tarea
     */
    highlightTask(taskId) {
        const taskElement = document.querySelector(`[data-task-id="${taskId}"]`);
        if (taskElement) {
            taskElement.classList.add('animate__animated', 'animate__pulse');
            setTimeout(() => {
                taskElement.classList.remove('animate__pulse');
            }, 1000);
        }
    }
}

