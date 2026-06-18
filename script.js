document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Menú de Configuración ---
    const btnSettings = document.getElementById('btnSettings');
    const settingsMenu = document.getElementById('settingsMenu');
    const themeToggle = document.getElementById('themeToggle'); 

    // Cargar preferencia de tema guardada
    if (localStorage.getItem('theme') === 'light') {
        document.documentElement.classList.add('light-mode');
        if (themeToggle) themeToggle.textContent = "Cambiar a Modo Oscuro";
    }

    if (btnSettings && settingsMenu) {
        btnSettings.addEventListener('click', (e) => {
            e.stopPropagation(); 
            settingsMenu.classList.toggle('active');
        });

        // Toggle Modo Claro/Oscuro
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                document.documentElement.classList.toggle('light-mode');
                
                const isLight = document.documentElement.classList.contains('light-mode');
                themeToggle.textContent = isLight ? "Modo Oscuro" : " Modo Claro";
                
                // Guardar preferencia
                localStorage.setItem('theme', isLight ? 'light' : 'dark');
            });
        }

        document.addEventListener('click', (e) => {
            if (!settingsMenu.contains(e.target) && !btnSettings.contains(e.target)) {
                settingsMenu.classList.remove('active');
            }
        });
    }

    // --- 2. Tarjetas de Cursos ---
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            cards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
        });
    });

    // --- 3. Selección de Métodos de Pago ---
    const metodos = document.querySelectorAll('.metodo');
    metodos.forEach(m => {
        m.addEventListener('click', () => {
            metodos.forEach(x => x.classList.remove('activo'));
            m.classList.add('activo');
        });
    });

    // --- 4. Notificación y Redirección ---
    const btnComprar = document.querySelector('.btn-comprar');
    const notificacion = document.getElementById('notificacion');

    if (btnComprar) {
        btnComprar.addEventListener('click', (e) => {
            e.preventDefault();
            
            if (notificacion) {
                notificacion.style.display = 'block';
            }

            setTimeout(() => {
                window.location.href = "index.html";
            }, 3000);
        });
    }
});

// Abrir modal al hacer clic en los botones de comprar existentes
document.querySelectorAll('.btn-comprar').forEach(button => {
    button.addEventListener('click', () => {
        document.getElementById('paymentModal').style.display = 'flex';
    });
});

// Selección de método en el modal
function selectPayment(element) {
    document.querySelectorAll('.pay-option').forEach(op => op.classList.remove('active'));
    element.classList.add('active');
}

// Acción de compra
function confirmPurchase() {
    document.getElementById('paymentModal').style.display = 'none';
    const note = document.getElementById('successNotification');
    note.style.display = 'block';
    
    setTimeout(() => {
        note.style.display = 'none';
        window.location.reload(); 
    }, 2000);
}

// Cerrar modal
function closeModal() {
    document.getElementById('paymentModal').style.display = 'none';
}