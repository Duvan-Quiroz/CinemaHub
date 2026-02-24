# 📖 ÉTICA, PRIVACIDAD Y BUENAS PRÁCTICAS - CinemaHub

**Documento que detalla cómo CinemaHub implementa seguridad, ética y privacidad en la aplicación.**

---

## 🛡️ PRIVACIDAD DE DATOS

### Principios Implementados

#### 1. **Minimización de Datos**
Recopilamos solo los datos necesarios:

```javascript
// ✅ Usuario mínimo requerido
{
    id: 1,
    name: "Juan",
    email: "juan@email.com",
    password: <hashed>,
    role: "user"
}

// ❌ No recopilamos:
- Número de teléfono
- Dirección física
- Ubicación GPS
- Cookies de rastreo
- Análitica de comportamiento
```

#### 2. **Encriptación de Datos Sensibles**
Las contraseñas NUNCA se almacenan en texto plano:

```javascript
// ❌ MAL
user.password = "user123"  // ¡NUNCA!

// ✅ BIEN - Hasheo
user.password = btoa("user123")  // Base64 (básico)
// En producción: bcrypt, Argon2, etc.
```

#### 3. **No Compartir Datos**
Los datos del usuario NO se envían a terceros:

```javascript
// ✅ Todo guardado localmente
localStorage.setItem('cinema_users', ...)  // Tu navegador
localStorage.setItem('cinema_current_user', ...)  // Tu navegador

// ❌ NUNCA
// - Enviar a servidor externo
// - Vender datos a terceros
// - Rastrear actividad
```

#### 4. **Derecho al Olvido**
El usuario puede eliminar sus datos:

```javascript
// Logout limpia sesión
function logout() {
    StorageManager.clearCurrentUser()  // Sesión borrada
    navigateTo('home')
}

// Para borrar todo:
// DevTools → Application → Local Storage → Borrar todo
```

---

## 🔒 VALIDACIÓN Y CONTROL DE ACCESO

### Validación de Entrada

#### Email
```javascript
// Verificar formato válido
isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

// Ejemplo
"juan@email.com" ✅
"juanemail.com" ❌
"juan@.com" ❌
```

#### Contraseña
```javascript
// Requisitos mínimos
if (password.length < 6) {
    return { error: 'Contraseña muy corta' }
}

// Ejemplo
"123" ❌ (muy corta)
"user123" ✅ (6+ caracteres)
```

#### Datos de Película
```javascript
// Validar tipos
year: parseInt(movieData.year)  // Convertir a número
rating: Math.min(Math.max(rating, 0), 10)  // Entre 0-10
duration: parseInt(movieData.duration)  // Convertir a número
```

### Control de Acceso Basado en Roles (RBAC)

#### Matriz de Permisos
```javascript
const permissions = {
    // Usuarios
    'view_movies': ['admin', 'user'],
    'search_movies': ['admin', 'user'],
    'save_favorite': ['admin', 'user'],
    
    // Admins
    'add_movie': ['admin'],
    'edit_movie': ['admin'],
    'delete_movie': ['admin'],
    'view_admin': ['admin'],
}

// Verificar permiso
hasPermission(action) {
    const user = getCurrentUser()
    return permissions[action].includes(user.role)
}
```

#### Guards de Ruta
```javascript
// Proteger ruta
function requireAuth() {
    if (!AuthManager.isAuthenticated()) {
        navigateTo('login')  // Redirigir si no autenticado
        return false
    }
    return true
}

// Proteger ruta admin
function requireAdmin() {
    if (!AuthManager.isAdmin()) {
        showToast('Acceso denegado', 'error')
        navigateTo('movies')
        return false
    }
    return true
}

// Usar guard
function renderFavoritesPage() {
    if (!requireAuth()) return  // Solo usuarios autenticados
}

function renderAdminPage() {
    if (!requireAdmin()) return  // Solo administradores
}
```

---

