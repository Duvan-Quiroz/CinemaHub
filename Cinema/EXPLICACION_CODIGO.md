# 📖 EXPLICACIÓN DE CÓDIGO - CinemaHub

**Documento de referencia rápida y educativa sobre la arquitectura y funcionamiento del código**

---

## 1️⃣ CAPAS DE LA APLICACIÓN

### Arquitectura de 3 Capas

```
PRESENTACIÓN (UI)
    ↓ (usa)
LÓGICA DE NEGOCIO (Managers)
    ↓ (usa)
PERSISTENCIA (Storage)
```

**¿Por qué?** Separar responsabilidades hace el código mantenible, testeable y escalable.

---

## 2️⃣ FLUJO DE DATOS

### Ejemplo: Usuario busca película

```
1. Usuario escribe en búsqueda
   └─→ handleSearch() [main.js]

2. Llamar al servicio de búsqueda
   └─→ MovieManager.searchMovies(query) [movies.js]

3. Procesar datos
   ├─ Búsqueda: O(n)
   ├─ Filtrado: O(n)
   └─ Ordenamiento: O(n log n)

4. Retornar resultados
   └─→ UIManager.renderMoviesGrid(results) [ui.js]

5. Actualizar DOM
   └─→ Mostrar películas al usuario
```

---

## 3️⃣ MÓDULOS EXPLICADOS

### 📦 storage.js - El Almacén

**¿Qué hace?** Guarda y recupera TODOS los datos de la app.

```javascript
// ✅ Estructura de Usuario
{
    id: 1,
    name: "Juan",
    email: "juan@email.com",
    password: <hash>,
    role: "user",
    createdAt: <timestamp>
}

// ✅ Estructura de Película
{
    id: 1,
    title: "Inception",
    category: "Ciencia Ficción",
    director: "Christopher Nolan",
    year: 2010,
    duration: 148,
    rating: 8.8,
    poster: <url>,
    description: <texto>,
    views: 1250,
    likes: 425
}
```

**Métodos clave:**
- `getData() / setData()` → Interface básica con localStorage
- `getUsers()` → Recupera todos los usuarios
- `getMovies()` → Recupera todas las películas
- `getFavorites(userId)` → Recupera favoritos del usuario

### 🔐 auth.js - La Seguridad

**¿Qué hace?** Maneja login, registro y permisos.

```javascript
// Flujo de login
1. Usuario introduce email + password
   ↓
2. AuthManager.login(email, password) valida:
   - ¿Existe el usuario?
   - ¿Contraseña correcta?
   - ¿Hasheo coincide?
   ↓
3. Si OK → StorageManager.setCurrentUser(user)
   Si NO → Retorna error
```

**Conceptos:**
- **Hash de contraseña**: btoa(password) - NO usar en producción (usar bcrypt)
- **Sesión persistente**: Usuario guardado en localStorage
- **Guards**: requireAuth() y requireAdmin() protegen rutas

### 🎬 movies.js - La Lógica

**¿Qué hace?** Búsqueda, filtrado y operaciones CRUD de películas.

```javascript
// Algoritmo de búsqueda pipeline
applyFilters(search, category, sort) {
    results = searchMovies(search)           // Buscar en todos los campos
             .filter(c => c.category === category) // Filtrar
             .sort(compareFn)                // Ordenar
    return results
}
```

**Operaciones:**
- `searchMovies(query)` → Búsqueda multincampo (O(n))
- `filterByCategory(movies, cat)` → Filtrado (O(n))
- `sortMovies(movies, by)` → Ordenamiento (O(n log n))
- `getTrendingMovies()` → Top movies por likes
- `createMovie()` → CRUD create (solo admin)
- `updateMovie()` → CRUD update (solo admin)
- `deleteMovie()` → CRUD delete (solo admin)

### 🎨 ui.js - La Presentación

**¿Qué hace?** Renderiza componentes e interfaz.

