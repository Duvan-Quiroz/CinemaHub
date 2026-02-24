/**
 * MAIN MODULE
 * Punto de entrada principal de la aplicación
 * Gestiona navegación, eventos y coordinación general
 */

// Inicialización al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

/**
 * Inicializa la aplicación
 */
function initializeApp() {
    UIManager.updateNavbar();
    renderHomePage();
}

/**
 * Navega entre secciones de la aplicación
 */
function navigateTo(page) {
    // Ocultar todas las secciones
    const sections = document.querySelectorAll('[id$="Section"]');
    sections.forEach(section => section.classList.add('hidden'));

    switch(page) {
        case 'home':
            renderHomePage();
            break;
        case 'movies':
            renderMoviesPage();
            break;
        case 'favorites':
            if (!requireAuth()) return;
            renderFavoritesPage();
            break;
        case 'admin':
            if (!requireAdmin()) return;
            renderAdminPage();
            break;
        case 'login':
            document.getElementById('loginSection').classList.remove('hidden');
            break;
        case 'register':
            document.getElementById('registerSection').classList.remove('hidden');
            break;
    }

    // Scroll al top
    window.scrollTo(0, 0);
}

/**
 * Renderiza página de inicio
 */
function renderHomePage() {
    const homeSection = document.getElementById('homeSection');
    homeSection.classList.remove('hidden');

    const isAuth = AuthManager.isAuthenticated();
    const ctaSection = document.getElementById('ctaSection');
    const trendingSection = document.getElementById('trendingSection');
    const featuredSection = document.getElementById('featuredSection');

    if (isAuth) {
        // Usuario autenticado: mostrar películas trending
        ctaSection.classList.add('hidden');
        trendingSection.classList.remove('hidden');
        featuredSection.classList.remove('hidden');

        const trending = MovieManager.getTrendingMovies(6);
        const featured = MovieManager.getFeaturedMovies(8);

        UIManager.renderCarousel(trending, 'trendingCarousel');
        UIManager.renderMoviesGrid(featured, 'featuredMovies');
    } else {
        // Usuario no autenticado: mostrar call to action
        ctaSection.classList.remove('hidden');
        trendingSection.classList.add('hidden');
        featuredSection.classList.add('hidden');
    }
}

/**
 * Renderiza página de películas
 */
function renderMoviesPage() {
    if (!requireAuth()) return;

    const moviesSection = document.getElementById('moviesSection');
    moviesSection.classList.remove('hidden');

    // Llenar categorías en filtro
    const categories = StorageManager.getCategories();
    const categoryFilter = document.getElementById('categoryFilter');
    categoryFilter.innerHTML = '<option value="">Todas las Categorías</option>' +
        categories.map(cat => `<option value="${cat}">${cat}</option>`).join('');

    // Mostrar todas las películas inicialmente
    const allMovies = StorageManager.getMovies();
    UIManager.renderMoviesGrid(allMovies);
}

/**
 * Renderiza página de favoritos
 */
function renderFavoritesPage() {
    const favoritesSection = document.getElementById('favoritesSection');
    favoritesSection.classList.remove('hidden');

    const userId = AuthManager.getCurrentUserId();
    const favorites = MovieManager.getUserFavorites(userId);

    if (favorites.length === 0) {
        document.getElementById('noFavorites').classList.remove('hidden');
        document.getElementById('favoritesGrid').innerHTML = '';
    } else {
        document.getElementById('noFavorites').classList.add('hidden');
        UIManager.renderMoviesGrid(favorites, 'favoritesGrid');
    }
}

/**
 * Renderiza página de administración
 */
function renderAdminPage() {
    const adminSection = document.getElementById('adminSection');
    adminSection.classList.remove('hidden');

    UIManager.updateAdminStats();

    const allMovies = StorageManager.getMovies();
    UIManager.renderAdminTable(allMovies);
}

/**
 * MANEJO DE AUTENTICACIÓN
 */

/**
 * Maneja login de usuario
 */
function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const result = AuthManager.login(email, password);

    if (result.success) {
        showToast(`Bienvenido ${result.user.name}`);
        document.getElementById('loginForm').reset();
        UIManager.updateNavbar();
        navigateTo('home');
    } else {
        showToast(result.error, 'error');
    }
}

/**
 * Maneja registro de usuario
 */
function handleRegister(event) {
    event.preventDefault();

    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const passwordConfirm = document.getElementById('registerPasswordConfirm').value;

    const result = AuthManager.register(name, email, password, passwordConfirm);

    if (result.success) {
        showToast(`Bienvenido ${result.user.name}`);
        document.getElementById('registerForm').reset();
        UIManager.updateNavbar();
        navigateTo('home');
    } else {
        showToast(result.error, 'error');
    }
}

