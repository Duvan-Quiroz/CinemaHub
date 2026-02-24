# 📁 ESTRUCTURA DE ARCHIVOS - CinemaHub

**Guía completa de qué archivo hace qué en la aplicación**

---

## 🎬 ARCHIVOS PRINCIPALES

### 📄 index.html (350 líneas)
**Tipo:** Página HTML / Plantilla SPA
**Propósito:** Estructura principal de la aplicación (Single Page Application)

**Contiene:**
- Barra de navegación
- Secciones dinámicas (home, movies, admin, etc)
- Modales (detalles película, formulario)
- Notificaciones (toast)
- Imports de CSS y JavaScript

**Responsabilidades:**
```
✅ Estructura de HTML
✅ Placeholders para contenido dinámico
✅ Formularios de login/registro
✅ Modales de interacción
❌ NO contiene lógica de negocio
❌ NO valida datos
```

**Cómo se usa:**
```javascript
// JavaScript manipula index.html
document.getElementById('moviesGrid').innerHTML = ...  // Llenar contenido
document.getElementById('loginSection').classList.remove('hidden')  // Mostrar sección
```

---

## 🎨 ARCHIVOS CSS

### css/styles.css (200 líneas)
**Tipo:** Hoja de estilos CSS personalizado
**Framework:** Tailwind CSS (CDN)

**Contiene:**
- Estilos personalizados (no cubiertos por Tailwind)
- Animaciones
- Media queries
- Scrollbars personalizadas
- Efectos hover mejorados
- Estilos de impresión

**Ejemplos:**
```css
/* Animaciones */
@keyframes slideIn, @keyframes fadeIn, @keyframes scaleUp

/* Mejoras visuales */
.carousel::-webkit-scrollbar-thumb { background: #ef4444 }

/* Responsive */
@media (max-width: 640px) { ... }

/* Accesibilidad */
@media (prefers-reduced-motion: reduce) { ... }
```

**Nota:** Tailwind CSS se carga desde CDN en index.html

---

## 🤖 ARCHIVOS JAVASCRIPT

### js/storage.js (~200 líneas)
**Tipo:** Módulo de Storage
**Patrón:** Module Pattern, Singleton Pattern
**Responsabilidad:** Gestión de localStorage

**Exports:**
```javascript
const StorageManager = {
    // Inicialización
    initialize()
    
    // Datos genéricos
    getData(key), setData(key, value)
    
    // Usuarios
    getUsers(), saveUsers(), getUserByEmail(), getUserById()
    createUser(), hashPassword(), verifyPassword()
    getCurrentUser(), setCurrentUser(), clearCurrentUser()
    
    // Películas
    getMovies(), saveMovies(), getMovieById()
    createMovie(), updateMovie(), deleteMovie()
    incrementMovieViews(), incrementMovieLikes()
    
    // Favoritos
    getFavorites(), addFavorite(), removeFavorite()
    isFavorite()
    
    // Categorías
    getCategories(), saveCategories()
    
    // Datos por defecto
    getDefaultMovies()
}
```

**Estructura de datos:**
```javascript
// Usuarios en localStorage
{
    id: 1,
    name: "Juan",
    email: "juan@email.com",
    password: <hash>,
    role: "user",
    createdAt: <timestamp>
}

// Películas en localStorage
{
    id: 1,
    title: "Inception",
    category: "Ciencia Ficción",
    director: "Christopher Nolan",
    year: 2010,
    duration: 148,
    rating: 8.8,
    poster: <url>,
    description: <text>,
    views: 1250,
    likes: 425
}
```

**Error handling:**
- Try-catch en todas las operaciones de localStorage
- Validación de datos antes de guardar
- Manejo de QuotaExceededError

---

### js/auth.js (~150 líneas)
**Tipo:** Módulo de Autenticación
**Patrón:** Module Pattern
**Responsabilidad:** Login, registro, autorización

**Exports:**
```javascript
const AuthManager = {
    // Autenticación
    login(email, password)
    register(name, email, password, passwordConfirm)
    logout()
    
    // Estado
    getCurrentUser()
    isAuthenticated()
    isAdmin()
    isUser()
    hasPermission(action)
    
    // Utilidades
    isValidEmail(email)
    getCurrentUserId()
    getCurrentUserName()
}

// Guards globales
requireAuth()  // Redirige si no autenticado
requireAdmin()  // Redirige si no es admin
```

**Flujo de login:**
```
1. Validar email y password
2. Buscar usuario en StorageManager
3. Verificar contraseña hasheada
4. Si OK: setCurrentUser() → StorageManager
5. Si NO: return { error: '...' }
```

