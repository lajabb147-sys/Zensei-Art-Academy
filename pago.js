document.addEventListener('DOMContentLoaded', () => {
    // Buscamos los elementos una vez que el HTML esté cargado
    const btnComprar = document.querySelector('.btn-comprar');
    const notificacion = document.getElementById('notificacion');

    if (btnComprar) {
        btnComprar.addEventListener('click', (e) => {
            // Solo si existe el botón, evitamos que la página se recargue sola
            e.preventDefault(); 
            
            // Mostramos la notificación si existe
            if (notificacion) {
                notificacion.style.display = 'block';
            }

            // Esperar 3 segundos y redirigir
            setTimeout(() => {
                window.location.href = "index.html";
            }, 3000);
        });
    }
});