/**
 * Login como usuario de demostración
 */
function loginAsDemo() {
    const result = AuthManager.login('user@demo.com', 'user123');
    if (result.success) {
        showToast('Sesión de demo iniciada');
        UIManager.updateNavbar();
        navigateTo('home');
    }
}

/**
 * Login como administrador de demostración
 */
function loginAsAdmin() {
    const result = AuthManager.login('admin@demo.com', 'admin123');
    if (result.success) {
        showToast('Sesión de admin iniciada');
        UIManager.updateNavbar();
        navigateTo('home');
    }
}

/**
 * Logout del usuario
 */
function logout() {
    AuthManager.logout();
    UIManager.updateNavbar();
    navigateTo('home');
    showToast('Sesión cerrada');
}

/**
 * Muestra menú de usuario
 */
function showUserMenu() {
    const user = AuthManager.getCurrentUser();
    if (user) {
        alert(`Usuario: ${user.name}\nEmail: ${user.email}\nRol: ${user.role}`);
    }
}

/**
 * MANEJO DE PELÍCULAS
 */

/**
 * Abre modal de detalles de película
 */
function openMovieModal(movieId) {
    const movie = StorageManager.getMovieById(movieId);
    if (!movie) return;

    // Registrar vista
    MovieManager.recordView(movieId);

    // Llenar datos en modal
    document.getElementById('modalTitle').textContent = movie.title;
    document.getElementById('modalSubtitle').textContent = `${movie.director} (${movie.year})`;
    document.getElementById('modalPoster').src = movie.poster;
    document.getElementById('modalCategory').textContent = movie.category;
    document.getElementById('modalDirector').textContent = movie.director;
    document.getElementById('modalDuration').textContent = movie.duration;
    document.getElementById('modalYear').textContent = movie.year;
    document.getElementById('modalRating').textContent = movie.rating;
    document.getElementById('modalDescription').textContent = movie.description;

    // Actualizar botón de favorito
    const isAuth = AuthManager.isAuthenticated();
    const favBtn = document.getElementById('favBtn');
    const editBtn = document.getElementById('editBtn');
    const deleteBtn = document.getElementById('deleteBtn');
    const isAdmin = AuthManager.isAdmin();

    if (isAuth) {
        const userId = AuthManager.getCurrentUserId();
        const isFav = MovieManager.isFavorite(userId, movieId);
        favBtn.textContent = isFav ? '❤️ En Favoritos' : '🤍 Agregar a Favoritos';
        favBtn.className = `flex-1 ${isFav ? 'bg-red-700' : 'bg-red-600'} py-2 rounded hover:${isFav ? 'bg-red-800' : 'bg-red-700'}`;
    } else {
        favBtn.textContent = 'Inicia sesión para agregar a favoritos';
        favBtn.disabled = true;
    }

    // Mostrar botones de admin
    editBtn.style.display = isAdmin ? 'block' : 'none';
    deleteBtn.style.display = isAdmin ? 'block' : 'none';

    // Guardar ID de película actual
    window.currentMovieId = movieId;

    document.getElementById('movieModal').classList.remove('hidden');
}

/**
 * Cierra modal de película
 */
function closeMovieModal() {
    document.getElementById('movieModal').classList.add('hidden');
    window.currentMovieId = null;
}

/**
 * Toggle favorito de película
 */
function toggleFavorite() {
    if (!AuthManager.isAuthenticated()) {
        showToast('Debes iniciar sesión', 'error');
        navigateTo('login');
        return;
    }

    const userId = AuthManager.getCurrentUserId();
    const movieId = window.currentMovieId;
    const isFav = MovieManager.isFavorite(userId, movieId);

    if (isFav) {
        MovieManager.removeFromFavorites(userId, movieId);
        showToast('Eliminado de favoritos');
    } else {
        MovieManager.addToFavorites(userId, movieId);
        showToast('Agregado a favoritos');
    }

    // Actualizar UI
    const favBtn = document.getElementById('favBtn');
    const newIsFav = MovieManager.isFavorite(userId, movieId);
    favBtn.textContent = newIsFav ? '❤️ En Favoritos' : '🤍 Agregar a Favoritos';
    favBtn.className = `flex-1 ${newIsFav ? 'bg-red-700' : 'bg-red-600'} py-2 rounded hover:${newIsFav ? 'bg-red-800' : 'bg-red-700'}`;
}

/**
 * BÚSQUEDA Y FILTROS
 */

/**
 * Maneja búsqueda de películas
 */
