/**
 * MOVIES MODULE
 * Gestiona operaciones de películas: search, filter, sort
 * Implementa algoritmos de búsqueda y filtrado eficientes
 */

const MovieManager = {
    // Estado de búsqueda y filtrado
    state: {
        searchTerm: '',
        categoryFilter: '',
        sortBy: '',
        filteredMovies: []
    },

    /**
     * Algoritmo de búsqueda: busca películas por múltiples campos
     * Soporta búsqueda parcial y case-insensitive
     * Complejidad: O(n) - búsqueda lineal
     */
    searchMovies: function(query) {
        if (!query || query.trim().length === 0) {
            return StorageManager.getMovies();
        }

        const lowerQuery = query.toLowerCase();
        const movies = StorageManager.getMovies();

        return movies.filter(movie => {
            // Buscar en múltiples campos
            const titleMatch = movie.title.toLowerCase().includes(lowerQuery);
            const directorMatch = movie.director?.toLowerCase().includes(lowerQuery);
            const descriptionMatch = movie.description?.toLowerCase().includes(lowerQuery);
            const categoryMatch = movie.category?.toLowerCase().includes(lowerQuery);

            return titleMatch || directorMatch || descriptionMatch || categoryMatch;
        });
    },

    /**
     * Filtra películas por categoría
     * Complejidad: O(n)
     */
    filterByCategory: function(movies, category) {
        if (!category || category.trim() === '') {
            return movies;
        }

        return movies.filter(movie => 
            movie.category?.toLowerCase() === category.toLowerCase()
        );
    },

    /**
     * Ordena películas según criterio especificado
     * Soporta: rating, name, year
     * Complejidad: O(n log n) - quickSort en JavaScript
     */
    sortMovies: function(movies, sortBy) {
        if (!sortBy) return movies;

        const sorted = [...movies]; // Crear copia para no mutar original

        switch(sortBy) {
            case 'rating':
                return sorted.sort((a, b) => b.rating - a.rating);
            
            case 'name':
                return sorted.sort((a, b) => 
                    a.title.localeCompare(b.title)
                );
            
            case 'year':
                return sorted.sort((a, b) => b.year - a.year);
            
            case 'popularity':
                return sorted.sort((a, b) => (b.likes || 0) - (a.likes || 0));
            
            default:
                return sorted;
        }
    },

    /**
     * Aplica todos los filtros y búsquedas
     * Algoritmo pipeline: buscar -> filtrar -> ordenar
     * Complejidad total: O(n log n)
     */
    applyFilters: function(searchTerm, categoryFilter, sortBy) {
        this.state.searchTerm = searchTerm;
        this.state.categoryFilter = categoryFilter;
        this.state.sortBy = sortBy;

        // Pipeline de operaciones
        let results = this.searchMovies(searchTerm);
        results = this.filterByCategory(results, categoryFilter);
        results = this.sortMovies(results, sortBy);

        this.state.filteredMovies = results;
        return results;
    },

    /**
     * Resetea todos los filtros
     */
    resetFilters: function() {
        this.state.searchTerm = '';
        this.state.categoryFilter = '';
        this.state.sortBy = '';
        this.state.filteredMovies = [];
    },

    /**
     * Obtiene películas trending basado en likes
     * Algoritmo: ordena por likes descendente y limita a N resultados
     * Complejidad: O(n log n)
     */
    getTrendingMovies: function(limit = 6) {
        const movies = StorageManager.getMovies();
        
        return movies
            .sort((a, b) => (b.likes || 0) - (a.likes || 0))
            .slice(0, limit);
    },

    /**
     * Obtiene películas destacadas (rating alto)
     * Complejidad: O(n log n)
     */
    getFeaturedMovies: function(limit = 8) {
        const movies = StorageManager.getMovies();

        return movies
            .sort((a, b) => b.rating - a.rating)
            .slice(0, limit);
    },

    /**
     * Obtiene películas favoritas del usuario actual
     * Complejidad: O(n * m) donde m es número de favoritos
     */
    getUserFavorites: function(userId) {
        if (!userId) return [];

        const favoriteIds = StorageManager.getFavorites(userId);
        const movies = StorageManager.getMovies();

        return movies.filter(movie => favoriteIds.includes(movie.id));
    },

    /**
     * Agrega película a favoritos
     */
    addToFavorites: function(userId, movieId) {
        if (!userId || !movieId) return false;
        
        StorageManager.addFavorite(userId, movieId);
        return true;
    },

    /**
     * Elimina película de favoritos
     */
    removeFromFavorites: function(userId, movieId) {
        if (!userId || !movieId) return false;
        
        StorageManager.removeFavorite(userId, movieId);
        return true;
    },

    /**
     * Verifica si una película es favorita
     */
    isFavorite: function(userId, movieId) {
        if (!userId || !movieId) return false;
        return StorageManager.isFavorite(userId, movieId);
    },

    /**
     * CRUD: Crear película (admin only)
     */
    createMovie: function(movieData) {
        if (!AuthManager.isAdmin()) {
            return { success: false, error: 'Permiso denegado' };
        }

        const movie = StorageManager.createMovie(movieData);
        return movie ? { success: true, movie } : { success: false };
    },

    /**
     * CRUD: Actualizar película (admin only)
     */
    updateMovie: function(id, movieData) {
        if (!AuthManager.isAdmin()) {
            return { success: false, error: 'Permiso denegado' };
        }

        const movie = StorageManager.updateMovie(id, movieData);
        return movie ? { success: true, movie } : { success: false };
    },

    /**
     * CRUD: Eliminar película (admin only)
     */
    deleteMovie: function(id) {
        if (!AuthManager.isAdmin()) {
            return { success: false, error: 'Permiso denegado' };
        }

        StorageManager.deleteMovie(id);
        return { success: true };
    },

    /**
     * Obtiene estadísticas de películas
     */
    getStatistics: function() {
        const users = StorageManager.getUsers();
        const movies = StorageManager.getMovies();
        const categories = StorageManager.getCategories();

        return {
            totalMovies: movies.length,
            totalUsers: users.length,
            totalCategories: categories.length,
            averageRating: movies.length > 0 
                ? (movies.reduce((sum, m) => sum + m.rating, 0) / movies.length).toFixed(2)
                : 0,
            mostPopular: movies.sort((a, b) => (b.likes || 0) - (a.likes || 0))[0] || null
        };
    },

    /**
     * Obtiene película por ID
     */
    getMovieById: function(id) {
        return StorageManager.getMovieById(id);
    },

    /**
     * Registra vista de película
     */
    recordView: function(movieId) {
        StorageManager.incrementMovieViews(movieId);
    },

    /**
     * Obtiene películas recomendadas basado en favoritos del usuario
     * Algoritmo simple: películas del mismo género que favoritos
     * Complejidad: O(n * m)
     */
    getRecommendations: function(userId, limit = 4) {
        if (!userId) return [];

        const favorites = this.getUserFavorites(userId);
        const favoriteCategories = favorites.map(m => m.category);
        
        const allMovies = StorageManager.getMovies();
        const nonFavorites = allMovies.filter(
            m => !favorites.some(fav => fav.id === m.id)
        );

        // Recomendar películas del mismo género
        const recommendations = nonFavorites.filter(movie =>
            favoriteCategories.includes(movie.category)
        );

        return recommendations
            .sort((a, b) => b.rating - a.rating)
            .slice(0, limit);
    }
};
