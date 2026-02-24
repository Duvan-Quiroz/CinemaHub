# 🚀 GUÍA DE INICIO RÁPIDO - CinemaHub

Bienvenido a **CinemaHub**. Aquí aprenderás a usar la aplicación en 5 minutos.

---

## ⚡ Inicio Rápido en 3 Pasos

### 1️⃣ Abre la aplicación
- Abre el archivo `index.html` en tu navegador
- ¡Verás la página de inicio!

### 2️⃣ Inicia sesión como Usuario
- Haz click en "Ingresar" → "Demo User"
- Email: `user@demo.com`
- Contraseña: `user123`

### 3️⃣ ¡Explora!
- Ve a "Películas" para ver el catálogo
- Busca tu película favorita
- Agrega a "Favoritos"

---

## 👥 Cuentas de Demostración

### Usuario Regular
```
Email: user@demo.com
Password: user123
Rol: user
```
**Puede:** Ver películas, buscar, agregar favoritos

### Administrador
```
Email: admin@demo.com
Password: admin123
Rol: admin
```
**Puede:** Crear, editar, eliminar películas + Panel de admin

### Crear Nueva Cuenta
1. Click en "Registrarse"
2. Completa el formulario
3. Automáticamente eres usuario regular

---

## 🎬 Características por Rol

### 👤 Si eres Usuario Regular

#### Ver Películas
1. Inicia sesión
2. Ve a "Películas"
3. Explora el catálogo completo

#### Buscar Películas
- Usa la barra de búsqueda
- Busca por: título, director, año, categoría
- Ejemplo: "Nolan", "Ciencia Ficción", "2019"

#### Filtrar y Ordenar
- **Categoría:** Selecciona tipo (Acción, Drama, etc)
- **Ordenar:** Por Rating, Nombre, Año, Popularidad
- **Limpiar:** Click en "Limpiar Filtros"

#### Agregar a Favoritos
1. Encuentra una película
2. Click en "Ver Detalles"
3. Click en "Agregar a Favoritos"
4. Verás ❤️ rojo

#### Ver Tus Favoritos
1. Ve a "Mis Favoritos" (en navbar)
2. Todas tus películas guardadas
3. Puedes eliminar haciendo click en ❤️

### 🔧 Si eres Administrador

#### Panel de Admin
1. Accede con: `admin@demo.com` / `admin123`
2. Click en "Admin" (navbar)
3. Verás:
   - Estadísticas (total películas, usuarios, categorías)
   - Tabla de todas las películas
   - Botones: Ver, Editar, Eliminar

#### Crear Película Nueva
1. Click en "Añadir Película"
2. Completa los campos:
   - **Título:** Nombre de la película
   - **Categoría:** Tipo (Acción, Drama, etc)
   - **Director:** Nombre del director
   - **Año:** 2024, etc
   - **Duración:** En minutos (ejemplo: 148)
   - **Rating:** Entre 1-10 (ejemplo: 8.5)
   - **Póster:** URL de imagen
   - **Descripción:** Sinopsis
3. Click en "Guardar Película"
4. ¡Agregada al catálogo!

#### Editar Película
1. En tabla de admin, click en "Editar"
2. Cambia los campos que quieras
3. Click en "Guardar Película"
4. ¡Actualizada!

#### Eliminar Película
1. En tabla de admin, click en "Eliminar"
2. Confirma eliminación
3. ¡Eliminada del catálogo!

---

## 🔍 Ejemplos de Búsqueda

| Busca | Encuentra |
|-------|-----------|
| "Inception" | Película exacta |
| "Nolan" | Películas de ese director |
| "2019" | Películas de ese año |
| "Ciencia" | Películas de Ciencia Ficción |
| "regreso" | Busca por descripción |

---

## 💾 Datos Guardados Automáticamente

Todo se guarda en tu navegador (localStorage):
- ✅ Tu sesión activa
- ✅ Tus películas favoritas
- ✅ Todas las películas
- ✅ Los usuarios registrados

**Importante:** Si limpias el cache del navegador, se pierden los datos.

---

## 🎯 Flujos Principales

### Flujo 1: Busca y Guarda Favorito
```
Inicia Sesión
    ↓
Ve a "Películas"
    ↓
Escribe en búsqueda "Drama"
    ↓
Selecciona categoría "Drama"
    ↓
Ordena por "Rating"
    ↓
Haz click en película
    ↓
Click en "Agregar a Favoritos"
    ↓
¡Guardado! Ver en "Mis Favoritos"
```

### Flujo 2: Admin Crea Película
```
Inicia sesión como admin
    ↓
Ve a "Admin"
    ↓
Click en "Añadir Película"
    ↓
Completa formulario
    ↓
Guarda
    ↓
Aparece en catálogo ¡Todos pueden verla!
```

---

## ⚙️ Configuración Técnica

### Requisitos
- ✅ Navegador moderno (Chrome, Firefox, Safari, Edge)
- ✅ JavaScript habilitado
- ✅ localStorage habilitado (sin bloqueo)

### Cómo verificar
1. Abre DevTools (F12)
2. Ve a "Application" → "Local Storage"
3. Deberías ver `cinema_users`, `cinema_movies`, etc

