/**
 * UI MODULE
 * Gestiona renderizado y elementos de la interfaz de usuario
 * Componentes reutilizables y functions de DOM manipulation
 */

const UIManager = {
    /**
     * Renderiza tarjeta de película
     * Componente reutilizable
     */
    createMovieCard: function(movie, isAdmin = false) {
        const isFav = AuthManager.isAuthenticated() && 
                     MovieManager.isFavorite(AuthManager.getCurrentUserId(), movie.id);
        
        return `
            <div class="bg-gray-800 rounded-lg overflow-hidden hover:transform hover:scale-105 transition cursor-pointer group">
                <div class="relative overflow-hidden h-64">
                    <img src="${movie.poster}" alt="${movie.title}" class="w-full h-full object-cover">
                    <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-75 transition flex items-center justify-center">
                        <button class="hidden group-hover:block bg-red-600 px-6 py-2 rounded font-bold hover:bg-red-700"
                                onclick="openMovieModal(${movie.id})">
                            Ver Detalles
                        </button>
                    </div>
                </div>
                <div class="p-4">
                    <h3 class="font-bold line-clamp-1" title="${movie.title}">${movie.title}</h3>
                    <p class="text-gray-400 text-sm">${movie.year}</p>
                    <div class="flex justify-between items-center mt-2">
                        <span class="text-yellow-400">⭐ ${movie.rating}</span>
                        <span class="text-xs bg-red-600 px-2 py-1 rounded">${movie.category}</span>
                    </div>
                    ${isFav ? '<p class="text-red-500 text-xs mt-2 font-bold">❤️ En favoritos</p>' : ''}
                </div>
            </div>
        `;
    },

    /**
     * Renderiza carrusel de películas
     */
    createCarouselItem: function(movie) {
        return `
            <div class="flex-shrink-0 w-48 h-80 bg-gray-800 rounded-lg overflow-hidden cursor-pointer hover:transform hover:scale-105 transition"
                 onclick="openMovieModal(${movie.id})">
                <img src="${movie.poster}" alt="${movie.title}" class="w-full h-full object-cover">
                <div class="absolute inset-0 bg-gradient-to-t from-black to-transparent p-4 flex flex-col justify-end">
                    <h3 class="font-bold text-sm">${movie.title}</h3>
                    <p class="text-yellow-400 text-xs">⭐ ${movie.rating}</p>
                </div>
            </div>
        `;
    },

    /**
     * Renderiza tabla de administración
     */
    createAdminMovieRow: function(movie) {
        return `
            <tr class="border-b border-gray-700 hover:bg-gray-700 transition">
                <td class="px-4 py-3">${movie.title}</td>
                <td class="px-4 py-3">${movie.category}</td>
                <td class="px-4 py-3">${movie.year}</td>
                <td class="px-4 py-3">${movie.rating} ⭐</td>
                <td class="px-4 py-3 space-x-2">
                    <button class="bg-blue-600 px-3 py-1 rounded text-sm hover:bg-blue-700"
                            onclick="openMovieModal(${movie.id})">
                        Ver
                    </button>
                    <button class="bg-green-600 px-3 py-1 rounded text-sm hover:bg-green-700"
                            onclick="editMovie(${movie.id})">
                        Editar
                    </button>
                    <button class="bg-red-700 px-3 py-1 rounded text-sm hover:bg-red-800"
                            onclick="confirmDelete(${movie.id})">
                        Eliminar
                    </button>
                </td>
            </tr>
        `;
    },

    /**
     * Actualiza el navbar basado en estado de autenticación
     */
    updateNavbar: function() {
        const isAuth = AuthManager.isAuthenticated();
        const isAdmin = AuthManager.isAdmin();
        const user = AuthManager.getCurrentUser();

        // Mostrar/ocultar elementos basado en autenticación
        document.getElementById('navAuth').style.display = isAuth ? 'none' : 'block';
        document.getElementById('navLogout').style.display = isAuth ? 'block' : 'none';
        document.getElementById('navProfile').style.display = isAuth ? 'block' : 'none';
        document.getElementById('navFavorites').style.display = isAuth ? 'block' : 'none';
        document.getElementById('navAdmin').style.display = isAdmin ? 'block' : 'none';

        // Actualizar nombre de usuario
        if (isAuth && user) {
            const roleLabel = isAdmin ? ' (Admin)' : '';
            document.getElementById('navProfile').textContent = `${user.name}${roleLabel}`;
        }
    },

    /**
     * Renderiza grid de películas
     */
    renderMoviesGrid: function(movies, containerId = 'moviesGrid') {
        const container = document.getElementById(containerId);
        if (!container) return;

        if (movies.length === 0) {
            document.getElementById('noResults').classList.remove('hidden');
            container.innerHTML = '';
            return;
        }

        document.getElementById('noResults').classList.add('hidden');
        container.innerHTML = movies.map(movie => this.createMovieCard(movie)).join('');
    },

    /**
     * Renderiza carrusel de películas
     */
    renderCarousel: function(movies, containerId = 'trendingCarousel') {
        const container = document.getElementById(containerId);
        if (!container || movies.length === 0) return;

        container.className = 'flex gap-4 overflow-x-auto pb-4 carousel';
        container.innerHTML = movies.map(movie => 
            `<div class="flex-shrink-0 w-40 h-64 rounded-lg overflow-hidden cursor-pointer hover:transform hover:scale-105 transition relative group"
                  onclick="openMovieModal(${movie.id})">
                <img src="${movie.poster}" alt="${movie.title}" class="w-full h-full object-cover">
                <div class="absolute inset-0 bg-gradient-to-t from-black to-transparent p-3 flex flex-col justify-end group-hover:bg-black group-hover:bg-opacity-75 transition">
                    <h3 class="font-bold text-xs line-clamp-1">${movie.title}</h3>
                    <p class="text-yellow-400 text-xs">⭐ ${movie.rating}</p>
                </div>
            </div>`
        ).join('');
    },

    /**
     * Renderiza tabla administrativa
     */
    renderAdminTable: function(movies) {
        const tbody = document.getElementById('adminMoviesTable');
        if (!tbody) return;

        tbody.innerHTML = movies.map(movie => this.createAdminMovieRow(movie)).join('');
    },

    /**
     * Actualiza estadísticas del admin
     */
    updateAdminStats: function() {
        const stats = MovieManager.getStatistics();

        document.getElementById('totalMovies').textContent = stats.totalMovies;
        document.getElementById('totalUsers').textContent = stats.totalUsers;
        document.getElementById('totalCategories').textContent = stats.totalCategories;
    },

    /**
     * Llena opciones de categoría en select
     */
    populateCategorySelect: function(selectId) {
        const select = document.getElementById(selectId);
        if (!select) return;

        const categories = StorageManager.getCategories();
        select.innerHTML = '<option value="">Seleccionar Categoría</option>' +
            categories.map(cat => `<option value="${cat}">${cat}</option>`).join('');
    },

    /**
     * Muestra notificación tipo toast
     */
    showToast: function(message, type = 'success', duration = 3000) {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');

        toast.className = `${type === 'success' ? 'bg-green-600' : 'bg-red-600'} px-6 py-3 rounded-lg flex items-center gap-2 z-50 fixed bottom-4 right-4`;
        toastMessage.textContent = message;
        toast.classList.remove('hidden');

        setTimeout(() => {
            toast.classList.add('hidden');
        }, duration);
    },

    /**
     * Muestra modal de confirmación
     */
    showConfirm: function(message, onConfirm, onCancel) {
        if (window.confirm(message)) {
            onConfirm();
        } else if (onCancel) {
            onCancel();
        }
    },

    /**
     * Limpia input de búsqueda
     */
    clearSearchInput: function() {
        document.getElementById('searchInput').value = '';
        document.getElementById('categoryFilter').value = '';
        document.getElementById('ratingFilter').value = '';
    }
};

// Alias global para showToast
function showToast(message, type = 'success') {
    UIManager.showToast(message, type);
}