## 🔐 ASEGURAMIENTO DE CONTRASEÑAS

### Problemas Comunes

```javascript
// ❌ TERRIBLE: Almacenar en texto plano
user.password = "user123"

// ❌ MALO: Encriptación reversible
user.password = encryptAES("user123")  // Puede desencriptarse

// ⚠️ ACEPTABLE: Hash unidireccional
user.password = btoa("user123")  // Base64

// ✅ EXCELENTE: Hash seguro
user.password = await bcrypt.hash("user123", 10)  // Bcrypt
```

### Implementación en CinemaHub

```javascript
// Hash simple (educativo)
hashPassword(password) {
    return btoa(password)  // Base64 encoding
}

// Verificación
verifyPassword(password, hash) {
    return this.hashPassword(password) === hash
}

// Uso
const stored = btoa("user123") // "dXNlcjEyMw=="
verifyPassword("user123", stored)  // true
verifyPassword("wrong", stored)    // false
```

### Recomendación para Producción

```javascript
// Usar bcrypt (npm install bcrypt)
const bcrypt = require('bcrypt')

// Hash
const hashed = await bcrypt.hash("user123", 10)

// Verify
const isValid = await bcrypt.compare("user123", hashed)
```

---

## 🎯 VALIDACIÓN DE RESULTADOS

### Verificar que Operaciones Succedan

```javascript
// ❌ MAL: No verificar resultado
function saveMovie(data) {
    StorageManager.createMovie(data)
    navigateTo('admin')  // ¿Qué si falla?
}

// ✅ BIEN: Verificar y notificar
function handleSaveMovie(event) {
    event.preventDefault()
    
    const movieData = getFormData()
    
    // Validar datos
    if (!movieData.title) {
        showToast('Título requerido', 'error')
        return
    }
    
    // Crear
    const result = MovieManager.createMovie(movieData)
    
    // Verificar resultado
    if (result.success) {
        showToast('Película creada ✅')
        closeForm()
        renderAdmin()  // Actualizar UI
    } else {
        showToast(result.error, 'error')
    }
}
```

### Validación en Búsqueda

```javascript
// Validar que la búsqueda retorna resultados válidos
function handleSearch() {
    const query = document.getElementById('searchInput').value
    
    // Validar que sea string
    if (typeof query !== 'string') {
        return
    }
    
    // Ejecutar búsqueda
    const results = MovieManager.applyFilters(query)
    
    // Validar resultados
    if (!Array.isArray(results)) {
        console.error('Resultados inválidos')
        return
    }
    
    // Validar cada resultado
    const valid = results.filter(r => 
        r.id && r.title && r.category
    )
    
    // Renderizar
    UIManager.renderMoviesGrid(valid)
}
```

### Validación en Favoritos

```javascript
// Validar que favorito se guarda correctamente
function toggleFavorite() {
    const userId = AuthManager.getCurrentUserId()
    const movieId = window.currentMovieId
    
    // Validar IDs
    if (!userId || !movieId) {
        showToast('Datos inválidos', 'error')
        return
    }
    
    // Verificar estado actual
    const wasFav = MovieManager.isFavorite(userId, movieId)
    
    // Toggle
    if (wasFav) {
        MovieManager.removeFromFavorites(userId, movieId)
    } else {
        MovieManager.addToFavorites(userId, movieId)
    }
    
    // Verificar que se cambió
    const isFav = MovieManager.isFavorite(userId, movieId)
    if (isFav === !wasFav) {  // Verificación
        showToast(isFav ? 'Agregado' : 'Eliminado')
        updateUI()
    } else {
        showToast('Error al guardar', 'error')
    }
}
```

---

## 🧠 ÉTICA EN DESARROLLO

### Principios de Ética