### Si algo no funciona
1. Abre DevTools (F12)
2. Ve a "Console"
3. ¿Ves errores rojos? Envía el mensaje al desarrollador
4. Prueba limpiar cache (Ctrl+Shift+Del)

---

## 🎮 Escenarios de Prueba

### Escenario 1: Nuevo Usuario
```
1. Click "Registrarse"
2. Nombre: Tu nombre
3. Email: tunombre@email.com
4. Password: segura123
5. Confirma: segura123
6. Click "Registrarse"
7. ¡Iniciaste sesión automáticamente!
```

### Escenario 2: Busca Película Específica
```
1. Inicia sesión
2. Ve a "Películas"
3. Escribe "Dark Knight"
4. Busca por categoría "Acción"
5. Ordena por "Puntuación"
6. ¡Ves el resultado!
```

### Escenario 3: Admin Edita Rating
```
1. Inicia como admin@demo.com
2. Ve a "Admin"
3. Busca "Inception" en tabla
4. Click "Editar"
5. Cambia Rating a 9.0
6. Guarda
7. Todos ven el nuevo rating
```

### Escenario 4: Gestiona Favoritos
```
1. Inicia como user@demo.com
2. Ve a "Películas"
3. Agrega 3 películas a favoritos ❤️
4. Ve a "Mis Favoritos"
5. Ves tus 3 películas
6. Click en ❤️ para eliminar
```

---

## ❓ Preguntas Frecuentes

### P: ¿Pierdo datos si cierro el navegador?
**R:** No. Los datos se guardan en localStorage. Se mantienen aunque cierres todo.

### P: ¿Puedo usar dos cuentas a la vez?
**R:** No. Solo una sesión activa. Logout de una para usar otra.

### P: ¿Dónde se guardan las películas?
**R:** En localStorage del navegador. No hay servidor (es local).

### P: ¿Cómo borro todo y empiezo de nuevo?
**R:** DevTools → Application → Local Storage → Borra all. Luego recarga.

### P: ¿Puedo agregar mis propias películas como usuario normal?
**R:** No. Solo administradores pueden crear películas.

### P: ¿El hashtag de contraseña es seguro?
**R:** Es básico (btoa). En producción usar bcrypt. Esto es demo educativo.

### P: ¿Qué pasa si olvido contraseña?
**R:** No hay recuperación (demo). En producción usar email reset.

---

## 🛠️ Troubleshooting

### Problema: No se ven películas
**Solución:**
1. Recarga la página (F5)
2. Abre DevTools (F12) → Console
3. Escribe: `StorageManager.getMovies().length`
4. Debe mostrar > 0

### Problema: No puedo crear película
**Solución:**
1. ¿Eres admin? (admin@demo.com)
2. ¿Hay roles habilitados? Ve a Admin panel
3. DevTools → Console → `AuthManager.getCurrentUser()`
4. Debe mostrar `role: "admin"`

### Problema: Favoritos no se guardan
**Solución:**
1. ¿Iniciaste sesión?
2. ¿localStorage habilitado? F12 → Application → Storage
3. Escribe en Console: `StorageManager.getFavorites(1)`
4. Debe mostrar array de IDs

### Problema: Perdí todas mis películas
**Solución:**
1. ¿Limpiaste el cache accidentalmente?
2. Recarga la aplicación
3. Ejecuta: `StorageManager.initialize()`
4. Se restauran películas por defecto

---

## 📖 Documentación Completa

Para más detalles técnicos, lee:
- `README.md` - Documentación completa
- `EXPLICACION_CODIGO.md` - Explicación de código
- Código fuente en folder `js/`

---

## 🌟 Consejos de Uso

### Para Usuarios
- 💡 Guarda tus películas favoritas
- 💡 Usa filtros para encontrar rápido
- 💡 Ordena por rating para encontrar mejores películas

### Para Administradores
- 💡 Crea películas con descripción detallada
- 💡 Usa URLs válidas para pósters
- 💡 Mantén ratings realistas (1-10)
- 💡 Verifica datos antes de guardar

---

## 🎓 Aprendizaje

### Estudia el código para aprender:
1. **Modularidad** - Cómo dividir código en módulos
2. **Algoritmos** - Búsqueda (O(n)), ordenamiento (O(n log n))
3. **Patrones** - Module pattern, Guard pattern
4. **Seguridad** - Validación, hasheo, control de acceso
5. **UX** - Notificaciones, modales, responsividad

### Ejercicios para practicar:
- [ ] Agregar nueva categoría
- [ ] Implementar búsqueda por año
- [ ] Crear reseñas de películas
- [ ] Agregar carrito de compra
- [ ] Sistema de rating de usuarios

---

## 🚀 Próximos Pasos

Después de dominar la app:
1. Lee el código completamente
2. Modifica estilos CSS
3. Agrega nuevas características
4. Usa backend real (Node.js, Express)
5. Agrega base de datos (MongoDB, PostgreSQL)

---

## 📞 Contacto / Soporte

Si encuentras bugs o tienes preguntas:
1. Revisa DevTools Console (F12)
2. Lee `README.md`
3. Revisa `EXPLICACION_CODIGO.md`

---

**¡Bienvenido a CinemaHub! Disfruta aprendiendo. 🎬🍿**

*Happy Coding!*
