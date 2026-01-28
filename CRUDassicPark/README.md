# CRUDassicPark 🦖

Sistema de Control y Gestión de Dinosaurios - Aplicación Web Interactiva

## 📋 Descripción

CRUDassicPark es una aplicación web desarrollada con **JavaScript Vanilla** que simula un laboratorio ficticio para estudiar, controlar y clasificar dinosaurios dentro de un parque experimental. La aplicación permite gestionar dinosaurios de forma dinámica, simular sus estados y controlar visualmente su evolución.

## 🎯 Características Principales

- ✅ **CRUD Completo**: Crear, leer, actualizar y eliminar dinosaurios
- ✅ **Sistema de Estados Dinámico**: Los dinosaurios cambian de estado según su energía
- ✅ **Renderizado 100% Dinámico**: Toda la interfaz se genera desde JavaScript
- ✅ **Interacciones**: Alimentar, dormir, enfurecer y eliminar dinosaurios
- ✅ **Filtros y Búsqueda**: Filtrar por estado, nivel de peligro y buscar por nombre
- ✅ **Estadísticas en Tiempo Real**: Panel con métricas del parque
- ✅ **Validaciones**: Sistema completo de validación de formularios
- ✅ **Feedback Visual**: Animaciones y estilos según el estado de cada dinosaurio

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos personalizados con animaciones
- **JavaScript Vanilla**: Lógica de la aplicación (ES6+)
- **Bootstrap 5.3.2**: Framework CSS para diseño responsive
- **Bootstrap Icons**: Iconografía

## 📁 Estructura del Proyecto

```
CRUDassicPark/
│
├── index.html          # Estructura HTML principal
├── styles.css          # Estilos personalizados
├── app.js             # Lógica principal de la aplicación
└── README.md          # Documentación del proyecto
```

## 🏗️ Estructura del Estado

El estado global de la aplicación se almacena en el objeto `estadoParque`:

```javascript
const estadoParque = {
    dinosaurios: [],      // Array de objetos Dinosaurio
    siguienteId: 1        // Contador para IDs únicos
};
```

### Modelo de Dinosaurio

Cada dinosaurio es una instancia de la clase `Dinosaurio` con los siguientes atributos:

```javascript
{
    id: Number,              // Identificador único
    nombre: String,          // Nombre del dinosaurio
    especie: String,         // Especie (ej: "Tyrannosaurus Rex")
    nivelPeligro: String,   // "bajo" | "medio" | "alto"
    energia: Number,         // 0-100 (porcentaje)
    estado: String,         // Estado actual calculado
    fechaCreacion: Date     // Fecha de registro
}
```

## 🎮 Estados del Sistema

### Estados de Dinosaurios

Los dinosaurios pueden encontrarse en uno de los siguientes estados:

1. **Tranquilo** (`tranquilo`)
   - Energía: 30-100%
   - Color: Verde
   - Comportamiento: Normal

2. **Hambriento** (`hambriento`)
   - Energía: 11-30%
   - Color: Amarillo
   - Comportamiento: Necesita alimentación

3. **Agresivo** (`agresivo`)
   - Puede ser inducido por acción del usuario
   - Color: Rojo
   - Comportamiento: Peligroso, pierde energía

4. **Dormido** (`dormido`)
   - Inducido por acción del usuario
   - Color: Gris
   - Comportamiento: Recupera energía, no puede realizar otras acciones

5. **Crítico** (`critico`)
   - Energía: 0-10%
   - Color: Rojo oscuro
   - Comportamiento: Estado de emergencia

### Niveles de Peligro

- **Bajo**: Dinosaurios herbívoros o pacíficos
- **Medio**: Dinosaurios con comportamiento moderado
- **Alto**: Dinosaurios carnívoros o muy peligrosos

## ⚙️ Reglas de Lógica

### Cálculo de Estado

El estado se calcula automáticamente según la energía:

```javascript
if (energia <= 10) → CRITICO
else if (energia <= 30) → HAMBRIENTO
else → TRANQUILO
```

### Acciones Disponibles

#### Alimentar
- **Efecto**: Aumenta energía en +20%
- **Restricción**: No disponible si está dormido
- **Resultado**: Cambia estado según nueva energía

#### Dormir
- **Efecto**: Recupera energía en +30%, cambia estado a DORMIDO
- **Restricción**: No disponible si está agresivo o ya dormido
- **Resultado**: El dinosaurio no puede realizar otras acciones

#### Despertar
- **Efecto**: Vuelve al estado calculado según energía
- **Disponible**: Solo si está dormido

#### Enfurecer
- **Efecto**: Cambia a estado AGRESIVO, pierde -15% de energía
- **Restricción**: No disponible si está dormido o ya agresivo
- **Resultado**: Estado peligroso, requiere atención

#### Eliminar
- **Efecto**: Remueve el dinosaurio del parque
- **Confirmación**: Requiere confirmación del usuario

