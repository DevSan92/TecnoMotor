// Auth & Session Helper
const Auth = {
    getUser: function() {
        try {
            const data = localStorage.getItem('tecnomotor_session');
            return data ? JSON.parse(data) : null;
        } catch (e) {
            return null;
        }
    },
    login: function(userData) {
        localStorage.setItem('tecnomotor_session', JSON.stringify(userData));
    },
    logout: function() {
        localStorage.removeItem('tecnomotor_session');
        window.location.href = './login.html';
    },
    updateNav: function() {
        const user = this.getUser();
        const authContainer = document.querySelector('.auth-buttons');
        if (!authContainer) return;

        if (user) {
            let roleHome = './mis-vehiculos.html';
            if (user.role === 'workshop') roleHome = './citas-taller.html';
            if (user.role === 'admin') roleHome = './usuarios-admin.html';

            authContainer.innerHTML = `
                <span style="font-size: 0.9rem; margin-right: 0.5rem; align-self: center;">Hola, <strong>${user.name || user.email}</strong></span>
                <a href="${roleHome}" class="btn btn-outline" style="padding: 0.4rem 1rem;">Mi Panel</a>
                <button onclick="Auth.logout()" class="btn btn-primary" style="padding: 0.4rem 1rem;">Salir</button>
            `;
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    Auth.updateNav();
});