**Flujo de registro:**
```
1. Validar todos los campos
2. Verificar passwords coinciden
3. Validar email format
4. Crear usuario → StorageManager
5. Auto-login con credenciales nuevas
```

**Sistema de roles:**
```javascript
'user':  Puede ver películas, guardar favoritos
'admin': Puede hacer todo + CRUD películas
```

---

### js/movies.js (~250 líneas)
**Tipo:** Módulo de Lógica de Negocio
**Patrón:** Module Pattern, Manager Pattern
**Responsabilidad:** Búsqueda, filtrado, CRUD de películas

**Exports:**
```javascript
const MovieManager = {
    // Estado
    state = {
        searchTerm: '',
        categoryFilter: '',
        sortBy: '',
        filteredMovies: []
    }
    
    // Búsqueda y filtrado
    searchMovies(query)              // O(n) - búsqueda lineal
    filterByCategory(movies, cat)    // O(n)
    sortMovies(movies, by)           // O(n log n)
    applyFilters(search, cat, sort)  // O(n log n) - pipeline
    resetFilters()
    
    // Películas especiales
    getTrendingMovies(limit)         // Top por likes
    getFeaturedMovies(limit)         // Top por rating
    getRecommendations(userId)       // Basado en favoritos
    
    // CRUD (requiere admin)
    createMovie(data)
    updateMovie(id, data)
    deleteMovie(id)
    
    // Favoritos
    addToFavorites(userId, movieId)
    removeFromFavorites(userId, movieId)
    isFavorite(userId, movieId)
    getUserFavorites(userId)
    
    // Utilidades
    getMovieById(id)
    recordView(movieId)
    getStatistics()
}
```

**Algoritmos principales:**

1. **Búsqueda:** O(n)
```javascript
// Busca en 4 campos simultáneamente
searchMovies(query) {
    return movies.filter(movie =>
        movie.title.includes(query) ||
        movie.director.includes(query) ||
        movie.description.includes(query) ||
        movie.category.includes(query)
    )
}
```

2. **Pipeline de filtrado:** O(n log n)
```javascript
applyFilters(search, category, sortBy) {
    let results = this.searchMovies(search)      // O(n)
    results = this.filterByCategory(results)     // O(n)
    results = this.sortMovies(results, sortBy)   // O(n log n)
    return results
}
```

3. **Trending:** O(n log n)
```javascript
getTrendingMovies(limit) {
    return movies
        .sort((a,b) => (b.likes||0) - (a.likes||0))
        .slice(0, limit)
}
```

---

### js/ui.js (~200 líneas)
**Tipo:** Módulo de Interfaz de Usuario
**Patrón:** Module Pattern, Component Pattern
**Responsabilidad:** Renderizado de componentes

**Exports:**
```javascript
const UIManager = {
    // Componentes
    createMovieCard(movie)
    createCarouselItem(movie)
    createAdminMovieRow(movie)
    
    // Renderizado
    renderMoviesGrid(movies, containerId)
    renderCarousel(movies, containerId)
    renderAdminTable(movies)
    updateAdminStats()
    updateNavbar()
    
    // Utilidades
    populateCategorySelect(selectId)
    showToast(message, type, duration)
    showConfirm(message, onConfirm, onCancel)
    clearSearchInput()
}

// Función global (alias)
function showToast(message, type) { ... }
```

**Componentes:**

1. **Movie Card** - Tarjeta individual
```html
<div class="bg-gray-800 rounded-lg">
    <img src="poster">
    <h3>Título</h3>
    <p>⭐ Rating</p>
</div>
```

2. **Carousel Item** - Item del carrusel
```html
<div class="w-48 h-80 rounded-lg">
    <img src="poster">
    <div class="gradient">
        <h3>Título</h3>
        <p>⭐ Rating</p>
    </div>
</div>
```

3. **Admin Row** - Fila de tabla
```html
<tr>
    <td>Título</td>
    <td>Categoría</td>
    <td>Año</td>
    <td>Rating</td>
    <td>
        <button>Ver</button>
        <button>Editar</button>
        <button>Eliminar</button>
    </td>
</tr>
```

---

### js/main.js (~400 líneas)
**Tipo:** Script principal
**Patrón:** Entry Point, Event handlers
**Responsabilidad:** Coordinación y navegación