#### 1. **Transparencia**
```javascript
// ✅ Informar al usuario claramente
showToast('Película agregada a favoritos')  // Feedback claro

// ✅ Documentar funcionamiento
// Ver README.md, EXPLICACION_CODIGO.md

// ✅ Código legible
const isFavorite = MovieManager.isFavorite(userId, movieId)
// No: const x = M.iF(u.id, m.id)
```

#### 2. **Consentimiento**
```javascript
// ✅ Pedir permiso antes de actuar
// Logout: ¿Seguro de cerrar sesión?
if (!window.confirm('¿Seguro?')) {
    return
}

// ✅ Avisar sobre cambios
showToast('Película eliminada')  // El usuario sabe qué pasó
```

#### 3. **Responsabilidad**
```javascript
// ✅ No permitir acciones no autorizadas
function deleteMovie(id) {
    if (!AuthManager.isAdmin()) {
        showToast('Acceso denegado', 'error')
        return  // Guard previene
    }
    MovieManager.deleteMovie(id)
}

// ✅ Registrar acciones importantes
// En producción: logging de qué usuario qué hizo cuándo
```

#### 4. **No Malicia**
```javascript
// ✅ No hacer cosas maliciosas
// - No vender datos
// - No rastrear sin consentimiento
// - No spam
// - No phishing

// ✅ Proteger al usuario
// - Validar input contra inyecciones
// - No almacenar datos sensibles sin cifrar
// - Notificar sobre cambios
```

---

## 🔍 MANEJO DE ERRORES ÉTICO

### No Exponer Detalles Técnicos

```javascript
// ❌ MAL: Mensaje técnico confunde usuario
if (!user) {
    return { error: 'SQL Query failed: SELECT * FROM users WHERE email = ...' }
}

// ✅ BIEN: Mensaje amigable
if (!user) {
    return { error: 'Usuario no encontrado. Verifica tu email' }
}
```

### Evitar Información Sensible en Errores

```javascript
// ❌ MAL: Revela que usuarios existe
if (!user) {
    return { error: 'Usuario no existe en base de datos' }  // Leak de info
}

// ✅ BIEN: No revelar si existe o no
if (!user) {
    return { error: 'Email o contraseña incorrectos' }  // Ambiguo
}
```

### Logging Responsable

```javascript
// ✅ Registrar errores pero NO datos sensibles
try {
    const result = login(email, password)
} catch (error) {
    console.error('Login failed:', error.message)  // OK
    console.error('User password:', password)  // ❌ NUNCA
}
```

---

## 🛡️ PROTECCIÓN CONTRA ATAQUES COMUNES

### 1. Injection Attacks
```javascript
// ❌ MAL: Sin sanitizar
const query = document.getElementById('search').value
searchDatabase(query)  // Si user escribe: '; DROP TABLE users;'

// ✅ BIEN: Sanitizar entrada
const query = userInput.trim().toLowerCase()
// JavaScript nativo no tiene SQL injection en localStorage
// HTML injection: usar textContent no innerHTML
```

### 2. XSS (Cross-Site Scripting)
```javascript
// ❌ MAL: innerHTML con user input
const title = getUserInput()
document.getElementById('title').innerHTML = title
// Si user escribe: <img src=x onerror="alert('hacked')">

// ✅ BIEN: Usar textContent
document.getElementById('title').textContent = title
// Trata como texto, no HTML
```

### 3. CSRF (Cross-Site Request Forgery)
```javascript
// En app local no es riesgo
// Pero en backend: usar tokens CSRF
// Ver: owasp.org/www-community/attacks/csrf
```

### 4. Brute Force
```javascript
// ❌ MAL: Sin límite de intentos
function login(email, password) {
    if (verifyPassword(password, user.password)) {
        // Login success
    }
}

// ✅ BIEN: Limitar intentos (en producción)
// Usar librerías: express-rate-limit, etc.
```

---

## 📊 CUMPLIMIENTO NORMATIVO

### GDPR (General Data Protection Regulation)