```javascript
// Componente: Tarjeta de película
createMovieCard(movie) {
    return `
        <div>
            <img src="${movie.poster}">
            <h3>${movie.title}</h3>
            <p>⭐ ${movie.rating}</p>
        </div>
    `
}

// Renderizar múltiples
renderMoviesGrid(movies) {
    container.innerHTML = movies
        .map(movie => this.createMovieCard(movie))
        .join('')
}
```

**Componentes:**
- `createMovieCard()` → Tarjeta individual de película
- `createCarouselItem()` → Item del carrusel
- `renderMoviesGrid()` → Grid de películas
- `renderCarousel()` → Carrusel horizontal
- `renderAdminTable()` → Tabla administrativo

### 🎯 main.js - El Director

**¿Qué hace?** Coordina todo. Maneja navegación y eventos.

```javascript
// Flujo principal
1. DOMContentLoaded
   └─→ initializeApp()

2. Usuario interactúa
   └─→ Event listeners en UI

3. Manejo de eventos
   ├─ handleSearch() → Buscar
   ├─ handleLogin() → Login
   ├─ openMovieModal() → Ver detalles
   └─ toggleFavorite() → Guardar favorito

4. Actualimiento de vistas
   └─→ navigateTo('page')
```

---

## 4️⃣ ALGORITMOS CLAVE

### Búsqueda Linear: O(n)

```javascript
searchMovies(query) {
    return movies.filter(movie => {
        return movie.title.includes(query) ||           // Título
               movie.director.includes(query) ||         // Director
               movie.description.includes(query) ||      // Descripción
               movie.category.includes(query)            // Categoría
    })
}
```

**Complejidad:** O(n) → revisa CADA película una sola vez

**Alternativa eficiente:** Para 10,000+ películas usar índices (Elasticsearch, etc)

### Ordenamiento: O(n log n)

```javascript
sortMovies(movies, sortBy) {
    const sorted = [...movies]  // Copiar (no mutar original)
    
    switch(sortBy) {
        case 'rating':
            sorted.sort((a, b) => b.rating - a.rating)  // Mayor primero
            break
        case 'name':
            sorted.sort((a, b) => a.title.localeCompare(b.title))  // A-Z
            break
    }
    
    return sorted
}
```

**Complejidad:** O(n log n) → JavaScript usa Timsort

**Ventaja:** Copia el array original (operación inmutable)

### Recomendaciones: O(n * m)

```javascript
getRecommendations(userId, limit = 4) {
    // 1. Obtener categorías favoritas del usuario
    const favorites = getUserFavorites(userId)              // [movie1, movie2, ...]
    const favCategories = favorites.map(m => m.category)   // ["Acción", "Drama"]
    
    // 2. Filtrar películas del mismo género
    const recommendations = allMovies.filter(movie =>
        favCategories.includes(movie.category) &&
        !favorites.some(fav => fav.id === movie.id)        // Excluir favoritos
    )
    
    // 3. Ordenar por rating y limitar
    return recommendations
        .sort((a, b) => b.rating - a.rating)
        .slice(0, limit)
}
```

**Lógica:** Si te gusta Acción, recomendamos más películas de Acción

**Complejidad:** O(n * m) donde m = películas favoritas

---

## 5️⃣ SEGURIDAD EXPLICADA

### 🔒 Validación de Entrada

```javascript
// ❌ MAL: Sin validación
function login(email, password) {
    const user = getUserByEmail(email)
    return user.password === password  // ¿Qué si email no existe?
}

// ✅ BIEN: Validación exhaustiva
function login(email, password) {
    if (!email || !password) {
        return { error: 'Campos requeridos' }
    }
    
    const user = getUserByEmail(email)
    if (!user) {
        return { error: 'Usuario no encontrado' }
    }
    
    if (!verifyPassword(password, user.password)) {
        return { error: 'Contraseña incorrecta' }
    }
    
    return { success: true, user }
}
```