**Exports (funciones globales):**
```javascript
// Navegación
navigateTo(page)
renderHomePage()
renderMoviesPage()
renderFavoritesPage()
renderAdminPage()

// Autenticación
handleLogin(event)
handleRegister(event)
loginAsDemo()
loginAsAdmin()
logout()
showUserMenu()

// Películas
openMovieModal(movieId)
closeMovieModal()
toggleFavorite()
showAddMovieForm()
showEditMovieForm()
handleSaveMovie(event)
editMovie(movieId)
deleteMovie(movieId)
confirmDelete(movieId)
closeMovieFormModal()

// Búsqueda
handleSearch()
handleFilter()
resetFilters()

// UI
toggleMobileMenu()
```

**Flujo principal:**
```
1. DOMContentLoaded
   └─→ initializeApp()
       ├─ UIManager.updateNavbar()
       └─ renderHomePage()

2. Usuario interactúa
   └─→ Event listener dispara función
       └─→ Llama a Manager (auth, movies, ui)
           └─→ Actualiza UI

3. Navegación
   └─→ navigateTo(page)
       ├─ Oculta todas las secciones
       ├─ Muestra sección seleccionada
       └─ Scroll al top
```

**Event listeners:**
```javascript
// Form submission
form.addEventListener('submit', handleLogin)

// Input change
input.addEventListener('keyup', handleSearch)

// Select change
select.addEventListener('change', handleFilter)

// Click buttons
button.addEventListener('click', openMovieModal)
```

---

## 📚 ARCHIVOS DE DOCUMENTACIÓN

### README.md (~500 líneas)
**Propósito:** Documentación técnica completa

**Secciones:**
- Tabla de contenidos
- Características principales
- Arquitectura de la aplicación
- Roles y permisos (matriz)
- Estructura del proyecto
- Guía de uso
- API de módulos
- Algoritmos utilizados
- Seguridad y privacidad
- Buenas prácticas
- Flujos principales
- Testing manual

**Para quién:**
- Desarrolladores que quieren entender la app
- Revisores de código
- Colaboradores futuros

---

### INICIO_RAPIDO.md (~400 líneas)
**Propósito:** Guía de uso para nuevos usuarios

**Secciones:**
- Inicio rápido (3 pasos)
- Cuentas de demostración
- Características por rol
- Ejemplos de búsqueda
- Datos guardados automáticamente
- Flujos principales
- Configuración técnica
- Escenarios de prueba
- Preguntas frecuentes
- Troubleshooting
- Consejos de uso

**Para quién:**
- Usuarios finales
- Estudiantes aprendiendo
- Personas nuevas en la app

---

### EXPLICACION_CODIGO.md (~600 líneas)
**Propósito:** Explicación educativa del código

**Secciones:**
- Capas de la aplicación
- Flujo de datos
- Módulos explicados (con ejemplos)
- Algoritmos clave (con complejidad)
- Patrones de diseño
- Optimizaciones
- Flujos completos
- Casos edge
- Buenas prácticas resumidas
- Recursos para aprender

**Para quién:**
- Estudiantes de programación
- Personas aprendiendo JavaScript
- Aspirantes a senior level

---

### SEGURIDAD_ETICA.md (~400 líneas)
**Propósito:** Privacidad, seguridad y buenas prácticas

**Secciones:**
- Privacidad de datos
- Validación y control de acceso
- Aseguramiento de contraseñas
- Validación de resultados
- Ética en desarrollo
- Manejo de errores
- Protección contra ataques
- Cumplimiento normativo (GDPR, etc)
- Checklist de seguridad
- Educación sobre seguridad
- Responsabilidad social

**Para quién:**
- Desarrolladores senior
- Especialistas en seguridad
- Auditorías de código

---

### RESUMEN_EJECUTIVO.md (~500 líneas)
**Propósito:** Vista general del proyecto

**Secciones:**
- Descripción general
- Estructura del proyecto
- Características implementadas
- Seguridad y privacidad
- Tecnologías usadas
- Estadísticas de código
- Usuarios de demostración
- Cómo empezar
- Casos de prueba
- Conceptos aprendidos
- Métricas de calidad
- Características destacadas
- Mejoras futuras
- Conclusión

**Para quién:**
- Gerentes de proyecto
- Revisores rápidos
- Personas evaluando la app
- Portfolio profesional

---

## 🗂️ ESTRUCTURA COMPLETA

