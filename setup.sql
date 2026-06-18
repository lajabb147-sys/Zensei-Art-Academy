-- Crear base de datos
CREATE DATABASE IF NOT EXISTS mipagina;
USE mipagina;

-- Crear tabla de usuarios
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear tabla de cursos
CREATE TABLE IF NOT EXISTS courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    image_path VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear tabla de métodos de pago
CREATE TABLE IF NOT EXISTS payment_methods (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    description TEXT
);

-- Crear tabla de órdenes
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    course_id INT NOT NULL,
    payment_method_id INT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (course_id) REFERENCES courses(id),
    FOREIGN KEY (payment_method_id) REFERENCES payment_methods(id)
);

-- Insertar cursos si no existen
INSERT IGNORE INTO courses (id, title, description, price, image_path) VALUES
(1, 'Lineart Minimalista', 'El arte de la simplicidad. Explora cómo la línea pura puede transmitir emociones profundas y crear composiciones modernas de alto impacto visual.', 25.00, 'luna.jpeg'),
(2, 'Realismo e Hiperrealismo', 'Domina la luz, la sombra y el detalle. Aprende técnicas de dibujo de alta precisión para capturar la realidad con un nivel de realismo asombroso.', 49.99, 'shelby.jpeg'),
(3, 'Manga y Anime Profesional', 'Del boceto a la página publicada. Aprende anatomía, narrativa visual y el estilo estético que define al manga y anime profesional actual.', 39.99, 'itachi.jpeg'),
(4, 'Cartoon y Animación Tradicional', 'Que tus personajes cobren vida! Domina los principios de la animación tradicional, el squash and stretch y la expresividad del estilo cartoon.', 29.99, 'caricaturas.jpeg');

-- Insertar métodos de pago si no existen
INSERT IGNORE INTO payment_methods (id, name, description) VALUES
(1, 'BAC/LAFISE', 'Transferencia bancaria vía BAC o LAFISE'),
(2, 'Western Union', 'Pago internacional con Western Union'),
(3, 'PayPal', 'Pago seguro con PayPal');
