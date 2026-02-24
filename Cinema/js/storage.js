/**
 * STORAGE MODULE
 * Gestiona toda la persistencia de datos en localStorage
 * Incluye validaciones de privacidad y seguridad básica
 */

const StorageManager = {
    // Keys para localStorage
    USERS_KEY: 'cinema_users',
    MOVIES_KEY: 'cinema_movies',
    CURRENT_USER_KEY: 'cinema_current_user',
    FAVORITES_KEY: 'cinema_favorites_',
    CATEGORIES_KEY: 'cinema_categories',
    
    /**
     * Inicializa los datos base del aplicativo
     * Se ejecuta una sola vez al cargar la app
     */
    initialize: function() {
        if (!this.getUsers().length) {
            // Crear usuarios de demo
            const demoUsers = [
                {
                    id: 1,
                    name: 'Usuario Demo',
                    email: 'user@demo.com',
                    password: this.hashPassword('user123'),
                    role: 'user',
                    createdAt: new Date().toISOString()
                },
                {
                    id: 2,
                    name: 'Admin Demo',
                    email: 'admin@demo.com',
                    password: this.hashPassword('admin123'),
                    role: 'admin',
                    createdAt: new Date().toISOString()
                }
            ];
            this.saveUsers(demoUsers);
        }

        if (!this.getCategories().length) {
            const categories = [
                'Acción', 'Comedia', 'Drama', 'Terror', 'Ciencia Ficción',
                'Aventura', 'Romántica', 'Thriller', 'Animada', 'Documental'
            ];
            this.saveCategories(categories);
        }

        if (!this.getMovies().length) {
            this.saveMovies(this.getDefaultMovies());
        }
    },

    /**
     * Obtiene datos de localStorage con manejo de errores
     * @param {string} key - Clave de almacenamiento
     * @returns {Array|Object} Datos recuperados o valores por defecto
     */
    getData: function(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error(`Error al recuperar datos de ${key}:`, error);
            return null;
        }
    },

    /**
     * Guarda datos en localStorage con validación
     * @param {string} key - Clave de almacenamiento
     * @param {*} value - Valor a guardar
     * @returns {boolean} Éxito de la operación
     */
    setData: function(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error(`Error al guardar datos en ${key}:`, error);
            if (error.name === 'QuotaExceededError') {
                console.warn('localStorage está lleno');
            }
            return false;
        }
    },

    // ==================== USUARIOS ====================
    
    /**
     * Hash simple de contraseña (en producción usar bcrypt)
     * Por seguridad, nunca almacenar contraseña en texto plano
     */
    hashPassword: function(password) {
        // Implementación básica - en producción usar librería segura
        return btoa(password); // Base64 encoding simple
    },

    /**
     * Verifica contraseña
     */
    verifyPassword: function(password, hash) {
        return this.hashPassword(password) === hash;
    },

    /**
     * Obtiene todos los usuarios
     */
    getUsers: function() {
        return this.getData(this.USERS_KEY) || [];
    },

    /**
     * Guarda usuarios
     */
    saveUsers: function(users) {
        return this.setData(this.USERS_KEY, users);
    },

    /**
     * Obtiene usuario por email (privacidad: búsqueda segura)
     */
    getUserByEmail: function(email) {
        if (!email || typeof email !== 'string') return null;
        const users = this.getUsers();
        return users.find(u => u.email.toLowerCase() === email.toLowerCase());
    },

    /**
     * Obtiene usuario por ID
     */
    getUserById: function(id) {
        if (!id) return null;
        const users = this.getUsers();
        return users.find(u => u.id === parseInt(id));
    },

    /**
     * Crea nuevo usuario con validación
     */
    createUser: function(name, email, password, role = 'user') {
        // Validaciones
        if (!name || !email || !password) return null;
        if (this.getUserByEmail(email)) {
            return { error: 'El email ya está registrado' };
        }
        if (password.length < 6) {
            return { error: 'La contraseña debe tener al menos 6 caracteres' };
        }

        const users = this.getUsers();
        const newUser = {
            id: Math.max(...users.map(u => u.id), 0) + 1,
            name: name.trim(),
            email: email.toLowerCase().trim(),
            password: this.hashPassword(password),
            role: role,
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        this.saveUsers(users);
        return { success: true, user: { ...newUser, password: undefined } };
    },

    /**
     * Usuario actual activo
     */
    getCurrentUser: function() {
        return this.getData(this.CURRENT_USER_KEY);
    },

    /**
     * Establece usuario actual (con privacidad)
     */
    setCurrentUser: function(user) {
        // No almacenar contraseña
        const safeUser = {
            ...user,
            password: undefined
        };
        return this.setData(this.CURRENT_USER_KEY, safeUser);
    },

    /**
     * Limpia usuario actual
     */
    clearCurrentUser: function() {
        localStorage.removeItem(this.CURRENT_USER_KEY);
    },

    // ==================== PELÍCULAS ====================

    /**
     * Obtiene todas las películas
     */
    getMovies: function() {
        return this.getData(this.MOVIES_KEY) || [];
    },

    /**
     * Guarda películas
     */
    saveMovies: function(movies) {
        return this.setData(this.MOVIES_KEY, movies);
    },

    /**
     * Obtiene película por ID
     */
    getMovieById: function(id) {
        if (!id) return null;
        const movies = this.getMovies();
        return movies.find(m => m.id === parseInt(id));
    },

    /**
     * Crea nueva película (solo admin)
     */
    createMovie: function(movieData) {
        if (!movieData.title || !movieData.category) return null;

        const movies = this.getMovies();
        const newMovie = {
            id: Math.max(...movies.map(m => m.id), 0) + 1,
            title: movieData.title.trim(),
            category: movieData.category,
            director: movieData.director?.trim(),
            year: parseInt(movieData.year),
            duration: parseInt(movieData.duration),
            rating: Math.min(Math.max(parseFloat(movieData.rating) || 0, 0), 10),
            poster: movieData.poster?.trim(),
            description: movieData.description?.trim(),
            createdAt: new Date().toISOString(),
            views: 0,
            likes: 0
        };

        movies.push(newMovie);
        this.saveMovies(movies);
        return newMovie;
    },

    /**
     * Actualiza película
     */
    updateMovie: function(id, movieData) {
        const movies = this.getMovies();
        const index = movies.findIndex(m => m.id === parseInt(id));
        
        if (index === -1) return null;

        movies[index] = {
            ...movies[index],
            title: movieData.title?.trim(),
            category: movieData.category,
            director: movieData.director?.trim(),
            year: parseInt(movieData.year),
            duration: parseInt(movieData.duration),
            rating: Math.min(Math.max(parseFloat(movieData.rating) || 0, 0), 10),
            poster: movieData.poster?.trim(),
            description: movieData.description?.trim()
        };

        this.saveMovies(movies);
        return movies[index];
    },

    /**
     * Elimina película
     */
    deleteMovie: function(id) {
        const movies = this.getMovies().filter(m => m.id !== parseInt(id));
        return this.saveMovies(movies);
    },

    /**
     * Incrementa vistas de película
     */
    incrementMovieViews: function(id) {
        const movies = this.getMovies();
        const movie = movies.find(m => m.id === parseInt(id));
        if (movie) {
            movie.views = (movie.views || 0) + 1;
            this.saveMovies(movies);
        }
    },

    /**
     * Incrementa likes de película (para trending)
     */
    incrementMovieLikes: function(id) {
        const movies = this.getMovies();
        const movie = movies.find(m => m.id === parseInt(id));
        if (movie) {
            movie.likes = (movie.likes || 0) + 1;
            this.saveMovies(movies);
        }
    },

    // ==================== FAVORITOS ====================

    /**
     * Obtiene favoritos del usuario actual
     */
    getFavorites: function(userId) {
        if (!userId) return [];
        return this.getData(this.FAVORITES_KEY + userId) || [];
    },

    /**
     * Agrega película a favoritos
     */
    addFavorite: function(userId, movieId) {
        if (!userId || !movieId) return false;
        const favorites = this.getFavorites(userId);
        if (!favorites.includes(movieId)) {
            favorites.push(movieId);
            this.incrementMovieLikes(movieId);
            return this.setData(this.FAVORITES_KEY + userId, favorites);
        }
        return true;
    },

    /**
     * Elimina película de favoritos
     */
    removeFavorite: function(userId, movieId) {
        if (!userId || !movieId) return false;
        const favorites = this.getFavorites(userId);
        const index = favorites.indexOf(movieId);
        if (index > -1) {
            favorites.splice(index, 1);
            return this.setData(this.FAVORITES_KEY + userId, favorites);
        }
        return true;
    },

    /**
     * Verifica si una película es favorita
     */
    isFavorite: function(userId, movieId) {
        return this.getFavorites(userId).includes(movieId);
    },

    // ==================== CATEGORÍAS ====================

    /**
     * Obtiene todas las categorías
     */
    getCategories: function() {
        return this.getData(this.CATEGORIES_KEY) || [];
    },

    /**
     * Guarda categorías
     */
    saveCategories: function(categories) {
        return this.setData(this.CATEGORIES_KEY, categories);
    },

    // ==================== DATOS POR DEFECTO ====================

    /**
     * Películas por defecto para demostración
     */
    getDefaultMovies: function() {
        return [
            {
                id: 1,
                title: 'Inception',
                category: 'Ciencia Ficción',
                director: 'Christopher Nolan',
                year: 2010,
                duration: 148,
                rating: 8.8,
                poster: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop',
                description: 'Un ladrón que roba secretos corporativos a través del uso de tecnología de ahorro de sueños.',
                views: 1250,
                likes: 425
            },
            {
                id: 2,
                title: 'The Dark Knight',
                category: 'Acción',
                director: 'Christopher Nolan',
                year: 2008,
                duration: 152,
                rating: 9.0,
                poster: 'https://images.unsplash.com/photo-1489599849228-ed4dc6900f69?w=400&h=600&fit=crop',
                description: 'Cuando la amenaza conocida como el Guasón causa estragos en Gotham.',
                views: 1500,
                likes: 520
            },
            {
                id: 3,
                title: 'Parasite',
                category: 'Drama',
                director: 'Bong Joon Ho',
                year: 2019,
                duration: 132,
                rating: 8.6,
                poster: 'https://images.unsplash.com/photo-1595225476933-0efcd312a0c1?w=400&h=600&fit=crop',
                description: 'Una familia pobre se infiltra en la casa de una familia rica.',
                views: 980,
                likes: 380
            },
            {
                id: 4,
                title: 'Dune',
                category: 'Ciencia Ficción',
                director: 'Denis Villeneuve',
                year: 2021,
                duration: 155,
                rating: 8.0,
                poster: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=400&h=600&fit=crop',
                description: 'Paul Atreides viaja a Arrakis, el planeta más peligroso del universo.',
                views: 1100,
                likes: 410
            },
            {
                id: 5,
                title: 'The Shawshank Redemption',
                category: 'Drama',
                director: 'Frank Darabont',
                year: 1994,
                duration: 142,
                rating: 9.3,
                poster: 'https://images.unsplash.com/photo-1575505586569-646b2ca898fc?w=400&h=600&fit=crop',
                description: 'Un banquero encarcelado injustamente forma una amistad con un compañero de celda.',
                views: 1800,
                likes: 650
            },
            {
                id: 6,
                title: 'Interstellar',
                category: 'Ciencia Ficción',
                director: 'Christopher Nolan',
                year: 2014,
                duration: 169,
                rating: 8.6,
                poster: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=600&fit=crop',
                description: 'Los pilotos deben viajar a través de un agujero de gusano para encontrar un nuevo hogar.',
                views: 1600,
                likes: 540
            },
            {
                id: 7,
                title: 'Knives Out',
                category: 'Thriller',
                director: 'Rian Johnson',
                year: 2019,
                duration: 130,
                rating: 8.1,
                poster: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=600&fit=crop',
                description: 'Un detective privado investiga la muerte de un famoso autor de misterio.',
                views: 850,
                likes: 320
            },
            {
                id: 8,
                title: 'Coco',
                category: 'Animada',
                director: 'Lee Unkrich',
                year: 2017,
                duration: 105,
                rating: 8.4,
                poster: 'https://images.unsplash.com/photo-1578874691223-64558c6fb7b3?w=400&h=600&fit=crop',
                description: 'Un músico entra en el Mundo de los Muertos para encontrar a su bisabuelo.',
                views: 920,
                likes: 380
            }
        ];
    }
};

// Inicializar al cargar
document.addEventListener('DOMContentLoaded', () => {
    StorageManager.initialize();
});
