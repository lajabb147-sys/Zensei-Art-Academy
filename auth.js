let isRegistering = false;
const API_URL = 'http://localhost:3000/api';

function showError(message) {
    const errorDiv = document.getElementById('errorMsg');
    if (errorDiv) {
        errorDiv.innerText = message;
    }
}

function updateFormMode(registerMode) {
    isRegistering = registerMode;
    document.querySelector('.login-subtitle').innerText = isRegistering ? 'REGISTRARSE' : 'INICIAR SESIÓN';
    document.getElementById('mainBtn').innerText = isRegistering ? 'Registrarse' : 'Entrar';
    document.getElementById('toggleMode').innerText = isRegistering ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes una cuenta? Regístrate aquí';
    showError('');
}

document.getElementById('toggleMode').onclick = function() {
    updateFormMode(!isRegistering);
};

document.getElementById('authForm').onsubmit = async function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const pass = document.getElementById('password').value.trim();

    if (!email || !pass) {
        return showError('Por favor completa todos los campos.');
    }

    try {
        const endpoint = isRegistering ? `${API_URL}/register` : `${API_URL}/login`;
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password: pass })
        });

        const result = await response.json();

        if (!response.ok) {
            return showError(result.error || 'Ocurrió un error en el servidor.');
        }

        if (isRegistering) {
            alert('Cuenta creada con éxito. Ahora inicia sesión.');
            updateFormMode(false);
        } else {
            window.location.href = 'index.html';
        }
    } catch (error) {
        console.error('Error de conexión:', error);
        showError('No se pudo conectar con el servidor. Asegúrate de que el backend esté ejecutándose.');
    }
};