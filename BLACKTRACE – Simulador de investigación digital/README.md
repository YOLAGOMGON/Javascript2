# BLACKTRACE - Simulador de Investigación Digital

## 📚 Guía de Aprendizaje Paso a Paso

Este README te guiará paso a paso en la creación de un simulador de investigación digital usando JavaScript puro. Cada sección explica los conceptos que estás aprendiendo.

---

## 🎯 ¿Qué vamos a construir?

Un simulador de investigación digital donde podrás:
- Rastrear direcciones IP
- Analizar registros de actividad
- Generar reportes de investigación
- Simular búsquedas de información

---

## 📋 Índice de Aprendizaje

1. [Estructura HTML Básica](#1-estructura-html-básica)
2. [Variables y Tipos de Datos](#2-variables-y-tipos-de-datos)
3. [Funciones en JavaScript](#3-funciones-en-javascript)
4. [Manipulación del DOM](#4-manipulación-del-dom)
5. [Eventos y Listeners](#5-eventos-y-listeners)
6. [Arrays y Objetos](#6-arrays-y-objetos)
7. [Condicionales y Bucles](#7-condicionales-y-bucles)
8. [LocalStorage (Guardar Datos)](#8-localstorage-guardar-datos)
9. [Template Strings](#9-template-strings)
10. [Módulos y Organización](#10-módulos-y-organización)

---

## 1. Estructura HTML Básica

### ¿Qué aprenderás?
- Cómo crear la estructura base de una página web
- Elementos HTML semánticos
- Vinculación de archivos CSS y JavaScript

### Paso 1.1: Crear el archivo HTML

Crea un archivo llamado `index.html`:

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>BLACKTRACE - Simulador de Investigación Digital</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header>
        <h1>🔍 BLACKTRACE</h1>
        <p>Simulador de Investigación Digital</p>
    </header>
    
    <main>
        <!-- Aquí irá nuestro contenido -->
    </main>
    
    <script src="script.js"></script>
</body>
</html>
```

### Conceptos Clave:
- `<!DOCTYPE html>`: Le dice al navegador que es HTML5
- `<head>`: Contiene metadatos (no se ve en la página)
- `<body>`: Contiene el contenido visible
- `<script src="script.js">`: Vincula nuestro archivo JavaScript

---

## 2. Variables y Tipos de Datos

### ¿Qué aprenderás?
- Cómo declarar variables con `let`, `const` y `var`
- Tipos de datos: string, number, boolean, object, array
- Diferencias entre `let` y `const`

### Paso 2.1: Crear el archivo JavaScript

Crea `script.js` y empieza con variables:

```javascript
// VARIABLES - Almacenan información

// let: Puede cambiar su valor
let investigador = "Agente 007";
let casosResueltos = 0;

// const: NO puede cambiar (valor constante)
const nombreAgencia = "BLACKTRACE";
const version = "1.0.0";

// Tipos de datos básicos
let direccionIP = "192.168.1.100";  // String (texto)
let puerto = 8080;                   // Number (número)
let activo = true;                   // Boolean (verdadero/falso)

// Objeto: Agrupa información relacionada
let caso = {
    id: 1,
    ip: "192.168.1.100",
    fecha: "2024-01-15",
    estado: "activo"
};

// Array: Lista de elementos
let historialIPs = ["192.168.1.100", "10.0.0.5", "172.16.0.1"];
```

### Conceptos Clave:
- **let**: Variable que puede cambiar
- **const**: Constante que NO puede cambiar
- **String**: Texto entre comillas
- **Number**: Números (sin comillas)
- **Boolean**: `true` o `false`
- **Object**: `{ clave: valor }`
- **Array**: `[elemento1, elemento2]`

---

## 3. Funciones en JavaScript

### ¿Qué aprenderás?
- Cómo crear funciones reutilizables
- Parámetros y argumentos
- Return (retornar valores)
- Funciones flecha (arrow functions)

### Paso 3.1: Crear funciones básicas

```javascript
// FUNCIÓN TRADICIONAL
function rastrearIP(ip) {
    console.log("Rastreando IP:", ip);
    return "IP encontrada: " + ip;
}

// FUNCIÓN FLECHA (más moderna)
const analizarCaso = (casoId) => {
    console.log("Analizando caso:", casoId);
    return `Caso ${casoId} analizado`;
};

// FUNCIÓN SIN PARÁMETROS
const iniciarSimulador = () => {
    console.log("Simulador iniciado");
    return true;
};

// FUNCIÓN QUE RETORNA UN OBJETO
const crearReporte = (ip, fecha) => {
    return {
        ip: ip,
        fecha: fecha,
        estado: "completado"
    };
};

// Llamar funciones
let resultado = rastrearIP("192.168.1.100");
console.log(resultado);
```

### Conceptos Clave:
- `function nombreFuncion() {}`: Función tradicional
- `const nombre = () => {}`: Función flecha
- `(parametro)`: Lo que recibe la función
- `return`: Lo que devuelve la función

---

## 4. Manipulación del DOM

### ¿Qué aprenderás?
- Qué es el DOM (Document Object Model)
- Cómo seleccionar elementos HTML
- Cómo modificar contenido, estilos y atributos

### Paso 4.1: Seleccionar elementos

Primero, actualiza tu HTML con elementos que podamos manipular:

```html
<main>
    <div id="panel-investigacion">
        <h2>Panel de Investigación</h2>
        <input type="text" id="input-ip" placeholder="Ingresa una IP">
        <button id="btn-rastrear">Rastrear IP</button>
        <div id="resultado"></div>
    </div>
</main>
```

Ahora en JavaScript:

```javascript
// SELECCIONAR ELEMENTOS DEL DOM

// Por ID (retorna UN elemento)
const inputIP = document.getElementById("input-ip");
const botonRastrear = document.getElementById("btn-rastrear");
const divResultado = document.getElementById("resultado");

// Por selector CSS (retorna el PRIMER elemento)
const panel = document.querySelector("#panel-investigacion");

// Por selector CSS (retorna TODOS los elementos)
const todosLosInputs = document.querySelectorAll("input");

// MODIFICAR CONTENIDO
divResultado.textContent = "Resultado aquí";  // Solo texto
divResultado.innerHTML = "<strong>Resultado</strong>";  // HTML

// MODIFICAR ESTILOS
divResultado.style.backgroundColor = "#000";
divResultado.style.color = "#0f0";
divResultado.style.padding = "20px";

// MODIFICAR ATRIBUTOS
inputIP.setAttribute("placeholder", "Nuevo placeholder");
inputIP.value = "192.168.1.1";  // Para inputs, usar .value
```

### Conceptos Clave:
- `document`: Representa toda la página HTML
- `getElementById()`: Busca por ID
- `querySelector()`: Busca con CSS selector
- `.textContent`: Cambia texto plano
- `.innerHTML`: Cambia HTML
- `.style`: Cambia estilos CSS

---

## 5. Eventos y Listeners

### ¿Qué aprenderás?
- Cómo detectar acciones del usuario (clicks, teclas, etc.)
- Event listeners (escuchadores de eventos)
- Event handlers (manejadores de eventos)

### Paso 5.1: Agregar eventos

```javascript
// EVENTO CLICK
botonRastrear.addEventListener("click", function() {
    const ip = inputIP.value;
    console.log("IP ingresada:", ip);
    divResultado.textContent = `Rastreando: ${ip}`;
});

// EVENTO CON FUNCIÓN FLECHA
botonRastrear.addEventListener("click", () => {
    const ip = inputIP.value;
    mostrarResultado(ip);
});

// EVENTO ENTER EN EL INPUT
inputIP.addEventListener("keypress", (evento) => {
    // evento.key contiene la tecla presionada
    if (evento.key === "Enter") {
        const ip = inputIP.value;
        rastrearIP(ip);
    }
});

// FUNCIÓN PARA MOSTRAR RESULTADO
function mostrarResultado(ip) {
    if (ip === "") {
        divResultado.textContent = "⚠️ Por favor ingresa una IP";
        divResultado.style.color = "#ff0";
    } else {
        divResultado.textContent = `✅ IP rastreada: ${ip}`;
        divResultado.style.color = "#0f0";
    }
}
```

### Conceptos Clave:
- `addEventListener()`: Escucha eventos
- `"click"`: Tipo de evento
- `evento`: Objeto con información del evento
- `evento.key`: Tecla presionada
- Función callback: Se ejecuta cuando ocurre el evento

---

## 6. Arrays y Objetos

### ¿Qué aprenderás?
- Cómo trabajar con listas (arrays)
- Métodos de arrays: push, pop, map, filter
- Cómo trabajar con objetos
- Acceder a propiedades de objetos

### Paso 6.1: Trabajar con arrays y objetos

```javascript
// ARRAYS - Listas de elementos
let casos = [];  // Array vacío

// Agregar elementos
casos.push({
    id: 1,
    ip: "192.168.1.100",
    fecha: "2024-01-15"
});

casos.push({
    id: 2,
    ip: "10.0.0.5",
    fecha: "2024-01-16"
});

// Recorrer array con forEach
casos.forEach((caso) => {
    console.log(`Caso ${caso.id}: ${caso.ip}`);
});

// Filtrar array
let casosActivos = casos.filter((caso) => {
    return caso.estado === "activo";
});

// Buscar en array
let casoEncontrado = casos.find((caso) => {
    return caso.ip === "192.168.1.100";
});

// Mapear array (transformar cada elemento)
let soloIPs = casos.map((caso) => {
    return caso.ip;
});

// OBJETOS - Agrupar información
let investigacion = {
    id: 1,
    ip: "192.168.1.100",
    fecha: new Date(),
    detalles: {
        pais: "México",
        ciudad: "CDMX",
        proveedor: "ISP Local"
    },
    activa: true
};

// Acceder a propiedades
console.log(investigacion.ip);  // "192.168.1.100"
console.log(investigacion.detalles.pais);  // "México"
console.log(investigacion["ip"]);  // Otra forma de acceder
```

### Conceptos Clave:
- `push()`: Agrega al final del array
- `forEach()`: Recorre cada elemento
- `filter()`: Filtra elementos
- `find()`: Busca un elemento
- `map()`: Transforma cada elemento
- `.propiedad`: Accede a propiedad de objeto

---

## 7. Condicionales y Bucles

### ¿Qué aprenderás?
- if/else (condicionales)
- Operadores de comparación
- Bucles: for, while
- Operadores lógicos (&&, ||, !)

### Paso 7.1: Condicionales

```javascript
// IF/ELSE - Toma decisiones
function validarIP(ip) {
    if (ip === "") {
        return "IP vacía";
    } else if (ip.length < 7) {
        return "IP muy corta";
    } else {
        return "IP válida";
    }
}

// OPERADORES DE COMPARACIÓN
let numero = 10;

if (numero > 5) {        // Mayor que
    console.log("Es mayor");
}

if (numero < 20) {       // Menor que
    console.log("Es menor");
}

if (numero === 10) {     // Igual (estricto)
    console.log("Es exactamente 10");
}

if (numero !== 5) {      // Diferente
    console.log("No es 5");
}

// OPERADORES LÓGICOS
let ip = "192.168.1.1";
let activo = true;

if (ip !== "" && activo) {  // && = Y (ambos deben ser true)
    console.log("IP válida y activa");
}

if (ip === "" || !activo) {  // || = O (uno debe ser true)
    console.log("IP vacía o inactiva");
}

// SWITCH - Múltiples condiciones
function obtenerEstado(codigo) {
    switch(codigo) {
        case 200:
            return "Éxito";
        case 404:
            return "No encontrado";
        case 500:
            return "Error del servidor";
        default:
            return "Desconocido";
    }
}
```

### Paso 7.2: Bucles

```javascript
// FOR - Repite código un número de veces
for (let i = 0; i < 5; i++) {
    console.log("Iteración:", i);
}

// FOR...OF - Recorre arrays
let ips = ["192.168.1.1", "10.0.0.1", "172.16.0.1"];
for (let ip of ips) {
    console.log("IP:", ip);
}

// FOR...IN - Recorre propiedades de objetos
let caso = { id: 1, ip: "192.168.1.1", activo: true };
for (let propiedad in caso) {
    console.log(propiedad + ":", caso[propiedad]);
}

// WHILE - Repite mientras la condición sea true
let contador = 0;
while (contador < 5) {
    console.log("Contador:", contador);
    contador++;
}
```

### Conceptos Clave:
- `if/else`: Toma decisiones
- `===`: Comparación estricta (igual)
- `!==`: Diferente
- `&&`: Y lógico
- `||`: O lógico
- `for`: Bucle con contador
- `while`: Bucle con condición

---

## 8. LocalStorage (Guardar Datos)

### ¿Qué aprenderás?
- Cómo guardar datos en el navegador
- Persistencia de datos (no se pierden al recargar)
- JSON.stringify y JSON.parse

### Paso 8.1: Guardar y recuperar datos

```javascript
// GUARDAR DATOS
function guardarCaso(caso) {
    // Obtener casos existentes
    let casos = obtenerCasos();
    
    // Agregar nuevo caso
    casos.push(caso);
    
    // Guardar en localStorage (como string)
    localStorage.setItem("casos", JSON.stringify(casos));
}

// RECUPERAR DATOS
function obtenerCasos() {
    // Obtener string del localStorage
    let casosString = localStorage.getItem("casos");
    
    // Si no hay datos, retornar array vacío
    if (casosString === null) {
        return [];
    }
    
    // Convertir string a array/objeto
    return JSON.parse(casosString);
}

// ELIMINAR DATOS
function eliminarCaso(id) {
    let casos = obtenerCasos();
    casos = casos.filter(caso => caso.id !== id);
    localStorage.setItem("casos", JSON.stringify(casos));
}

// LIMPIAR TODO
function limpiarDatos() {
    localStorage.removeItem("casos");
}
```

### Conceptos Clave:
- `localStorage.setItem()`: Guarda datos
- `localStorage.getItem()`: Recupera datos
- `JSON.stringify()`: Convierte objeto/array a string
- `JSON.parse()`: Convierte string a objeto/array
- Los datos persisten aunque cierres el navegador

---

## 9. Template Strings

### ¿Qué aprenderás?
- Cómo crear strings dinámicos
- Interpolación de variables
- Strings multilínea

### Paso 9.1: Usar template strings

```javascript
// TEMPLATE STRINGS - Strings con variables
let ip = "192.168.1.100";
let fecha = "2024-01-15";

// Forma antigua (concatenación)
let mensaje1 = "IP: " + ip + " - Fecha: " + fecha;

// Forma moderna (template string)
let mensaje2 = `IP: ${ip} - Fecha: ${fecha}`;

// Strings multilínea
let reporte = `
    ===== REPORTE DE INVESTIGACIÓN =====
    IP: ${ip}
    Fecha: ${fecha}
    Estado: Activo
    ====================================
`;

// En funciones
function crearReporte(ip, fecha, estado) {
    return `
        <div class="reporte">
            <h3>Reporte de Investigación</h3>
            <p><strong>IP:</strong> ${ip}</p>
            <p><strong>Fecha:</strong> ${fecha}</p>
            <p><strong>Estado:</strong> ${estado}</p>
        </div>
    `;
}
```

### Conceptos Clave:
- Usar comillas invertidas: `` ` ``
- `${variable}`: Inserta el valor de la variable
- Permite múltiples líneas fácilmente
- Más legible que concatenar con `+`

---

## 10. Módulos y Organización

### ¿Qué aprenderás?
- Cómo organizar código en funciones
- Separar responsabilidades
- Crear código reutilizable

### Paso 10.1: Estructura organizada

```javascript
// ============================================
// MÓDULO: GESTIÓN DE CASOS
// ============================================

const CasosManager = {
    // Propiedades
    casos: [],
    contadorId: 1,
    
    // Métodos (funciones dentro de objeto)
    agregarCaso: function(ip, fecha) {
        const nuevoCaso = {
            id: this.contadorId++,
            ip: ip,
            fecha: fecha,
            estado: "activo"
        };
        this.casos.push(nuevoCaso);
        this.guardar();
        return nuevoCaso;
    },
    
    eliminarCaso: function(id) {
        this.casos = this.casos.filter(caso => caso.id !== id);
        this.guardar();
    },
    
    obtenerCaso: function(id) {
        return this.casos.find(caso => caso.id === id);
    },
    
    guardar: function() {
        localStorage.setItem("casos", JSON.stringify(this.casos));
    },
    
    cargar: function() {
        const datos = localStorage.getItem("casos");
        if (datos) {
            this.casos = JSON.parse(datos);
        }
    }
};

// ============================================
// MÓDULO: INTERFAZ DE USUARIO
// ============================================

const UI = {
    mostrarCaso: function(caso) {
        const div = document.getElementById("resultado");
        div.innerHTML = `
            <div class="caso">
                <h3>Caso #${caso.id}</h3>
                <p>IP: ${caso.ip}</p>
                <p>Fecha: ${caso.fecha}</p>
                <p>Estado: ${caso.estado}</p>
            </div>
        `;
    },
    
    limpiar: function() {
        document.getElementById("resultado").innerHTML = "";
    },
    
    mostrarError: function(mensaje) {
        const div = document.getElementById("resultado");
        div.innerHTML = `<p class="error">⚠️ ${mensaje}</p>`;
    }
};

// ============================================
// INICIALIZACIÓN
// ============================================

function iniciar() {
    // Cargar datos guardados
    CasosManager.cargar();
    
    // Configurar eventos
    const boton = document.getElementById("btn-rastrear");
    boton.addEventListener("click", () => {
        const ip = document.getElementById("input-ip").value;
        if (ip === "") {
            UI.mostrarError("Por favor ingresa una IP");
        } else {
            const caso = CasosManager.agregarCaso(ip, new Date().toLocaleDateString());
            UI.mostrarCaso(caso);
        }
    });
}

// Ejecutar cuando la página cargue
document.addEventListener("DOMContentLoaded", iniciar);
```

### Conceptos Clave:
- **Objetos con métodos**: Funciones dentro de objetos
- **this**: Se refiere al objeto actual
- **Separación de responsabilidades**: Cada módulo hace una cosa
- **DOMContentLoaded**: Se ejecuta cuando HTML está listo

---

## 🎓 Ejercicios Prácticos

### Ejercicio 1: Validación de IP
Crea una función que valide si una IP tiene el formato correcto (4 números separados por puntos).

### Ejercicio 2: Historial de Búsquedas
Muestra una lista de todas las IPs rastreadas anteriormente.

### Ejercicio 3: Estadísticas
Crea una función que muestre cuántos casos hay en total y cuántos están activos.

### Ejercicio 4: Búsqueda
Permite buscar un caso por su ID o IP.

---

## 📝 Resumen de Conceptos Aprendidos

1. ✅ **Variables**: `let`, `const` para almacenar datos
2. ✅ **Tipos de Datos**: string, number, boolean, object, array
3. ✅ **Funciones**: Código reutilizable con parámetros y return
4. ✅ **DOM**: Seleccionar y modificar elementos HTML
5. ✅ **Eventos**: Responder a acciones del usuario
6. ✅ **Arrays**: Listas con métodos como push, filter, map
7. ✅ **Objetos**: Agrupar información relacionada
8. ✅ **Condicionales**: if/else para tomar decisiones
9. ✅ **Bucles**: for, while para repetir código
10. ✅ **LocalStorage**: Guardar datos en el navegador
11. ✅ **Template Strings**: Strings dinámicos con `${}`
12. ✅ **Organización**: Módulos y separación de código

---

## 🚀 Próximos Pasos

1. Agrega estilos CSS para hacer la interfaz más atractiva
2. Implementa más funcionalidades (búsqueda, filtros, ordenamiento)
3. Agrega animaciones y transiciones
4. Crea un sistema de autenticación simulado
5. Genera reportes en PDF (usando librerías)

---

## 💡 Consejos para Aprender

1. **Practica**: Escribe el código tú mismo, no solo lo copies
2. **Experimenta**: Cambia valores y ve qué pasa
3. **Lee errores**: Los mensajes de error te enseñan mucho
4. **Console.log**: Usa `console.log()` para ver qué contienen las variables
5. **Divide y vencerás**: Divide problemas grandes en pequeños
6. **Comenta tu código**: Explica qué hace cada parte

---

## 📚 Recursos Adicionales

- [MDN Web Docs - JavaScript](https://developer.mozilla.org/es/docs/Web/JavaScript)
- [JavaScript.info](https://es.javascript.info/)
- [freeCodeCamp - JavaScript](https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/)

---

¡Feliz aprendizaje! 🎉

