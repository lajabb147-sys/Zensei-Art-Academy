// main.js
async function cargarCursos() {
    try {
        const respuesta = await fetch('http://localhost:3000/api/cursos');
        const cursos = await respuesta.json();
        console.log('Cursos recibidos:', cursos);
    } catch (error) {
        console.error('Error al conectar con el backend:', error);
    }
}

cargarCursos();