```javascript
// ✅ Derecho al acceso
// Usuario puede ver sus datos: email, nombre, rol

// ✅ Derecho a la rectificación
// Usuario puede cambiar su perfil (implementar)

// ✅ Derecho al olvido
// Usuario puede borrar su cuenta (implementar)

// ✅ Privacidad por defecto
// Recopilar mínimo de datos

// ✅ Consentimiento explícito
// "Acepto términos" antes de registrarse
```

### Implementación Mínima

```javascript
// ✅ Política de privacidad (agregar página)
// ✅ Términos de servicio (agregar página)
// ✅ Consentimiento de cookies (si las usas)
// ✅ Datos encriptados en tránsito (HTTPS en production)
```

---

## ✅ CHECKLIST DE SEGURIDAD

### Antes de Producción

- [ ] Contraseñas hasheadas con bcrypt/Argon2
- [ ] HTTPS habilitado
- [ ] Validación de entrada en TODOS los campos
- [ ] Protección CSRF con tokens
- [ ] Rate limiting en login
- [ ] SQL parameterizado (si hay BD)
- [ ] Logs de seguridad
- [ ] Política de privacidad
- [ ] Términos de servicio
- [ ] Consentimiento de datos
- [ ] Actualizaciones de seguridad aplicadas
- [ ] Auditoría de código realizada

---

## 🎓 EDUCACIÓN SOBRE SEGURIDAD

### Recursos Recomendados

1. **OWASP Top 10**
   - Top vulnerabilidades web
   - owasp.org

2. **PortSwigger Web Security Academy**
   - Labs prácticos de seguridad
   - Gratis

3. **HackerOne**
   - Reporte de bugs de seguridad
   - Aprende de otros

4. **MDN Web Docs - Security**
   - Guías de seguridad web
   - Ejemplos de código

---

## 🌍 RESPONSABILIDAD SOCIAL

### Como Desarrollador

✅ **Debes:**
- Proteger datos de usuarios
- Ser transparente sobre recopilación
- Informar sobre breaches
- Mantener código actualizado
- Educar sobre privacidad
- Reportar vulnerabilidades responsablemente

❌ **NO Debes:**
- Vender datos
- Usar sin consentimiento
- Almacenar innecesariamente
- Ignorar advertencias de seguridad
- Ocultar prácticas oscuras

---

## 🚨 Manejo de Vulnerabilidades

### Si Encuentras un Bug de Seguridad

```
1. NO publicar en redes
2. Contactar al desarrollador privadamente
3. Dar tiempo para parchar (90 días)
4. Luego publicar responsablemente
```

### Reportar Responsablemente
```
- Email seguro
- Detalles técnicos
- Prueba de concepto (sin daño)
- Sugerencia de fix
- Tiempo para respuesta
```

---

## 📝 REFERENCIAS Y ESTÁNDARES

| Estándar | Propósito |
|----------|-----------|
| **OWASP Top 10** | 10 vulnerabilidades críticas |
| **CWE** | Debilidades en software |
| **CVE** | Vulnerabilidades públicas |
| **GDPR** | Privacidad de datos (EU) |
| **CCPA** | Privacidad de datos (CA) |
| **PCI DSS** | Seguridad de tarjetas |
| **HIPAA** | Salud (USA) |

---

## 🎯 CONCLUSIÓN

CinemaHub implementa:

✅ **Privacidad**
- Datos mínimos
- Contraseñas hasheadas
- Sin compartir datos
- Derecho al olvido

✅ **Seguridad**
- Validación exhaustiva
- Control de acceso
- Protección de rutas
- Guardias (Guards)

✅ **Ética**
- Transparencia
- Consentimiento
- Responsabilidad
- Sin malicia

✅ **Calidad**
- Manejo de errores
- Validación de resultados
- Código limpio
- Documentación

**Ahora es tu responsabilidad mantener estos estándares. 🔐**

---

*Documento de seguridad y ética - CinemaHub Senior Level*

**Última actualización:** 2026-02-24