### Pérdida Natural de Energía

- Cada 10 segundos, los dinosaurios (excepto los dormidos) tienen un 10% de probabilidad de perder 1% de energía
- Esto simula el paso del tiempo y el desgaste natural

### Validaciones

1. **Nombre**: Obligatorio, mínimo 2 caracteres, único en el parque
2. **Especie**: Obligatorio
3. **Nivel de Peligro**: Debe ser uno de los valores válidos
4. **Energía**: Obligatorio, número entre 0 y 100

## 🎨 Decisiones de Diseño

### Renderizado Dinámico

- **Toda la interfaz se genera desde JavaScript** usando:
  - `createElement()` para crear elementos
  - `appendChild()` para agregar al DOM
  - `innerHTML` para contenido complejo
  - `classList` para manejo de clases CSS

- **No hay dinosaurios hardcodeados en HTML**: Todo se crea dinámicamente

### Feedback Visual

- **Colores por Estado**: Cada estado tiene un color distintivo
- **Animaciones CSS**:
  - `pulse` para hambrientos
  - `shake` para agresivos
  - `critical-pulse` para críticos
  - `fadeIn` al crear nuevos dinosaurios

- **Barras de Energía**: Visualización gráfica del nivel de energía con colores:
  - Verde: Alta (≥60%)
  - Amarillo: Media (30-59%)
  - Rojo: Baja (<30%)

### Responsive Design

- Uso de Bootstrap Grid System
- Tarjetas adaptables según tamaño de pantalla
- Botones apilados en móviles

### UX/UI

- **Mensajes de Feedback**: Alertas claras para cada acción
- **Validación en Tiempo Real**: Errores mostrados en el formulario
- **Confirmaciones**: Para acciones destructivas (eliminar)
- **Estadísticas Visibles**: Panel siempre visible con métricas clave

## 🚀 Uso de la Aplicación

### Registrar un Dinosaurio

1. Completar el formulario con:
   - Nombre único
   - Especie
   - Nivel de peligro
   - Energía inicial (0-100)
2. Hacer clic en "Registrar Dinosaurio"
3. El dinosaurio aparecerá en la lista

### Interactuar con Dinosaurios

Cada tarjeta de dinosaurio tiene botones para:

- **Alimentar**: Aumenta energía
- **Dormir/Despertar**: Recupera energía
- **Enfurecer**: Cambia a estado agresivo
- **Eliminar**: Remueve del parque

### Filtrar y Buscar

- **Filtro por Estado**: Mostrar solo ciertos estados
- **Filtro por Peligro**: Filtrar por nivel de peligro
- **Búsqueda**: Buscar por nombre o especie
- **Solo Críticos**: Checkbox para ver solo dinosaurios en peligro

## 📊 Estadísticas del Parque

El panel de estadísticas muestra:

- **Total**: Cantidad total de dinosaurios
- **Críticos**: Dinosaurios en estado crítico
- **Peligro Alto**: Dinosaurios de alto riesgo
- **Energía Promedio**: Promedio de energía del parque

Todas las estadísticas se actualizan automáticamente.

## 🔧 Funcionalidades Técnicas

### Funciones Principales

- `crearDinosaurio()`: Valida y crea nuevo dinosaurio
- `eliminarDinosaurio()`: Remueve dinosaurio del parque
- `renderizarDinosaurios()`: Renderiza toda la lista dinámicamente
- `obtenerDinosauriosFiltrados()`: Aplica filtros y búsqueda
- `calcularEstadisticas()`: Calcula métricas del parque
- `mostrarMensaje()`: Muestra feedback al usuario

### Clase Dinosaurio

Métodos principales:

- `calcularEstado()`: Determina estado según energía
- `actualizarEnergia()`: Actualiza energía y recalcula estado
- `alimentar()`: Acción de alimentar
- `dormir()`: Acción de dormir
- `despertar()`: Acción de despertar
- `enfurecer()`: Acción de enfurecer

## 🎯 Requisitos Cumplidos

✅ Registro de dinosaurios con validaciones  
✅ Estado del parque en JavaScript  
✅ Renderizado 100% dinámico  
✅ Interacciones (alimentar, dormir, enfurecer, eliminar)  
✅ Sistema de lógica con reglas de negocio  
✅ Filtros y visualización  
✅ Estadísticas del parque  
✅ Validaciones y feedback visual  

## 📝 Notas de Desarrollo

- La aplicación usa **JavaScript Vanilla** sin frameworks
- Todo el renderizado es dinámico, sin HTML estático para dinosaurios
- El estado se mantiene en memoria (no hay persistencia)
- Las animaciones CSS mejoran la experiencia visual
- El código está organizado en secciones lógicas

## 👨‍💻 Autor

Desarrollado como ejercicio de aplicación web con JavaScript Vanilla.

---

**CRUDassicPark 🦖** - Sistema de Gestión de Dinosaurios

