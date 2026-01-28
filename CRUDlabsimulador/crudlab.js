// CRUDLab - Simulador interactivo en JavaScript
// Sistema de control de usuarios con menú interactivo

// ============================================
// VARIABLES GLOBALES
// ============================================
let nombreUsuario = '';
let edadUsuario = 0;
let cantidadCursos = 0;
let usuarioRegistrado = false;

// ============================================
// FUNCIONES DE VALIDACIÓN
// ============================================

/**
 * Valida que el nombre no esté vacío
 * @param {string} nombre - Nombre a validar
 * @returns {boolean} - true si es válido, false en caso contrario
 */
function validarNombre(nombre) {
    return nombre !== null && nombre.trim() !== '';
}

/**
 * Valida que la edad sea un número válido y positivo
 * @param {string} edad - Edad a validar
 * @returns {boolean} - true si es válido, false en caso contrario
 */
function validarEdad(edad) {
    const edadNum = parseInt(edad);
    return !isNaN(edadNum) && edadNum > 0 && edadNum <= 150;
}

/**
 * Valida que la cantidad de cursos sea un número válido y mayor o igual a 0
 * @param {string} cursos - Cantidad de cursos a validar
 * @returns {boolean} - true si es válido, false en caso contrario
 */
function validarCursos(cursos) {
    const cursosNum = parseInt(cursos);
    return !isNaN(cursosNum) && cursosNum >= 0;
}

/**
 * Valida que una nota esté en el rango válido (0 a 5)
 * @param {string} nota - Nota a validar
 * @returns {boolean} - true si es válido, false en caso contrario
 */
function validarNota(nota) {
    const notaNum = parseFloat(nota);
    return !isNaN(notaNum) && notaNum >= 0 && notaNum <= 5;
}

// ============================================
// FUNCIÓN 1: REGISTRAR USUARIO
// ============================================

/**
 * Registra un nuevo usuario solicitando y validando sus datos
 */
function registrarUsuario() {
    console.log('\n=== REGISTRO DE USUARIO ===');
    
    // Solicitar nombre
    let nombre = prompt('Ingrese el nombre del usuario:');
    while (!validarNombre(nombre)) {
        alert('Error: El nombre no puede estar vacío.');
        nombre = prompt('Ingrese el nombre del usuario:');
    }
    
    // Solicitar edad
    let edad = prompt('Ingrese la edad del usuario:');
    while (!validarEdad(edad)) {
        alert('Error: Debe ingresar una edad válida (número positivo).');
        edad = prompt('Ingrese la edad del usuario:');
    }
    
    // Solicitar cantidad de cursos
    let cursos = prompt('Ingrese la cantidad de cursos inscritos:');
    while (!validarCursos(cursos)) {
        alert('Error: Debe ingresar un número válido mayor o igual a 0.');
        cursos = prompt('Ingrese la cantidad de cursos inscritos:');
    }
    
    // Almacenar en variables globales
    nombreUsuario = nombre.trim();
    edadUsuario = parseInt(edad);
    cantidadCursos = parseInt(cursos);
    usuarioRegistrado = true;
    
    console.log('Usuario registrado exitosamente.');
    alert('Usuario registrado exitosamente.');
}

// ============================================
// FUNCIÓN 2: MOSTRAR INFORMACIÓN
// ============================================

/**
 * Muestra la información del usuario registrado
 * Incluye nombre, edad, estado de mayoría de edad, cursos y mensaje personalizado
 */
function mostrarInformacion() {
    if (!usuarioRegistrado) {
        alert('Error: No hay un usuario registrado. Por favor, registre un usuario primero.');
        console.log('Error: No hay un usuario registrado.');
        return;
    }
    
    console.log('\n=== INFORMACIÓN DEL USUARIO ===');
    console.log(`Nombre: ${nombreUsuario}`);
    console.log(`Edad: ${edadUsuario} años`);
    
    // Determinar si es mayor o menor de edad
    let estadoEdad = '';
    let mensajePersonalizado = '';
    
    if (edadUsuario >= 18) {
        estadoEdad = 'Mayor de edad';
        mensajePersonalizado = 'Eres un adulto responsable.';
    } else {
        estadoEdad = 'Menor de edad';
        mensajePersonalizado = 'Aún estás en proceso de formación.';
    }
    
    console.log(`Estado: ${estadoEdad}`);
    console.log(`Cantidad de cursos inscritos: ${cantidadCursos}`);
    console.log(`Mensaje: ${mensajePersonalizado}`);
    
    // Mostrar también en alert
    alert(
        `=== INFORMACIÓN DEL USUARIO ===\n\n` +
        `Nombre: ${nombreUsuario}\n` +
        `Edad: ${edadUsuario} años\n` +
        `Estado: ${estadoEdad}\n` +
        `Cantidad de cursos: ${cantidadCursos}\n` +
        `Mensaje: ${mensajePersonalizado}`
    );
}

// ============================================
// FUNCIÓN 3: SIMULAR EVALUACIÓN
// ============================================

