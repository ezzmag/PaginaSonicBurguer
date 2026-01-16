document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.querySelector('.login-form');

    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const email = loginForm.querySelector('#email').value.trim();
        const password = loginForm.querySelector('#password').value.trim();

        if (email === 'admin@sonicburger.com' && password === 'admin123') {
            window.location.href = 'admin/index.html';
            return;
        }

        if (email === 'cliente@correo.com' && password === 'cliente123') {
            window.location.href = 'cliente/index.html';
            return;
        }

        // CREDENCIALES INCORRECTAS
        alert('Credenciales incorrectas');
    });
});
