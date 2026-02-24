# 📚 REFERENCIA RÁPIDA - CinemaHub

**Cheat sheet y referencia rápida para desarrolladores**

---

## 🚀 INICIO RÁPIDO

### Abrir la app
```bash
# Abre index.html en navegador
# ¡Listo! No necesita servidor
```

### Credenciales demo
```
Usuario:  user@demo.com / user123
Admin:    admin@demo.com / admin123
```

### DevTools útiles
```javascript
F12                          // Abre DevTools
F12 → Console               // Ver errores
F12 → Application           // Ver localStorage
F12 → Network               // Ver requests
```

---

## 📂 ESTRUCTURA BÁSICA

```
index.html          → Todo la interfaz
js/storage.js       → Datos
js/auth.js          → Login/Roles
js/movies.js        → Búsqueda/CRUD
js/ui.js            → Componentes
js/main.js          → Lógica app
css/styles.css      → Estilos custom
```

---

## 🔨 COMANDOS ÚTILES EN CONSOLE

### Ver datos
```javascript
// Películas
StorageManager.getMovies()          // Array todas las películas
StorageManager.getMovieById(1)      // Película x ID
StorageManager.getMovies().length   // Cuántas películas hay

// Usuarios
StorageManager.getUsers()           // Array usuarios
AuthManager.getCurrentUser()        // Usuario logueado
AuthManager.isAdmin()               // ¿Es admin?

// Favoritos
StorageManager.getFavorites(1)      // Favoritos del usuario 1
MovieManager.getTrendingMovies()    // Top 6 por likes

// Categorías
StorageManager.getCategories()      // Array categorías
```

### Modificar datos
```javascript
// Crear película
StorageManager.createMovie({
    title: "Test",
    category: "Acción",
    director: "Test",
    year: 2024,
    duration: 120,
    rating: 8.0,
    poster: "url",
    description: "Test movie"
})

// Crear usuario
StorageManager.createUser("Test User", "test@email.com", "pass123")

// Agregar favorito
StorageManager.addFavorite(1, 5)  // Usuario 1, película 5
```

### Limpiar datos
```javascript
// Borrar TODO
localStorage.clear()

// Recargar valores por defecto
StorageManager.initialize()

// Logout
logout()
```

---

## 🔑 FUNCIONES PRINCIPALES

### AuthManager
```javascript
// Login
AuthManager.login(email, password)
// {success: true, user: {...}} o {success: false, error: "..."}

// Register
AuthManager.register(name, email, pass, passConfirm)
// {success: true, user: {...}} o {success: false, error: "..."}

// Logout
AuthManager.logout()

// Verificar estado
AuthManager.isAuthenticated()
AuthManager.isAdmin()
AuthManager.getCurrentUser()
```

### MovieManager
```javascript
// Búsqueda
MovieManager.searchMovies("Inception")
// Array películas encontradas

// Filtrado
MovieManager.filterByCategory(movies, "Acción")
// Array películas filtradas

// Ordenamiento
MovieManager.sortMovies(movies, "rating")
// Array ordenado

// Trending
MovieManager.getTrendingMovies(6)
// Array top 6 por likes

// CRUD (admin)
MovieManager.createMovie({...})
MovieManager.updateMovie(id, {...})
MovieManager.deleteMovie(id)

// Favoritos
MovieManager.addToFavorites(userId, movieId)
MovieManager.removeFromFavorites(userId, movieId)
MovieManager.isFavorite(userId, movieId)
```

### StorageManager
```javascript
// Utilidad general
StorageManager.getData(key)
StorageManager.setData(key, value)

// Usuarios
StorageManager.getUserByEmail(email)
StorageManager.getUserById(id)
StorageManager.createUser(name, email, password)

// Películas
StorageManager.getMovies()
StorageManager.getMovieById(id)
StorageManager.createMovie(data)
StorageManager.updateMovie(id, data)
StorageManager.deleteMovie(id)

// Favoritos
StorageManager.getFavorites(userId)
StorageManager.addFavorite(userId, movieId)
StorageManager.removeFavorite(userId, movieId)

// Categorías
StorageManager.getCategories()
```

### UIManager
```javascript
// Render
UIManager.renderMoviesGrid(movies)
UIManager.renderCarousel(movies)
UIManager.renderAdminTable(movies)

// Componentes
UIManager.createMovieCard(movie)
UIManager.createCarouselItem(movie)

// Actualizaciones
UIManager.updateNavbar()
UIManager.updateAdminStats()

// Utilidades
UIManager.showToast(message, type)
UIManager.showConfirm(message, fn)
```

---

## 📋 FLUJOS COMUNES

