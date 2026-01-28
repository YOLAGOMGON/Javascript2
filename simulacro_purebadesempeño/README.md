# ⚡ PokéManager - Sistema de Gestión Pokémon

Sistema web completo para la gestión de Pokémon, desarrollado con JavaScript vanilla. Permite a los entrenadores consultar Pokémon desde la PokeAPI, gestionar sus colecciones personales, crear equipos y administrar sus datos.

## 🎯 Características Principales

### Para Entrenadores
- ✅ **Catálogo Pokémon**: Consulta los primeros 151 Pokémon desde la PokeAPI
- ✅ **Búsqueda en Tiempo Real**: Busca Pokémon por nombre
- ✅ **Filtros por Tipo**: Filtra Pokémon por tipo (fuego, agua, eléctrico, etc.)
- ✅ **Vista Detallada**: Estadísticas completas, tipos, habilidades e imágenes
- ✅ **Colección Personal**: Guarda tus Pokémon favoritos en tu colección
- ✅ **Gestión de Equipos**: Crea equipos con hasta 6 Pokémon
- ✅ **Perfil de Entrenador**: Visualiza tus estadísticas y progreso

### Para Administradores
- ✅ **Panel de Administración**: Acceso completo al sistema
- ✅ **Gestión de Usuarios**: Visualiza todos los entrenadores registrados
- ✅ **Gestión de Colecciones**: Revisa las colecciones de todos los usuarios
- ✅ **Métricas del Sistema**: Estadísticas globales y tipos más comunes
- ✅ **Eliminación Global**: Capacidad de eliminar Pokémon de todas las colecciones

## 🚀 Inicio Rápido

### Requisitos
- Navegador web moderno (Chrome, Firefox, Edge, Safari)
- Servidor web local (opcional, puede abrirse directamente)

### Instalación

1. Clona o descarga el repositorio
2. Abre `index.html` en tu navegador
3. ¡Listo para usar!

### Usuarios de Prueba

El sistema viene con usuarios predefinidos:

**Administrador:**
- Email: `admin@pokemanager.com`
- Contraseña: `admin123`

**Entrenador 1:**
- Email: `ash@pokemanager.com`
- Contraseña: `trainer123`

**Entrenador 2:**
- Email: `misty@pokemanager.com`
- Contraseña: `trainer123`

También puedes crear nuevos usuarios desde la pantalla de registro.

## 📁 Estructura del Proyecto

```
/pokemanager
  ├── index.html          # Estructura HTML principal
  ├── styles.css          # Estilos y diseño responsive
  ├── app.js              # Lógica principal de la aplicación
  ├── api.js              # Módulo de integración con PokeAPI
  ├── state.js            # Gestión centralizada del estado
  ├── auth.js             # Sistema de autenticación
  └── README.md           # Esta documentación
```

## 🔧 Tecnologías Utilizadas

- **JavaScript ES6+**: Módulos, async/await, clases
- **PokeAPI**: API pública para datos de Pokémon
- **LocalStorage**: Persistencia de datos local
- **CSS3**: Diseño moderno y responsive
- **HTML5**: Estructura semántica

## 📖 Flujo de Uso

### 1. Autenticación
- Inicia sesión con uno de los usuarios de prueba o crea uno nuevo
- El sistema valida credenciales y asigna permisos según el rol

### 2. Catálogo Pokémon
- Navega al catálogo para ver los primeros 151 Pokémon
- Usa la búsqueda para encontrar Pokémon específicos
- Filtra por tipo usando el selector
- Haz clic en "Ver Detalle" para información completa

### 3. Colección Personal
- Desde el catálogo, agrega Pokémon a tu colección
- Visualiza todos tus Pokémon guardados
- Elimina Pokémon de tu colección cuando lo desees

### 4. Equipos Pokémon
- Crea equipos con nombres personalizados
- Selecciona hasta 6 Pokémon de tu colección
- Edita o elimina equipos existentes
- Visualiza la composición de cada equipo

### 5. Perfil
- Revisa tu información personal
- Consulta estadísticas: Pokémon registrados, equipos creados