### 🔑 Hasheo de Contraseña

```javascript
// ❌ MAL: Guardar contraseña en texto plano
user.password = "user123"  // NUNCA!

// ✅ BIEN: Hashear
user.password = btoa("user123")  // "dXNlcjEyMw=="

// En producción: usar bcrypt
const bcrypt = require('bcrypt')
const hash = await bcrypt.hash('user123', 10)
```

### 👤 Control de Acceso (RBAC)

```javascript
// Only admins can edit
function updateMovie(id, data) {
    if (!AuthManager.isAdmin()) {
        return { error: 'Acceso denegado' }  // Guard
    }
    
    // Proceder...
}
```

### 🔐 Protección de Datos Sensibles

```javascript
// ❌ MAL: Exponer contraseña
return {
    id: user.id,
    email: user.email,
    password: user.password  // NUNCA retornar!
}

// ✅ BIEN: Omitir datos sensibles
const safeUser = {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role
    // password: undefined
}
return safeUser
```

---

## 6️⃣ PATRONES DE DISEÑO USADOS

### 🏗️ Module Pattern

```javascript
// Encapsular lógica en módulos
const MovieManager = {
    // Private (en realidad no es realmente privado en JS)
    state: { ... },
    
    // Public methods
    searchMovies: function(query) { ... },
    getTrendingMovies: function() { ... }
}

// Uso
MovieManager.searchMovies("Inception")
```

**Ventaja:** Organizar código en namespaces

### 🎯 Manager Pattern

Cada manager controla un dominio:
- `StorageManager` → Datos
- `AuthManager` → Autenticación
- `MovieManager` → Películas
- `UIManager` → Interfaz

### 🚪 Guard Pattern

```javascript
function requireAuth() {
    if (!AuthManager.isAuthenticated()) {
        navigateTo('login')
        return false
    }
    return true
}

// Uso
function renderFavoritesPage() {
    if (!requireAuth()) return  // Guard
    
    // Solo usuarios autenticados pueden ver esto
}
```

### 🔄 Flujo Unidireccional

```
User Input → Event Handler → Manager → Storage → UI Update
```

Nunca retroceder en el flujo. Siempre frente.

---

## 7️⃣ OPTIMIZACIONES

### 💾 Evitar Re-renders Innecesarios

```javascript
// ❌ MAL: Renderizar cada vez
handleSearch() {
    const results = search()           // Búsqueda
    renderMoviesGrid(results)          // Render
    renderStats(results.length)        // Render extra
    updateSidebar(results)             // Render extra
}

// ✅ BIEN: Una actualización
handleSearch() {
    const results = search()
    updateUI(results)  // Una sola actualización
}
```

### 📊 Caché de Datos

```javascript
// Para futuro: cachear búsquedas frecuentes
const searchCache = {}

searchMovies(query) {
    if (searchCache[query]) {
        return searchCache[query]  // Retornar cache
    }
    
    const results = // ... búsqueda
    searchCache[query] = results
    return results
}
```

### ⏱️ Debounce en Búsqueda

```javascript
// Para futuro: evitar búsquedas en cada tecla
let searchTimeout

function handleSearch() {
    clearTimeout(searchTimeout)
    searchTimeout = setTimeout(() => {
        performSearch()
    }, 300ms)  // Esperar 300ms sin escribir
}
```

---

## 8️⃣ FLUJOS COMPLETOS

### Flujo: Usuario se registra

