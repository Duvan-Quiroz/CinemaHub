/**
 * AUTH MODULE
 * Gestiona la autenticación, roles y permisos de usuarios
 * Implementa validaciones de seguridad
 */

const AuthManager = {
    /**
     * Realiza login del usuario
     * @param {string} email - Email del usuario
     * @param {string} password - Contraseña del usuario
     * @returns {Object} Resultado de login { success, user, error }
     */
    login: function(email, password) {
        // Validaciones básicas
        if (!email || !password) {
            return { success: false, error: 'Email y contraseña son requeridos' };
        }

        const user = StorageManager.getUserByEmail(email);
        
        if (!user) {
            return { success: false, error: 'Usuario no encontrado' };
        }

        // Verificar contraseña
        if (!StorageManager.verifyPassword(password, user.password)) {
            return { success: false, error: 'Contraseña incorrecta' };
        }

        // Establecer usuario actual (sin contraseña por privacidad)
        const safeUser = {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        };

        StorageManager.setCurrentUser(safeUser);
        return { success: true, user: safeUser };
    },

    /**
     * Registra nuevo usuario
     * @param {string} name - Nombre del usuario
     * @param {string} email - Email del usuario
     * @param {string} password - Contraseña del usuario
     * @param {string} passwordConfirm - Confirmación de contraseña
     * @returns {Object} Resultado de registro { success, user, error }
     */
    register: function(name, email, password, passwordConfirm) {
        // Validaciones
        if (!name || !email || !password || !passwordConfirm) {
            return { success: false, error: 'Todos los campos son requeridos' };
        }

        if (password !== passwordConfirm) {
            return { success: false, error: 'Las contraseñas no coinciden' };
        }

        if (password.length < 6) {
            return { success: false, error: 'La contraseña debe tener al menos 6 caracteres' };
        }

        // Validar email format
        if (!this.isValidEmail(email)) {
            return { success: false, error: 'Email inválido' };
        }

        const result = StorageManager.createUser(name, email, password);
        
        if (result.error) {
            return { success: false, error: result.error };
        }

        // Login automático después de registro
        return this.login(email, password);
    },

    /**
     * Logout del usuario actual
     */
    logout: function() {
        StorageManager.clearCurrentUser();
    },

    /**
     * Obtiene usuario actual
     */
    getCurrentUser: function() {
        return StorageManager.getCurrentUser();
    },

    /**
     * Verifica si el usuario está autenticado
     */
    isAuthenticated: function() {
        return this.getCurrentUser() !== null;
    },

    /**
     * Verifica si el usuario actual es admin
     */
    isAdmin: function() {
        const user = this.getCurrentUser();
        return user && user.role === 'admin';
    },

    /**
     * Verifica si el usuario actual es usuario regular
     */
    isUser: function() {
        const user = this.getCurrentUser();
        return user && user.role === 'user';
    },

    /**
     * Verifica permiso para acción específica
     */
    hasPermission: function(action) {
        const user = this.getCurrentUser();
        if (!user) return false;

        const permissions = {
            'add_movie': ['admin'],
            'edit_movie': ['admin'],
            'delete_movie': ['admin'],
            'view_admin': ['admin'],
            'save_favorite': ['admin', 'user'],
            'view_movies': ['admin', 'user'],
            'search_movies': ['admin', 'user']
        };

        const requiredRoles = permissions[action] || [];
        return requiredRoles.includes(user.role);
    },

    /**
     * Valida formato de email
     */
    isValidEmail: function(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    /**
     * Obtiene el ID del usuario actual
     */
    getCurrentUserId: function() {
        const user = this.getCurrentUser();
        return user ? user.id : null;
    },

    /**
     * Obtiene el nombre del usuario actual
     */
    getCurrentUserName: function() {
        const user = this.getCurrentUser();
        return user ? user.name : 'Guest';
    }
};

/**
 * Guard: Redirige si no está autenticado
 */
function requireAuth() {
    if (!AuthManager.isAuthenticated()) {
        navigateTo('login');
        return false;
    }
    return true;
}

/**
 * Guard: Redirige si no es admin
 */
function requireAdmin() {
    if (!AuthManager.isAdmin()) {
        showToast('Acceso denegado. Se requieren permisos de administrador.', 'error');
        navigateTo('movies');
        return false;
    }
    return true;
}
