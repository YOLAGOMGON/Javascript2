// ============================================
// LABORATORIO DE SINTAXIS Y LÓGICA EN JAVASCRIPT
// ============================================

// ============================================
// 1️⃣ VARIABLES Y TIPOS DE DATOS
// ============================================

// Declaración de variables usando let y const
const nombre = "Juan Pérez";
let edad = 25;
const correoElectronico = "juan.perez@example.com";
let estadoActivo = true;

// Mostrar el tipo de dato de cada variable
console.log("=== TIPOS DE DATOS ===");
console.log("Tipo de nombre:", typeof nombre);
console.log("Tipo de edad:", typeof edad);
console.log("Tipo de correoElectronico:", typeof correoElectronico);
console.log("Tipo de estadoActivo:", typeof estadoActivo);

// Mostrar toda la información en un solo console.log()
console.log("\n=== INFORMACIÓN DEL USUARIO ===");
console.log("Nombre:", nombre, "| Edad:", edad, "| Correo:", correoElectronico, "| Activo:", estadoActivo);

// ============================================
// 2️⃣ OPERADORES Y CONDICIONALES
// ============================================

// Función para validar si el usuario es mayor de edad
function validarEdad(edadUsuario) {
    if (edadUsuario >= 18) {
        return true;
    } else {
        return false;
    }
}

// Función para validar si el usuario está activo
function validarEstadoActivo(estado) {
    if (estado === true) {
        return true;
    } else {
        return false;
    }
}

// Función para mostrar mensajes según las validaciones
function mostrarMensajeValidacion(esMayor, estaActivo) {
    if (esMayor === true && estaActivo === true) {
        console.log("✓ Usuario mayor de edad y activo. Acceso permitido.");
    } else if (esMayor === true && estaActivo === false) {
        console.log("⚠ Usuario mayor de edad pero inactivo. Acceso denegado.");
    } else if (esMayor === false && estaActivo === true) {
        console.log("⚠ Usuario menor de edad pero activo. Acceso denegado.");
    } else {
        console.log("✗ Usuario menor de edad e inactivo. Acceso denegado.");
    }
}

// Ejecutar validaciones
console.log("\n=== VALIDACIONES ===");
const esMayorDeEdad = validarEdad(edad);
const estaActivo = validarEstadoActivo(estadoActivo);

console.log("¿Es mayor de edad?", esMayorDeEdad);
console.log("¿Está activo?", estaActivo);

mostrarMensajeValidacion(esMayorDeEdad, estaActivo);

// ============================================
// 3️⃣ CICLOS
// ============================================

// Función para simular el sistema de intentos de contraseña
function validarAcceso() {
    const contraseñaCorrecta = "admin123";
    let intentosRestantes = 3;
    let accesoPermitido = false;
    
    console.log("\n=== SISTEMA DE VALIDACIÓN DE CONTRASEÑA ===");
    console.log("Tienes", intentosRestantes, "intentos para ingresar la contraseña correcta.");
    
    // Usar ciclo while para los intentos
    while (intentosRestantes > 0 && accesoPermitido === false) {
        // Solicitar contraseña al usuario usando prompt()
        const contraseñaIngresada = prompt("Ingresa la contraseña (Intento " + (4 - intentosRestantes) + " de 3):");
        
        // Verificar si el usuario canceló el prompt
        if (contraseñaIngresada === null) {
            console.log("Operación cancelada por el usuario.");
            break;
        }
        
        console.log("\nIntento", (4 - intentosRestantes), "- Contraseña ingresada:", contraseñaIngresada);
        
        if (contraseñaIngresada === contraseñaCorrecta) {
            accesoPermitido = true;
            console.log("✓ ¡Contraseña correcta! Acceso permitido.");
            break; // Salir del ciclo cuando se acierta
        } else {
            intentosRestantes = intentosRestantes - 1;
            if (intentosRestantes > 0) {
                console.log("✗ Contraseña incorrecta. Te quedan", intentosRestantes, "intento(s).");
                alert("Contraseña incorrecta. Te quedan " + intentosRestantes + " intento(s).");
            } else {
                console.log("✗ Contraseña incorrecta. No te quedan más intentos. Acceso denegado.");
                alert("Contraseña incorrecta. No te quedan más intentos. Acceso denegado.");
            }
        }
    }
    
    return accesoPermitido;
}

// Ejecutar el sistema de validación de contraseña
const resultadoAcceso = validarAcceso();

// ============================================
// 4️⃣ FUNCIONES
// ============================================

// Función para validar la edad del usuario
function validarEdadUsuario(edadUsuario) {
    if (typeof edadUsuario !== "number") {
        return false;
    }
    
    if (edadUsuario >= 18) {
        return true;
    } else {
        return false;
    }
}

// Función para validar el acceso del usuario
function validarAccesoUsuario(esMayor, estaActivo, tieneContraseñaCorrecta) {
    if (esMayor === true && estaActivo === true && tieneContraseñaCorrecta === true) {
        return true;
    } else {
        return false;
    }
}

// Función para mostrar mensajes personalizados
function mostrarMensajePersonalizado(nombreUsuario, tieneAcceso) {
    if (tieneAcceso === true) {
        console.log("\n=== MENSAJE PERSONALIZADO ===");
        console.log("¡Bienvenido,", nombreUsuario, "! Tu acceso ha sido autorizado.");
        alert("¡Bienvenido, " + nombreUsuario + "! Tu acceso ha sido autorizado.");
    } else {
        console.log("\n=== MENSAJE PERSONALIZADO ===");
        console.log("Lo sentimos,", nombreUsuario, ". Tu acceso ha sido denegado.");
        alert("Lo sentimos, " + nombreUsuario + ". Tu acceso ha sido denegado.");
    }
}

// Ejecutar todas las validaciones finales
console.log("\n=== VALIDACIÓN FINAL ===");
const edadValida = validarEdadUsuario(edad);
const accesoValido = validarAccesoUsuario(esMayorDeEdad, estaActivo, resultadoAcceso);

mostrarMensajePersonalizado(nombre, accesoValido);

// ============================================
// RESUMEN FINAL
// ============================================

console.log("\n=== RESUMEN FINAL ===");
console.log("Nombre:", nombre);
console.log("Edad:", edad, "-", edadValida ? "Válida" : "Inválida");
console.log("Correo:", correoElectronico);
console.log("Estado:", estaActivo ? "Activo" : "Inactivo");
console.log("Acceso:", accesoValido ? "Permitido" : "Denegado");