### Usuario se registra
```
1. navigateTo('register')
2. Usuario completa formulario
3. handleRegister() validا y crea usuario
4. AuthManager.register() guarda en storage
5. Auto-login y redirige a home
```

### Usuario agrega película a favoritos
```
1. openMovieModal(movieId)
2. Click "Agregar a Favoritos"
3. toggleFavorite() guarda en storage
4. showToast() notifica al usuario
5. UI se actualiza (corazón rojo)
```

### Admin crea película
```
1. navigateTo('admin')
2. Click "Añadir Película"
3. Completa formulario
4. handleSaveMovie() valida
5. MovieManager.createMovie() guarda
6. Aparece en tabla y para todos
```

### Búsqueda y filtrado
```
1. Usuario escribe en buscador
2. handleSearch() captura input
3. MovieManager.applyFilters() busca/filtra/ordena
4. UIManager.renderMoviesGrid() actualiza UI
5. Resultados aparecen en tiempo real
```

---

## ⚙️ CONFIGURACIÓN

### Cambiar credenciales demo
```javascript
// js/storage.js, función initialize()
const demoUsers = [
    {
        id: 1,
        name: 'Mi Usuario',
        email: 'mi@email.com',
        password: StorageManager.hashPassword('mipass'),
        role: 'user'
    }
];
```

### Agregar película por defecto
```javascript
// js/storage.js, función getDefaultMovies()
{
    id: 9,
    title: "Mi Película",
    category: "Acción",
    director: "Mi Director",
    year: 2024,
    duration: 120,
    rating: 8.5,
    poster: "url-valida",
    description: "Mi descripción"
}
```

### Cambiar colores
```html
<!-- index.html -->
bg-red-600      <!-- Cambiar a bg-blue-600 -->
text-red-500    <!-- Cambiar a text-blue-500 -->
hover:bg-red-700 <!-- Cambiar a hover:bg-blue-700 -->
```

---

## 🐛 DEBUGGING

### Verificar estado de la app
```javascript
// ¿Quién está logueado?
AuthManager.getCurrentUser()

// ¿Cuántas películas hay?
StorageManager.getMovies().length

// ¿Cuáles son mis favoritos?
StorageManager.getFavorites(AuthManager.getCurrentUserId())

// ¿Qué está en localStorage?
Object.keys(localStorage)
```

### Simular acciones
```javascript
// Simular login
AuthManager.login('user@demo.com', 'user123')

// Simular búsqueda
MovieManager.searchMovies('Inception')

// Simular agregar favorito
StorageManager.addFavorite(1, 5)

// Actualizar navbar (después de cambios)
UIManager.updateNavbar()
```

### Validar integridad
```javascript
// ¿Todos los usuarios tienen contraseña?
StorageManager.getUsers().every(u => u.password)

// ¿Todas las películas tienen poster?
StorageManager.getMovies().every(m => m.poster)

// ¿Hay IDs duplicados?
new Set(StorageManager.getMovies().map(m => m.id)).size === 
StorageManager.getMovies().length
```

---

## 📊 ESTRUCTURA DE DATOS

### Usuario
```javascript
{
    id: 1,
    name: "Juan",
    email: "juan@email.com",
    password: "dXNlcjEyMw==",  // Hash base64
    role: "user",              // o "admin"
    createdAt: "2024-01-15T..."
}
```

### Película
```javascript
{
    id: 1,
    title: "Inception",
    category: "Ciencia Ficción",
    director: "Christopher Nolan",
    year: 2010,
    duration: 148,
    rating: 8.8,
    poster: "https://...",
    description: "Un ladrón...",
    views: 1250,
    likes: 425
}
```

### Entrada de localStorage
```javascript
localStorage['cinema_users']           // Array usuarios
localStorage['cinema_movies']          // Array películas
localStorage['cinema_current_user']    // Usuario actual
localStorage['cinema_favorites_1']     // Favoritos usuario 1
localStorage['cinema_categories']      // Array categorías
```

---

## 🎨 CLASES TAILWIND ÚTILES

### Colores
```html
bg-gray-800     <!-- Fondo gris oscuro -->
text-white      <!-- Texto blanco -->
text-gray-400   <!-- Texto gris claro -->
bg-red-600      <!-- Fondo rojo -->
hover:bg-red-700<!-- Hover rojo más oscuro -->
```

### Layout
```html
flex            <!-- Display flex -->
grid            <!-- Display grid -->
gap-4           <!-- Espacio entre items -->
p-4             <!-- Padding 4 -->
rounded-lg      <!-- Esquinas redondeadas -->
w-full          <!-- Width 100% -->
max-w-7xl       <!-- Max width 1280px -->
```

