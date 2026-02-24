# 🛠️ GUÍA DE CUSTOMIZACIÓN - CinemaHub

**Cómo modificar y personalizar CinemaHub según tus necesidades**

---

## 🎨 CAMBIOS DE INTERFAZ

### Cambiar colores principales

**Archivo:** `index.html` y `css/styles.css`

**Color actual:** Rojo (#ef4444)

**Para cambiar a azul:**

1. En `index.html`, reemplaza `bg-red-600` con `bg-blue-600`:
```html
<!-- Antes -->
<button class="bg-red-600 px-4 py-2 rounded">Ingresar</button>

<!-- Después -->
<button class="bg-blue-600 px-4 py-2 rounded">Ingresar</button>
```

2. En `css/styles.css`, reemplaza el color:
```css
/* Antes */
scrollbar-color: #ef4444 #111827;

/* Después */
scrollbar-color: #3b82f6 #111827;
```

**Colors Tailwind disponibles:**
- Red: `bg-red-600`
- Blue: `bg-blue-600`
- Green: `bg-green-600`
- Purple: `bg-purple-600`
- Pink: `bg-pink-600`

---

### Cambiar nombre de la aplicación

**Archivo:** `index.html`

```html
<!-- Línea 14: Cambiar título del navegador -->
<title>CinemaHub - Gestor de Películas</title>
<!-- A: -->
<title>Tu App - Gestor de Películas</title>

<!-- Línea 22: Cambiar título en navbar -->
<h1 class="text-2xl font-bold">CinemaHub</h1>
<!-- A: -->
<h1 class="text-2xl font-bold">Tu App</h1>
```

---

### Cambiar ícono de la aplicación

**Archivo:** `index.html`

```html
<!-- Línea 21: Cambiar ícono -->
<i class="fas fa-film text-red-500 text-2xl"></i>
<!-- Opciones: fa-clapperboard, fa-video, fa-tv, fa-popcorn -->
<i class="fas fa-clapperboard text-red-500 text-2xl"></i>
```

---

## 📊 DATOS Y PELÍCULAS

### Agregar película de demostración

**Archivo:** `js/storage.js`

En la función `getDefaultMovies()`, agrega un nuevo objeto:

```javascript
getDefaultMovies() {
    return [
        // ... películas existentes
        {
            id: 9,
            title: "Mi Película",
            category: "Acción",
            director: "Mi Nombre",
            year: 2024,
            duration: 120,
            rating: 8.5,
            poster: "https://link-a-imagen.com/poster.jpg",
            description: "Descripción de mi película",
            views: 0,
            likes: 0
        }
    ]
}
```

**Importante:**
- El `id` debe ser único
- La URL del póster debe ser válida
- Rating debe estar entre 0-10

### Agregar nueva categoría

**Archivo:** `js/storage.js`

En la función `initialize()`:

```javascript
if (!this.getCategories().length) {
    const categories = [
        'Acción', 'Comedia', 'Drama', 'Terror', 'Ciencia Ficción',
        'Aventura', 'Romántica', 'Thriller', 'Animada', 'Documental',
        'Mi Categoría'  // ← Agregar aquí
    ];
    this.saveCategories(categories);
}
```

### Cambiar credenciales demo

**Archivo:** `js/storage.js`

En la función `initialize()`:

```javascript
const demoUsers = [
    {
        id: 1,
        name: 'Mi Usuario',
        email: 'mi@email.com',
        password: StorageManager.hashPassword('mipassword123'),
        role: 'user',
        createdAt: new Date().toISOString()
    },
    // ...
];
```

---

## 🔐 CAMBIOS DE SEGURIDAD

### Cambiar requisitos de contraseña

**Archivo:** `js/auth.js`

```javascript
register(name, email, password, passwordConfirm) {
    // Antes
    if (password.length < 6) {
        return { error: 'La contraseña debe tener al menos 6 caracteres' };
    }
    
    // Después (mínimo 12 caracteres)
    if (password.length < 12) {
        return { error: 'La contraseña debe tener al menos 12 caracteres' };
    }
}
```

### Agregar validación de email corporativo

**Archivo:** `js/auth.js`

```javascript
register(name, email, password, passwordConfirm) {
    // Agregar validación de dominio
    if (!email.endsWith('@miempresa.com')) {
        return { error: 'Solo emails corporativos permitidos' };
    }
    // ... resto del código
}
```

---

## 🎬 FUNCIONALIDADES NUEVAS

### Agregar campo de imagen a usuario

**1. Modificar estructura de usuario:**

`js/storage.js`:
```javascript
const newUser = {
    id: // ...,
    name: // ...,
    email: // ...,
    password: // ...,
    role: // ...,
    avatar: '',  // ← Nuevo campo
    createdAt: // ...
};
```

**2. Agregar input en formulario de registro:**

`index.html`:
```html
<input type="text" id="registerAvatar" placeholder="URL del Avatar"
       class="w-full bg-gray-700 px-4 py-2 rounded text-white">
```

**3. Guardar en handleRegister():**

`js/main.js`:
```javascript
function handleRegister(event) {
    const avatar = document.getElementById('registerAvatar').value;
    // ... resto del código
}
```

### Agregar sistema de comentarios

**1. Estructura de comentario:**

```javascript
const comment = {
    id: 1,
    movieId: 5,
    userId: 2,
    text: "Película excelente",
    rating: 5,
    createdAt: new Date().toISOString()
};
```

**2. Agregar a storage:**

`js/storage.js`:
```javascript
const COMMENTS_KEY = 'cinema_comments';

getComments(movieId) {
    return this.getData(this.COMMENTS_KEY) || [];
}

addComment(comment) {
    const comments = this.getComments();
    comments.push(comment);
    this.setData(this.COMMENTS_KEY, comments);
}
```

**3. Mostrar en modal:**

`js/ui.js`:
```javascript
openMovieModal(movieId) {
    // ... código existente
    const comments = StorageManager.getComments(movieId);
    document.getElementById('commentsSection').innerHTML = 
        comments.map(c => `
            <div class="bg-gray-700 p-4 rounded">
                <p>${c.text}</p>
                <p class="text-sm text-gray-400">⭐ ${c.rating}</p>
            </div>
        `).join('');
}
```

### Agregar búsqueda por año

**Archivo:** `js/movies.js`

```javascript
// Agregar nueva función
filterByYear(movies, year) {
    if (!year) return movies;
    return movies.filter(m => m.year === parseInt(year));
}

// Actualizar applyFilters
applyFilters(searchTerm, categoryFilter, yearFilter, sortBy) {
    let results = this.searchMovies(searchTerm);
    results = this.filterByCategory(results, categoryFilter);
    results = this.filterByYear(results, yearFilter);  // ← Agregar
    results = this.sortMovies(results, sortBy);
    return results;
}
```

**Agregar input en HTML:**

`index.html`:
```html
<input type="number" id="yearFilter" placeholder="Año"
       class="bg-gray-700 px-4 py-2 rounded" onchange="handleFilter()">
```

---

## 📱 CAMBIOS RESPONSIVOS

### Cambiar breakpoints de Tailwind

**Archivo:** `css/styles.css`

```css
/* Agregar al inicio */
@layer theme {
    :root {
        /* Tailwind usa: sm=640px, md=768px, lg=1024px, xl=1280px */
        /* Los puedes usar en las clases directamente */
    }
}

/* O cambiar media queries */
@media (max-width: 500px) {
    /* Más restrictivo */
}
```

---

## 🌐 CAMBIOS GLOBALES

### Cambiar idioma a inglés

Reemplazar textos en todos lados:

**Archivos a cambiar:**
- `index.html` - Todos los textos de UI
- `js/storage.js` - Mensajes de error
- `js/auth.js` - Mensajes de error
- `js/main.js` - Textos de notificación

**Ejemplo:**
```javascript
// Antes
showToast('Usuario no encontrado');

// Después
showToast('User not found');
```

### Agregar soporte de múltiples idiomas

**Crear archivo:** `js/i18n.js`

```javascript
const translations = {
    es: {
        'user_not_found': 'Usuario no encontrado',
        'password_incorrect': 'Contraseña incorrecta',
        'movie_added': 'Película agregada'
    },
    en: {
        'user_not_found': 'User not found',
        'password_incorrect': 'Password incorrect',
        'movie_added': 'Movie added'
    }
};

const i18n = {
    currentLang: 'es',
    
    t(key) {
        return translations[this.currentLang][key] || key;
    },
    
    setLang(lang) {
        this.currentLang = lang;
        location.reload();
    }
};
```

**Usar en el código:**
```javascript
showToast(i18n.t('movie_added'));
```

---

## 🗄️ INTEGRACIÓN CON BACKEND

### Cambiar localStorage a API REST

**Paso 1: Crear API Backend (Node.js)**

```javascript
// server.js
const express = require('express');
const app = express();

app.post('/api/login', (req, res) => {
    // Validar credenciales
    // Retornar token JWT
    res.json({ token: 'jwt-token', user: {...} });
});

app.get('/api/movies', (req, res) => {
    // Retornar películas de BD
    res.json([...]);
});
```

**Paso 2: Modificar StorageManager**

```javascript
// js/storage.js
const API_URL = 'http://localhost:3000/api';

getMovies() {
    return fetch(`${API_URL}/movies`)
        .then(r => r.json())
        .catch(e => {
            console.error(e);
            return [];
        });
}

login(email, password) {
    return fetch(`${API_URL}/login`, {
        method: 'POST',
        body: JSON.stringify({email, password})
    })
    .then(r => r.json());
}
```

**Paso 3: Usar async/await**

```javascript
async function renderMoviesPage() {
    const movies = await MovieManager.getMovies();
    UIManager.renderMoviesGrid(movies);
}
```

---

## 🎯 CHECKLIST DE CUSTOMIZACIÓN

### Customización Rápida (15 min)
- [ ] Cambiar colores (rojo a otro)
- [ ] Cambiar nombre de app
- [ ] Cambiar credenciales demo
- [ ] Agregar película custom

### Customización Media (1 hora)
- [ ] Cambiar idioma completo
- [ ] Agregar nueva categoría
- [ ] Modificar validaciones
- [ ] Cambiar interfaz

### Customización Completa (1 día)
- [ ] Agregar comentarios
- [ ] Sistema de búsqueda avanzada
- [ ] Conexión a backend
- [ ] Base de datos

---

## 🚀 EJEMPLOS PRÁCTICOS

### Ejemplo 1: Tu negocio de cine local

```javascript
// Cambiar datos demo
getDefaultMovies() {
    return [
        {
            title: "Película Estreno Local",
            director: "Director Local",
            // ...
        }
    ]
}

// Agregar horarios (nueva funcionalidad)
const schedule = {
    movieId: 1,
    times: ['14:00', '17:00', '20:00'],
    seats: 120
};
```

### Ejemplo 2: Plataforma de educación

```javascript
// Cambiar "películas" por "cursos"
// Cambiar "categoría" por "área de estudio"
// Agregar "progreso" y "calificación"
// Agregar "estudiantes inscritos"
```

### Ejemplo 3: Galería de arte

```javascript
// Cambiar "películas" por "obras"
// Cambiar "director" por "artista"
// Agregar "precio" y "disponibilidad"
// Agregar "carrito de compra"
```

---

## 📚 RECURSOS PARA CUSTOMIZAR

1. **Tailwind CSS Colors**
   - tailwindcss.com/docs/customizing-colors
   - Todos los colores disponibles

2. **FontAwesome Icons**
   - fontawesome.com/icons
   - 6000+ iconos disponibles

3. **Unsplash Images**
   - unsplash.com
   - Imágenes libres para posters

4. **DiceBear Avatars**
   - dicebear.com
   - Avatares gratuitos para usuarios

---

## ⚠️ COSAS A EVITAR

```javascript
// ❌ NO modificar estructura de localStorage directamente
localStorage.setItem('cinema_movies', '...')

// ✅ SÍ usar StorageManager
StorageManager.saveMovies(movies)

// ❌ NO cambiar IDs de películas existentes
movies[0].id = 999  // Puede romper favoritos

// ✅ SÍ crear nuevas películas con IDs únicos
createMovie({ id: 100, ... })

// ❌ NO modificar JavaScript directamente en HTML
<script>StorageManager.getMovies()</script>

// ✅ SÍ usar event listeners
element.addEventListener('click', handleClick)
```

---

## 🧪 PRUEBAS DESPUÉS DE CUSTOMIZAR

**Checklist:**
- [ ] Todas las secciones cargan
- [ ] Login/register funcionan
- [ ] Películas se muestran
- [ ] Búsqueda funciona
- [ ] Filtros funcionan
- [ ] Favoritos guardan
- [ ] Admin CRUD funciona
- [ ] Sin errores en console
- [ ] Responsive en mobile

---

## 💡 TIPS DE DESARROLLO

1. **Abre DevTools**
   - F12 → Console para errores
   - Puedes escribir código directamente:
   ```javascript
   StorageManager.getMovies().length  // Ver cuántas películas hay
   AuthManager.getCurrentUser()       // Ver usuario actual
   ```

2. **Usa el Network tab**
   - Mira qué localStorage se actualiza
   - Depura el flujo de datos

3. **Guarda pequeñas versiones**
   - Crea backup antes de cambios grandes
   - `index.html.backup`

4. **Prueba cada cambio inmediatamente**
   - Recarga la página después de editar
   - Revisa console para errores

---

## 🆘 TROUBLESHOOTING DE CAMBIOS

### Problema: "Undefined is not a function"

**Solución:**
1. Verificar import de script (orden en index.html)
2. Verificar que el método existe
3. Revisar console para más detalles

### Problema: "Película no aparece"

**Solución:**
1. Verificar que el ID sea único
2. Verificar que la categoría exista
3. Limpiar localStorage (dev tools) y recargar

### Problema: "Estilos no se aplican"

**Solución:**
1. Verificar clase Tailwind está en index.html
2. Revisar que no hay conflicto de clases
3. Hard refresh (Ctrl+Shift+R)

---

**¡Ahora tienes todo para customizar CinemaHub! 🎨✨**

Recuerda: **Pequeños cambios probados, no todo de una.**