function handleSearch() {
    const searchTerm = document.getElementById('searchInput').value;
    const categoryFilter = document.getElementById('categoryFilter').value;
    const sortBy = document.getElementById('ratingFilter').value;

    const results = MovieManager.applyFilters(searchTerm, categoryFilter, sortBy);
    UIManager.renderMoviesGrid(results);
}

/**
 * Maneja filtrado de películas
 */
function handleFilter() {
    const searchTerm = document.getElementById('searchInput').value;
    const categoryFilter = document.getElementById('categoryFilter').value;
    const sortBy = document.getElementById('ratingFilter').value;

    const results = MovieManager.applyFilters(searchTerm, categoryFilter, sortBy);
    UIManager.renderMoviesGrid(results);
}

/**
 * Resetea todos los filtros
 */
function resetFilters() {
    UIManager.clearSearchInput();
    MovieManager.resetFilters();
    renderMoviesPage();
    showToast('Filtros limpios');
}

/**
 * ADMINISTRACIÓN DE PELÍCULAS
 */

/**
 * Muestra formulario para agregar película
 */
function showAddMovieForm() {
    if (!requireAdmin()) return;

    document.getElementById('formMovieId').value = '';
    document.getElementById('movieForm').reset();
    document.getElementById('formTitle').textContent = 'Añadir Película';

    UIManager.populateCategorySelect('formCategory');
    document.getElementById('movieFormModal').classList.remove('hidden');
}

/**
 * Abre formulario para editar película
 */
function showEditMovieForm() {
    if (!requireAdmin()) return;

    const movieId = window.currentMovieId;
    const movie = StorageManager.getMovieById(movieId);

    if (!movie) return;

    document.getElementById('formMovieId').value = movie.id;
    document.getElementById('formTitle').value = movie.title;
    document.getElementById('formCategory').value = movie.category;
    document.getElementById('formDirector').value = movie.director;
    document.getElementById('formYear').value = movie.year;
    document.getElementById('formDuration').value = movie.duration;
    document.getElementById('formRating').value = movie.rating;
    document.getElementById('formPoster').value = movie.poster;
    document.getElementById('formDescription').value = movie.description;

    document.getElementById('formTitle').textContent = 'Editar Película';
    UIManager.populateCategorySelect('formCategory');
    document.getElementById('formCategory').value = movie.category;

    closeMovieModal();
    document.getElementById('movieFormModal').classList.remove('hidden');
}

/**
 * Maneja guardar película (crear o editar)
 */
function handleSaveMovie(event) {
    event.preventDefault();

    const movieId = document.getElementById('formMovieId').value;
    const movieData = {
        title: document.getElementById('formTitle').value,
        category: document.getElementById('formCategory').value,
        director: document.getElementById('formDirector').value,
        year: document.getElementById('formYear').value,
        duration: document.getElementById('formDuration').value,
        rating: document.getElementById('formRating').value,
        poster: document.getElementById('formPoster').value,
        description: document.getElementById('formDescription').value
    };

    let result;
    if (movieId) {
        result = MovieManager.updateMovie(movieId, movieData);
    } else {
        result = MovieManager.createMovie(movieData);
    }

    if (result.success) {
        showToast(movieId ? 'Película actualizada' : 'Película creada');
        closeMovieFormModal();
        renderAdminPage();
    } else {
        showToast(result.error, 'error');
    }
}

/**
 * Edita película desde tabla de admin
 */
function editMovie(movieId) {
    window.currentMovieId = movieId;
    showEditMovieForm();
}

/**
 * Confirma eliminación de película
 */
function confirmDelete(movieId) {
    UIManager.showConfirm('¿Estás seguro de eliminar esta película?', () => {
        deleteMovie(movieId);
    });
}

/**
 * Elimina película
 */
function deleteMovie(movieId = window.currentMovieId) {
    if (!movieId) return;

    const result = MovieManager.deleteMovie(movieId);
    if (result.success) {
        showToast('Película eliminada');
        if (window.currentMovieId === movieId) {
            closeMovieModal();
        }
        renderAdminPage();
    } else {
        showToast(result.error, 'error');
    }
}

/**
 * Cierra modal de formulario de película
 */
function closeMovieFormModal() {
    document.getElementById('movieFormModal').classList.add('hidden');
    document.getElementById('movieForm').reset();
}

/**
 * MENÚ MÓVIL
 */

/**
 * Toggle menú móvil
 */
function toggleMobileMenu() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('hidden');
}

// Cerrar menú móvil al hacer clic en un enlace
document.addEventListener('click', function(event) {
    const navMenu = document.getElementById('navMenu');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');

    if (!navMenu.contains(event.target) && !mobileMenuBtn.contains(event.target)) {
        navMenu.classList.add('hidden');
    }
});
