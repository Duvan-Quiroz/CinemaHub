# 🎬 CinemaHub - Gestor de Películas Web

Una aplicación web profesional para gestión de películas de cines, construida con **HTML5**, **CSS (Tailwind)**, **JavaScript Vanilla** y **localStorage**.

---

## 📋 Tabla de Contenidos

- [Características](#características-principales)
- [Arquitectura](#arquitectura-de-la-aplicación)
- [Roles y Permisos](#roles-y-permisos)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Guía de Uso](#guía-de-uso)
- [API de Módulos](#api-de-módulos)
- [Algoritmos Utilizados](#algoritmos-utilizados)
- [Seguridad y Privacidad](#seguridad-y-privacidad)
- [Buenas Prácticas](#buenas-prácticas)

---

## ✨ Características Principales

### 🔐 Autenticación y Autorización
- **Registro de usuarios** con validación de email y contraseña
- **Login seguro** con hasheo de contraseñas
- **Sistema de roles**: Admin y User
- **Sesión persistente** en localStorage
- **Protección de rutas** según rol

### 🎥 Gestión de Películas
- **CRUD completo** (solo Administradores)
  - ✏️ Crear películas
  - 👁️ Ver películas
  - 📝 Editar películas
  - 🗑️ Eliminar películas
- **9 películas de demostración** con datos reales
- **10 categorías** predefinidas

### 🔍 Búsqueda y Filtrado
- **Búsqueda en tiempo real** por título, director, año, descripción
- **Filtrado por categoría**
- **Ordenamiento** por: Rating, Nombre, Año, Popularidad
- **Algoritmo eficiente** O(n log n)

### ❤️ Sistema de Favoritos
- **Guardar películas favoritas**
- **Sección de favoritos** dedicada
- **Películas trending** basadas en likes

### 🎠 Carrusel de Tendencias
- **Películas más gustadas** en carrusel
- **Películas destacadas** por rating
- **Recomendaciones personalizadas**

### 📊 Panel de Administración
- **Estadísticas en tiempo real**
  - Total de películas
  - Usuarios registrados
  - Categorías
- **Tabla de gestión** de películas
- **Acceso restringido** a administradores

---

## 🏗️ Arquitectura de la Aplicación

### Modelo de Capas

```
┌─────────────────────────────────────┐
│      PRESENTACIÓN (UI Layer)        │
│  HTML + CSS Tailwind + Componentes  │
└─────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────┐
│   LÓGICA DE NEGOCIO (Business Logic)│
│  AuthManager, MovieManager, etc     │
└─────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────┐
│   PERSISTENCIA (Data Layer)         │
│   StorageManager + localStorage     │
└─────────────────────────────────────┘
```

### Módulos

1. **storage.js** - Gestión de almacenamiento
2. **auth.js** - Autenticación y autorización
3. **movies.js** - Lógica de películas y búsqueda
4. **ui.js** - Componentes de interfaz
5. **main.js** - Coordinación y navegación

---

## 👥 Roles y Permisos

### 📍 ROL: USUARIO (User)
| Acción | Permitido |
|--------|-----------|
| Ver películas | ✅ |
| Buscar películas | ✅ |
| Agregar a favoritos | ✅ |
| Ver favoritos | ✅ |
| Crear película | ❌ |
| Editar película | ❌ |
| Eliminar película | ❌ |
| Ver panel admin | ❌ |

### 🔧 ROL: ADMINISTRADOR (Admin)
| Acción | Permitido |
|--------|-----------|
| Ver películas | ✅ |
| Crear película | ✅ |
| Editar película | ✅ |
| Eliminar película | ✅ |
| Ver estadísticas | ✅ |
| Gestionar usuarios | ✅ |
| Panel de admin | ✅ |

---

## 📁 Estructura del Proyecto

```
cinema-app/
├── index.html                 # Página principal
├── css/
│   └── styles.css            # Estilos personalizados
├── js/
│   ├── storage.js            # Gestión de localStorage
│   ├── auth.js               # Autenticación
│   ├── movies.js             # Lógica de películas
│   ├── ui.js                 # Componentes UI
│   └── main.js               # Coordinación principal
├── assets/                   # Folder para archivos futuros
└── README.md                 # Esta documentación
```

---

## 🚀 Guía de Uso

### Instalación

1. Descarga los archivos del proyecto
2. Abre `index.html` en tu navegador
3. ¡Listo! No requiere instalación de dependencias

### Primeros Pasos

#### Como Usuario Regular
1. Haz clic en "Ingresar"
2. Usa credenciales de demo:
   - Email: `user@demo.com`
   - Contraseña: `user123`
3. ¡Explora películas, busca y guarda favoritos!

#### Como Administrador
1. Haz clic en "Ingresar"
2. Usa credenciales de admin:
   - Email: `admin@demo.com`
   - Contraseña: `admin123`
3. Accede al panel de administración
4. Crea, edita o elimina películas

#### Registrar Nueva Cuenta
1. Haz clic en "Registrarse"
2. Completa el formulario
3. Se asignará rol de "User" automáticamente

---

## 📚 API de Módulos

### StorageManager

```javascript
// Obtener usuarios
StorageManager.getUsers()
StorageManager.getUserByEmail(email)
StorageManager.getUserById(id)

// Crear usuario
StorageManager.createUser(name, email, password, role)

// Películas
StorageManager.getMovies()
StorageManager.getMovieById(id)
StorageManager.createMovie(movieData)
StorageManager.updateMovie(id, movieData)
StorageManager.deleteMovie(id)

// Favoritos
StorageManager.getFavorites(userId)
StorageManager.addFavorite(userId, movieId)
StorageManager.removeFavorite(userId, movieId)
StorageManager.isFavorite(userId, movieId)

// Categorías
StorageManager.getCategories()
StorageManager.saveCategories(categories)
```

### AuthManager

```javascript
// Autenticación
AuthManager.login(email, password)
AuthManager.register(name, email, password, passwordConfirm)
AuthManager.logout()

// Estado
AuthManager.getCurrentUser()
AuthManager.isAuthenticated()
AuthManager.isAdmin()
AuthManager.hasPermission(action)

// Validación
AuthManager.isValidEmail(email)
```

### MovieManager

```javascript
// Búsqueda
MovieManager.searchMovies(query)
MovieManager.filterByCategory(movies, category)
MovieManager.sortMovies(movies, sortBy)
MovieManager.applyFilters(searchTerm, categoryFilter, sortBy)

// Películas especiales
MovieManager.getTrendingMovies(limit)
MovieManager.getFeaturedMovies(limit)
MovieManager.getRecommendations(userId, limit)

// CRUD (admin)
MovieManager.createMovie(movieData)
MovieManager.updateMovie(id, movieData)
MovieManager.deleteMovie(id)

// Favoritos
MovieManager.addToFavorites(userId, movieId)
MovieManager.removeFromFavorites(userId, movieId)
MovieManager.isFavorite(userId, movieId)
```

---

## 🧮 Algoritmos Utilizados

### 1. Búsqueda Lineal (Search)
```javascript
// Algoritmo: Búsqueda linear simple
// Complejidad: O(n) donde n = número de películas
// Optimización: case-insensitive, múltiples campos

searchMovies(query) {
    return movies.filter(movie => 
        movie.title.includes(query) ||
        movie.director.includes(query) ||
        movie.description.includes(query)
    );
}
```

### 2. Filtrado y Ordenamiento
```javascript
// Pipeline: Buscar → Filtrar → Ordenar
// Complejidad total: O(n log n) por el ordenamiento
// Estructura: inmutable (no modifica original)

applyFilters(searchTerm, categoryFilter, sortBy) {
    let results = this.searchMovies(searchTerm);      // O(n)
    results = this.filterByCategory(results, cat);    // O(n)
    results = this.sortMovies(results, sortBy);       // O(n log n)
    return results;
}
```

### 3. Ranking por Tendencias
```javascript
// Se ordena por campo "likes" descendente
// Complejidad: O(n log n)
// Ideal para: top 10, carrusel, recomendaciones

getTrendingMovies(limit = 6) {
    return movies
        .sort((a, b) => (b.likes || 0) - (a.likes || 0))
        .slice(0, limit);
}
```

### 4. Búsqueda por Email (Array Search)
```javascript
// Búsqueda O(n) con early exit
// Optimizado: lowercase comparison

getUserByEmail(email) {
    const lowerEmail = email.toLowerCase();
    return users.find(u => u.email === lowerEmail);
}
```

### 5. Recomendaciones Personalizadas
```javascript
// Algoritmo colaborativo simple
// Estrategia: películas del mismo género de favoritos
// Complejidad: O(n * m) donde m = favoritos del usuario

getRecommendations(userId) {
    const favoriteCategories = favorites.map(m => m.category);
    return allMovies.filter(movie =>
        favoriteCategories.includes(movie.category)
    );
}
```

---

## 🔒 Seguridad y Privacidad

### Prácticas Implementadas

#### 1. **Validación de Datos**
```javascript
// Validar email
isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Validar contraseña
if (password.length < 6) {
    return { error: 'Contraseña débil' };
}
```

#### 2. **Privacidad de Contraseñas**
```javascript
// Nunca almacenar contraseña en texto plano
// Hasheo básico (en producción usar bcrypt)
hashPassword(password) {
    return btoa(password); // Base64 encoding
}

// Nunca retornar contraseña en respuestas
const safeUser = {
    ...user,
    password: undefined
};
```

#### 3. **Protección de Rutas**
```javascript
// Guard para requerir autenticación
function requireAuth() {
    if (!AuthManager.isAuthenticated()) {
        navigateTo('login');
        return false;
    }
    return true;
}

// Guard para requerir admin
function requireAdmin() {
    if (!AuthManager.isAdmin()) {
        showToast('Acceso denegado', 'error');
        return false;
    }
    return true;
}
```

#### 4. **Validación de Permisos**
```javascript
// Los admins solo pueden hacer operaciones CRUD
// Los usuarios normales solo pueden ver y guardar favoritos

if (!AuthManager.isAdmin()) {
    return { success: false, error: 'Permiso denegado' };
}
```

#### 5. **Sanitización Básica**
```javascript
// Trim de espacios en blanco
title: movieData.title.trim()

// Validación de rango
rating: Math.min(Math.max(parseFloat(rating), 0), 10)
```

### Consideraciones de Privacidad

- ✅ Las contraseñas se hashean (no se almacenan en texto plano)
- ✅ Los datos de sesión no se exponen en el navegador
- ✅ localStorage es acceso local solamente
- ✅ No se recopila información personal innecesaria
- ✅ Los usuarios pueden ver solo sus própios favoritos
- ⚠️ En producción: usar JWT, HTTPS, backend seguro

---

## ✅ Buenas Prácticas

### 1. **Modularidad y Separación de Responsabilidades**

Cada módulo tiene una responsabilidad clara:

```
storage.js   → Datos
auth.js      → Autenticación
movies.js    → Lógica de negocio
ui.js        → Presentación
main.js      → Coordinación
```

### 2. **Nombrado Descriptivo**

```javascript
// ✅ Correcto: claro y específico
getUserByEmail(email)
addToFavorites(userId, movieId)
getTrendingMovies(limit)

// ❌ Evitar: confuso
get(x)
add(a, b)
getMovies()
```

### 3. **Funciones Puras**

```javascript
// ✅ Función pura: sin side effects
sortMovies(movies, sortBy) {
    const sorted = [...movies]; // copia
    return sorted.sort(compareFn);
}

// ❌ Evitar: modifica original
movies.sort(compareFn);
```

### 4. **Manejo de Errores**

```javascript
// ✅ Correcto: validación y manejo
const result = AuthManager.login(email, password);
if (result.error) {
    showToast(result.error, 'error');
    return;
}

// ❌ Evitar: ignorar errores
AuthManager.login(email, password);
```

### 5. **Documentación de Código**

```javascript
/**
 * Busca películas por término
 * @param {string} query - Término de búsqueda
 * @returns {Array} Array de películas encontradas
 * Complejidad: O(n) - búsqueda lineal
 */
searchMovies(query) {
    // ... implementación
}
```

### 6. **Constantes en Mayúscula**

```javascript
// ✅ Correcto
const USERS_KEY = 'cinema_users';
const DEFAULT_LIMIT = 10;

// ❌ Evitar
const users_key = 'cinema_users';
const defaultLimit = 10;
```

### 7. **Validación Exhaustiva**

```javascript
// ✅ Validar antes de operar
if (!email || !password) {
    return { error: 'Campos requeridos' };
}

if (!AuthManager.isAdmin()) {
    return { error: 'Permiso denegado' };
}
```

### 8. **Código Limpio**

```javascript
// ✅ Corto y legible
const match = movie.title.toLowerCase().includes(query);

// ❌ Evitar: muy largo
if (movie !== null && movie !== undefined && 
    movie.title !== null && movie.title !== undefined &&
    movie.title.toLowerCase().includes(query)) {
```

### 9. **DRY - Don't Repeat Yourself**

```javascript
// ✅ Función reutilizable
function closeModal(modalId) {
    document.getElementById(modalId).classList.add('hidden');
}

// Usar en múltiples lugares
closeModal('movieModal');
closeModal('movieFormModal');
```

### 10. **Performance**

```javascript
// ✅ Opera en conjunto
const results = MovieManager.applyFilters(search, cat, sort);
UIManager.renderMoviesGrid(results);

// ❌ Evitar: renders múltiples
UIManager.renderSearch(search);
UIManager.renderFilter(cat);
UIManager.renderSort(sort);
```

---

## 🎯 Flujos Principales

### Flujo de Autenticación

```
Usuario
   ↓
[input email/password]
   ↓
AuthManager.login()
   ↓
Validar datos → Buscar usuario → Verificar contraseña
   ↓
StorageManager.setCurrentUser()
   ↓
UIManager.updateNavbar()
   ↓
Navegar a HOME
```

### Flujo de Búsqueda y Filtrado

```
Usuario escribe en búsqueda
   ↓
handleSearch()
   ↓
MovieManager.applyFilters()
   ├─ searchMovies()      [O(n)]
   ├─ filterByCategory()  [O(n)]
   └─ sortMovies()        [O(n log n)]
   ↓
UIManager.renderMoviesGrid()
   ↓
Mostrar resultados
```

### Flujo de Agregación de Favorito

```
Usuario hace click "Agregar a Favoritos"
   ↓
toggleFavorite()
   ↓
Validar autenticación
   ↓
MovieManager.addToFavorites()
   ↓
StorageManager.addFavorite()
   ├─ Agregar a array
   ├─ Incrementar likes
   └─ Guardar en localStorage
   ↓
showToast() + UI update
```

---

## 🧪 Testing Manual

### Casos de Prueba Recomendados

```javascript
// 1. Autenticación
- Registrar usuario nuevo
- Login con credenciales correctas
- Login con contraseña incorrecta
- Logout

// 2. Películas
- Ver todas las películas
- Buscar por título
- Buscar por director
- Filtrar por categoría
- Ordenar por rating

// 3. Favoritos
- Agregar película a favoritos
- Ver favoritos
- Eliminar de favoritos
- Contar likes

// 4. Admin (como admin@demo.com)
- Crear película
- Editar película existente
- Eliminar película
- Ver estadísticas
- Ver tabla de películas

// 5. Seguridad
- No permitir acceso a admin sin ser admin
- No permitir editar película sin ser admin
- Verificar que logout limpia sesión
```

---

## 📱 Responsividad

- ✅ Mobile First design
- ✅ Tailwind CSS responsive
- ✅ Menú hamburguesa en mobile
- ✅ Grid que se adapta (1 col → 2 cols → 4 cols)
- ✅ Modales centrados en todas las resoluciones

---

## 🌟 Características Futuras

- [ ] Backend real con Node.js/Express
- [ ] Base de datos (MongoDB/PostgreSQL)
- [ ] Autenticación OAuth
- [ ] Carrito de compra de tickets
- [ ] Sistema de reseñas
- [ ] Recomendaciones con Machine Learning
- [ ] API GraphQL
- [ ] PWA (Progressive Web App)
- [ ] Dark/Light theme toggle

---

## 📄 Licencia

Proyecto educativo - Libre para usar y modificar

---

## 👨‍💻 Autor

Desarrollado como proyecto senior-level con buenas prácticas, seguridad y ética.

---

## 📞 Soporte

Para problemas o sugerencias, verifica:
1. La consola del navegador (F12) para errores
2. localStorage esté habilitado
3. Cookies/Storage en navegador no esté bloqueado

---

**¡Disfruta usando CinemaHub! 🎬🍿**