### 6. Panel Administrador (solo admin)
- Accede a métricas globales del sistema
- Visualiza todos los entrenadores registrados
- Revisa colecciones de todos los usuarios

## 🔌 Integración con PokeAPI

El sistema consume la API pública de Pokémon:

**Endpoints Utilizados:**
- `GET /api/v2/pokemon?limit=151` - Lista de Pokémon
- `GET /api/v2/pokemon/{name}` - Detalle de Pokémon
- `GET /api/v2/pokemon-species/{name}` - Información de especie

**Características:**
- ✅ Manejo de errores con try/catch
- ✅ Validación de respuestas HTTP
- ✅ Cache de datos para optimización
- ✅ Estados de carga (loading)
- ✅ Mensajes de error descriptivos

## 💾 Persistencia de Datos

Todos los datos se almacenan en `localStorage`:

- **Usuarios**: Lista de usuarios registrados
- **Sesión**: Usuario actual autenticado
- **Colecciones**: Pokémon guardados por usuario
- **Equipos**: Equipos creados por usuario

Los datos persisten entre sesiones del navegador.

## 🎨 Características Técnicas

### Métodos de Array Utilizados
- `map()`: Transformación de datos de API y renderizado
- `filter()`: Filtrado de Pokémon por tipo y búsqueda
- `find()`: Búsqueda de usuarios y Pokémon específicos
- `some()`: Validación de existencia en colecciones
- `every()`: Validación de equipos completos

### Manejo de Errores
- Validación de formularios
- Manejo de errores de red
- Mensajes de error descriptivos
- Estados de carga visuales

### DOM Manipulation
- Renderizado dinámico de tarjetas
- Actualización de vistas
- Modales interactivos
- Navegación entre vistas

## 🛡️ Seguridad y Validaciones

- Validación de roles para acceso a vistas
- Protección de rutas según permisos
- Validación de formularios
- Confirmaciones para acciones destructivas
- Validación de límites (máx 6 Pokémon por equipo)

## 📱 Diseño Responsive

El sistema está optimizado para:
- 📱 Dispositivos móviles
- 💻 Tablets
- 🖥️ Escritorio

## 🚧 Funcionalidades Futuras (Retos Extra)

- Comparador de Pokémon
- Sistema de favoritos
- Buscador avanzado con múltiples filtros
- Filtro por estadísticas
- Exportar colección en JSON
- Ranking interno de entrenadores

## 📸 Capturas de Pantalla

*Nota: Agrega capturas de pantalla de las diferentes vistas del sistema*

## 👨‍💻 Desarrollo

### Estructura de Módulos

**app.js**: Orquesta toda la aplicación
- Gestión de vistas
- Event listeners
- Renderizado de componentes

**api.js**: Comunicación con PokeAPI
- Fetch requests
- Transformación de datos
- Manejo de errores

**state.js**: Estado centralizado
- Gestión de usuarios
- Colecciones y equipos
- Persistencia en localStorage

**auth.js**: Autenticación
- Login/Logout
- Registro de usuarios
- Validación de roles

## 📝 Notas Importantes

- El sistema funciona completamente en el cliente (frontend)
- No requiere servidor backend
- Los datos se almacenan localmente en el navegador
- La API de Pokémon es pública y no requiere autenticación

## 🐛 Solución de Problemas

**Problema**: Los Pokémon no cargan
- **Solución**: Verifica tu conexión a internet y que la PokeAPI esté disponible

**Problema**: Los datos no persisten
- **Solución**: Asegúrate de que localStorage esté habilitado en tu navegador

**Problema**: No puedo acceder al panel admin
- **Solución**: Inicia sesión con el usuario administrador

## 📄 Licencia

Este proyecto es un simulacro de prueba de desempeño para fines educativos.

## 🙏 Créditos

- **PokeAPI**: https://pokeapi.co - API pública de Pokémon
- **Diseño**: Inspirado en interfaces modernas de gestión de datos

---

Desarrollado con ❤️ usando JavaScript vanilla