/**
 * Simula una evaluación pidiendo 3 notas y calculando el promedio
 * Muestra el resultado según el promedio obtenido
 */
function simularEvaluacion() {
    if (!usuarioRegistrado) {
        alert('Error: No hay un usuario registrado. Por favor, registre un usuario primero.');
        console.log('Error: No hay un usuario registrado.');
        return;
    }
    
    console.log('\n=== SIMULACIÓN DE EVALUACIÓN ===');
    
    // Solicitar las 3 notas
    let nota1 = prompt('Ingrese la primera nota (0 a 5):');
    while (!validarNota(nota1)) {
        alert('Error: Debe ingresar una nota válida entre 0 y 5.');
        nota1 = prompt('Ingrese la primera nota (0 a 5):');
    }
    
    let nota2 = prompt('Ingrese la segunda nota (0 a 5):');
    while (!validarNota(nota2)) {
        alert('Error: Debe ingresar una nota válida entre 0 y 5.');
        nota2 = prompt('Ingrese la segunda nota (0 a 5):');
    }
    
    let nota3 = prompt('Ingrese la tercera nota (0 a 5):');
    while (!validarNota(nota3)) {
        alert('Error: Debe ingresar una nota válida entre 0 y 5.');
        nota3 = prompt('Ingrese la tercera nota (0 a 5):');
    }
    
    // Convertir a números
    const n1 = parseFloat(nota1);
    const n2 = parseFloat(nota2);
    const n3 = parseFloat(nota3);
    
    // Calcular el promedio
    const promedio = (n1 + n2 + n3) / 3;
    
    // Determinar el estado según el promedio
    let estado = '';
    if (promedio < 3.0) {
        estado = 'REPROBÓ';
    } else if (promedio >= 3.0 && promedio < 4.5) {
        estado = 'APROBÓ';
    } else {
        estado = 'APROBÓ CON EXCELENCIA';
    }
    
    // Mostrar resultados
    console.log(`Nota 1: ${n1.toFixed(2)}`);
    console.log(`Nota 2: ${n2.toFixed(2)}`);
    console.log(`Nota 3: ${n3.toFixed(2)}`);
    console.log(`Promedio: ${promedio.toFixed(2)}`);
    console.log(`Estado: ${estado}`);
    
    alert(
        `=== RESULTADOS DE LA EVALUACIÓN ===\n\n` +
        `Nota 1: ${n1.toFixed(2)}\n` +
        `Nota 2: ${n2.toFixed(2)}\n` +
        `Nota 3: ${n3.toFixed(2)}\n` +
        `Promedio: ${promedio.toFixed(2)}\n` +
        `Estado: ${estado}`
    );
}

// ============================================
// FUNCIÓN 4: MENÚ PRINCIPAL
// ============================================

/**
 * Muestra el menú principal del sistema
 */
function mostrarMenu() {
    console.log('\n=== MENÚ PRINCIPAL ===');
    console.log('1. Registrar usuario');
    console.log('2. Mostrar información del usuario');
    console.log('3. Simular evaluación');
    console.log('4. Salir');
    
    const menuTexto = 
        '=== MENÚ PRINCIPAL ===\n\n' +
        '1. Registrar usuario\n' +
        '2. Mostrar información del usuario\n' +
        '3. Simular evaluación\n' +
        '4. Salir\n\n' +
        'Seleccione una opción:';
    
    return prompt(menuTexto);
}

// ============================================
// FUNCIÓN PRINCIPAL: CONTROL DE FLUJO
// ============================================

/**
 * Función principal que controla el flujo del programa
 * Muestra el menú y ejecuta la función correspondiente según la opción seleccionada
 */
function iniciarSistema() {
    console.log('=== BIENVENIDO A CRUDLab ===');
    console.log('Sistema de control de usuarios');
    
    let continuar = true;
    
    while (continuar) {
        const opcion = mostrarMenu();
        
        // Validar que se haya ingresado una opción
        if (opcion === null) {
            // El usuario canceló el prompt
            const confirmar = confirm('¿Desea salir del sistema?');
            if (confirmar) {
                continuar = false;
            }
            continue;
        }
        
        // Convertir opción a número
        const opcionNum = parseInt(opcion);
        
        // Ejecutar la función correspondiente
        switch (opcionNum) {
            case 1:
                registrarUsuario();
                break;
            case 2:
                mostrarInformacion();
                break;
            case 3:
                simularEvaluacion();
                break;
            case 4:
                const confirmarSalida = confirm('¿Está seguro que desea salir?');
                if (confirmarSalida) {
                    continuar = false;
                    console.log('\n=== SISTEMA FINALIZADO ===');
                    alert('Gracias por usar CRUDLab. ¡Hasta pronto!');
                }
                break;
            default:
                alert('Error: Opción inválida. Por favor, seleccione una opción del 1 al 4.');
                console.log(`Opción inválida ingresada: ${opcion}`);
        }
    }
}

// ============================================
// INICIO DEL PROGRAMA
// ============================================

// Iniciar el sistema cuando se carga el script
iniciarSistema();