```javascript
1. Usuario hace click en "Registrarse"

2. Completa formulario:
   - Nombre: "Juan"
   - Email: "juan@email.com"
   - Password: "segura123"
   - Confirm: "segura123"

3. handleRegister() valida:
   ✅ Campos completos
   ✅ Passwords coinciden
   ✅ Password > 6 caracteres
   ✅ Email válido
   ✅ Email no existe

4. AuthManager.register() crea usuario:
   StorageManager.createUser(name, email, password)
   
   ID auto-generado: 3
   Password hasheada: dXNlcjEyMw==
   Rol: "user"

5. Auto-login:
   AuthManager.login(email, password)
   
   StorageManager.setCurrentUser(user)
   localStorage['cinema_current_user'] = {
       id: 3,
       name: "Juan",
       email: "juan@email.com",
       role: "user"
   }

6. UI se actualiza:
   UIManager.updateNavbar()
   - Ocultar "Ingresar"
   - Mostrar "Salir"
   - Mostrar "Juan"

7. Navegar a home:
   navigateTo('home')
   showToast('Bienvenido Juan')
```

### Flujo: Admin edita película

```javascript
1. Admin hace click en "Editar" en tabla

2. editMovie(movieId) abre formulario:
   - Cargar datos de película
   - Llenar inputs
   - Mostrar modal

3. Admin cambia "Rating" de 8.0 a 8.5

4. Hace click "Guardar"

5. handleSaveMovie() valida datos

6. MovieManager.updateMovie(id, data) ejecuta:
   - Encontrar película en array
   - Actualizar campos
   - Guardar en storage

7. localStorage actualizado:
   cinema_movies = [
       { id: 1, rating: 8.5, ... },  // ← Actualizado
       { id: 2, ... },
       ...
   ]

8. UI se actualiza:
   - Cerrar modal
   - Renderizar tabla nuevamente
   - showToast('Película actualizada')

9. Usuarios ven el nuevo rating al recargar
```

---

## 9️⃣ CASOS EDGE Y MANEJO

### ¿Qué pasa si...?

```javascript
// ... el usuario no existe?
const user = getUserByEmail(email)
if (!user) {
    return { error: 'Usuario no encontrado' }
}

// ... la contraseña es incorrecta?
if (!verifyPassword(password, user.password)) {
    return { error: 'Contraseña incorrecto' }
}

// ... no hay películas?
if (movies.length === 0) {
    showUI('noMoviesMessage')
}

// ... localStorage está lleno?
try {
    localStorage.setItem(key, value)
} catch (error) {
    if (error.name === 'QuotaExceededError') {
        console.warn('localStorage lleno')
    }
}

// ... usuario intenta editar película sin ser admin?
if (!requireAdmin()) return  // Guard previene
```

---

## 🔟 BUENAS PRÁCTICAS RESUMIDAS

| Práctica | Ejemplo |
|----------|---------|
| **Validación** | `if (!email) return { error: '...' }` |
| **Nombres claros** | `getTrendingMovies()` no `get()` |
| **Funciones pequeñas** | Máx 20-30 líneas |
| **Comentarios útiles** | Explicar el "por qué", no el "qué" |
| **Evitar duplicación** | Usar funciones reutilizables |
| **Inmutabilidad** | `const newArray = [...array]` |
| **Manejo errores** | Try-catch, validaciones |
| **Separación capas** | UI → Logic → Data |
| **Performance** | Evitar loops anidados |
| **Accesibilidad** | ARIA labels, navegación clara |

---

## 📚 RECURSOS PARA APRENDER MÁS

- **Algoritmos:** LeetCode, HackerRank
- **JavaScript:** MDN Web Docs
- **Patrones:** refactoring.guru
- **Seguridad:** OWASP Top 10
- **Performance:** web.dev

---

## 🎓 CONCLUSIÓN

CinemaHub demuestra:

✅ **Arquitectura limpia** → 3 capas bien separadas
✅ **Algoritmos eficientes** → O(n log n) máximo
✅ **Seguridad básica** → Validación y control de acceso
✅ **Código mantenible** → Modules y buenas prácticas
✅ **UX profesional** → Feedback, modales, notificaciones
✅ **Privacidad** → Datos sensibles protegidos

**Ahora es tu turno: lee el código, entiéndelo y ¡mejóralo! 🚀**

---

*Documento educativo - CinemaHub Senior Level Project*