```
Cinema/
│
├── 📄 index.html                    (350 líneas) - Única página HTML
├── 📄 README.md                     (500 líneas) - Documentación técnica
├── 📄 INICIO_RAPIDO.md              (400 líneas) - Guía para usuarios
├── 📄 EXPLICACION_CODIGO.md         (600 líneas) - Educativo
├── 📄 SEGURIDAD_ETICA.md            (400 líneas) - Privacidad y seguridad
├── 📄 RESUMEN_EJECUTIVO.md          (500 líneas) - Vista general
├── 📄 ESTRUCTURA_ARCHIVOS.md        (Este archivo)
│
├── 📁 css/
│   └── 🎨 styles.css                (200 líneas) - Estilos personalizados
│
├── 📁 js/
│   ├── 💾 storage.js                (200 líneas) - Storage management
│   ├── 🔐 auth.js                   (150 líneas) - Autenticación
│   ├── 🎬 movies.js                 (250 líneas) - Lógica de películas
│   ├── 🎨 ui.js                     (200 líneas) - Componentes UI
│   └── 🎯 main.js                   (400 líneas) - Coordinación
│
└── 📁 assets/                       (Folder para futuros recursos)
```

---

## 📊 ESTADÍSTICAS

**Código JavaScript:**
```
storage.js       ~200 líneas
auth.js          ~150 líneas
movies.js        ~250 líneas
ui.js            ~200 líneas
main.js          ~400 líneas
———————————————————
TOTAL            ~1,200 líneas
```

**Código HTML + CSS:**
```
index.html       ~350 líneas
styles.css       ~200 líneas
———————————————————
TOTAL            ~550 líneas
```

**Documentación:**
```
README.md        ~500 líneas
INICIO_RAPIDO    ~400 líneas
EXPLICACION      ~600 líneas
SEGURIDAD_ETICA  ~400 líneas
RESUMEN          ~500 líneas
ESTRUCTURA       ~300 líneas
———————————————————
TOTAL            ~2,700 líneas
```

**Resumen Total:**
```
Código:          ~1,750 líneas
Documentación:   ~2,700 líneas
PROYECTO:        ~4,450 líneas
Ratio Doc/Code:  ~1.54x (Excelente)
```

---

## 🔄 DEPENDENCIAS ENTRE MÓDULOS

```
index.html
    ↓
    ├── css/styles.css
    │
    └── js/
        ├── storage.js (datos)
        │   ↓
        ├── auth.js (usa storage)
        │   ↓
        ├── movies.js (usa storage + auth)
        │   ↓
        ├── ui.js (renderiza)
        │   ↓
        └── main.js (usa todo)
            └─ Punto de entrada
```

**Flujo de importación:**
```html
<!-- En index.html -->
<script src="js/storage.js"></script>     <!-- Cargar primero -->
<script src="js/auth.js"></script>        <!-- Depende de storage -->
<script src="js/movies.js"></script>      <!-- Depende de storage + auth -->
<script src="js/ui.js"></script>          <!-- Depende de ui -->
<script src="js/main.js"></script>        <!-- Depende de todo - Último -->
```

---

## 💡 COMO LEER EL PROYECTO

### Para aprender arquitectura:
1. Lee `RESUMEN_EJECUTIVO.md` - Visión general
2. Lee `README.md` - Detalles técnicos
3. Estudia `index.html` - Estructura
4. Examina cada módulo `js/*.js`

### Para aprender código:
1. Lee `EXPLICACION_CODIGO.md` - Conceptos
2. Lee `storage.js` - Operaciones básicas
3. Lee `auth.js` - Lógica de autenticación
4. Lee `main.js` - Flujos principales

### Para aprender seguridad:
1. Lee `SEGURIDAD_ETICA.md` - Principios
2. Examina validaciones en cada módulo
3. Estudia control de acceso en `main.js`

### Para usar la app:
1. Lee `INICIO_RAPIDO.md` - Guía de usuario
2. Prueba cuentas demo
3. Explora todas las características

---

## 📋 CHECKLIST PARA DESARROLLADORES

Al trabajar con el proyecto:

- [ ] Leí `README.md` completamente
- [ ] Entiendo la arquitectura (3 capas)
- [ ] Revisé cada módulo `js/*.js`
- [ ] Probé cuentas demo
- [ ] Ejecuté casos de prueba
- [ ] Implementé una mejora pequeña
- [ ] Leí `EXPLICACION_CODIGO.md`
- [ ] Entiendo los algoritmos
- [ ] Revisé validaciones de seguridad
- [ ] Completé documentación personal

---

## 🎓 RESUMEN

CinemaHub es un proyecto **profesional y educativo** que incluye:

✅ **Código limpio:** Modular, documentado, mantenible
✅ **Documentación completa:** 6 archivos Markdown
✅ **Ejemplos reales:** 9 películas de demostración
✅ **Seguridad:** Validación exhaustiva y control de acceso
✅ **Accesibilidad:** Responsive design, ARIA labels

**Total:** ~4,450 líneas (código + documentación)

---

**Ahora entiedes la estructura completa. ¡A codificar! 🚀**