### Responsive
```html
md:flex         <!-- Flex en pantalla grande -->
md:grid-cols-2  <!-- 2 columnas en pantalla grande -->
lg:grid-cols-4  <!-- 4 columnas en pantalla muy grande -->
```

### Estados
```html
hover:          <!-- On hover -->
focus:          <!-- On focus -->
disabled:       <!-- When disabled -->
```

---

## 🔒 SEGURIDAD QUICK CHECK

### Validación está implementada para:
```javascript
✅ Email format
✅ Contraseña mínimo 6 caracteres
✅ Verificación de permisos (admin)
✅ Trim de espacios
✅ Rating entre 0-10
✅ Prevención de inyección básica
```

### NO está implementado (agregar después):
```javascript
❌ HTTPS (usar en producción)
❌ CSRF tokens
❌ Rate limiting
❌ 2FA
❌ bcrypt (usar en producción)
```

---

## 📱 RESPONSIVE BREAKPOINTS

**Tailwind CSS breakpoints:**
```
sm   : 640px   (móviles grandes)
md   : 768px   (tablets)
lg   : 1024px  (laptops)
xl   : 1280px  (pantallas grandes)
```

**Ejemplo:**
```html
class="grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
<!-- 1 columna (móvil)
     2 columnas (tablet)
     4 columnas (laptop)
-->
```

---

## ⏱️ COMPLEJIDAD DE ALGORITMOS

```javascript
searchMovies()          // O(n)         - Búsqueda lineal
filterByCategory()      // O(n)         - Filtrado simple
sortMovies()            // O(n log n)   - Quicksort JS
applyFilters()          // O(n log n)   - Pipeline
getUserFavorites()      // O(n * m)     - Búsqueda múltiple
getRecommendations()    // O(n * m)     - Búsqueda múltiple
```

**Para optimizar:**
- Limitar búsqueda a primeros 50 resultados
- Implementar indexación
- Usar cache para búsquedas frecuentes

---

## 🎯 TAREAS COMUNES

### Agregar validación Email corporativo
```javascript
// auth.js
if (!email.endsWith('@miempresa.com')) {
    return { error: 'Solo emails corporativos' };
}
```

### Cambiar cantidad de películas en trending
```javascript
// main.js
MovieManager.getTrendingMovies(8)  // En lugar de 6
```

### Agregar nueva sección (ej: Clásicos)
```javascript
// Crear función
renderClassicsPage() {
    const classicMovies = StorageManager.getMovies()
        .filter(m => m.year < 1990);
    UIManager.renderMoviesGrid(classicMovies);
}

// Agregar botón en navbar
<button onclick="navigateTo('classics')">Clásicos</button>

// Agregar sección en HTML
<section id="classicsSection" class="hidden">
    <div id="classicsGrid" class="grid...">
```

---

## 📞 RECURSOS

| Recurso | URL |
|---------|-----|
| **Tailwind Docs** | tailwindcss.com |
| **FontAwesome Icons** | fontawesome.com/icons |
| **MDN JavaScript** | developer.mozilla.org |
| **Unsplash Images** | unsplash.com |
| **OWASP** | owasp.org |

---

## ✅ PRE-LAUNCH CHECKLIST

Antes de publicar:

- [ ] Todas las películas tienen poster válido
- [ ] Sin errores en console (F12)
- [ ] Responsive en móvil (F12 → Device toolbar)
- [ ] Login/logout funciona
- [ ] CRUD admin funciona
- [ ] Búsqueda funciona
- [ ] Favoritos guardan
- [ ] localStorage no está corrompido
- [ ] Documentación actualizada
- [ ] README tiene instrucciones claras

---

## 🚀 DEPLOYMENT A PRODUCCIÓN

### Local
```bash
python -m http.server 8000
# Abre http://localhost:8000
```

### GitHub Pages
```bash
# Subir a rama gh-pages
git push origin main:gh-pages
# Tu app está en: username.github.io/Cinema
```

### Netlify
```bash
# Drag & drop carpeta al sitio de Netlify
# Automáticamente deployed
```

### Vercel
```bash
vercel --prod
# Desplegado en vercel.com
```

---

## 💾 BACKUP DE DATOS

```javascript
// Exportar datos a JSON
const backup = JSON.stringify({
    users: StorageManager.getUsers(),
    movies: StorageManager.getMovies(),
    categories: StorageManager.getCategories()
});
console.log(backup);  // Copiar y guardar

// Importar desde backup
const restored = JSON.parse(backupJSON);
StorageManager.saveUsers(restored.users);
StorageManager.saveMovies(restored.movies);
StorageManager.saveCategories(restored.categories);
```

---

**¡Ahora tienes toda la referencia que necesitas! 🚀**

Guarda esto como favorito para acceso rápido.
