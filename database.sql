-- Base de datos para Zensei Art Academy
-- Modelo relacional para usuarios, cursos y pagos

-- Tabla de usuarios
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    name TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de cursos
CREATE TABLE courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    price REAL NOT NULL,
    image_path TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de métodos de pago
CREATE TABLE payment_methods (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    description TEXT
);

-- Tabla de órdenes / compras
CREATE TABLE orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    course_id INTEGER NOT NULL,
    payment_method_id INTEGER NOT NULL,
    amount REAL NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (course_id) REFERENCES courses(id),
    FOREIGN KEY (payment_method_id) REFERENCES payment_methods(id)
);

-- Datos iniciales de ejemplo
INSERT INTO courses (title, description, price, image_path) VALUES
('Lineart Minimalista', 'El arte de la simplicidad. Explora cómo la línea pura puede transmitir emociones profundas y crear composiciones modernas de alto impacto visual.', 25.00, 'luna.jpeg'),
('Realismo e Hiperrealismo', 'Domina la luz, la sombra y el detalle. Aprende técnicas de dibujo de alta precisión para capturar la realidad con un nivel de realismo asombroso.', 49.99, 'shelby.jpeg'),
('Manga y Anime Profesional', 'Del boceto a la página publicada. Aprende anatomía, narrativa visual y el estilo estético que define al manga y anime profesional actual.', 39.99, 'itachi.jpeg'),
('Cartoon y Animación Tradicional', 'Que tus personajes cobren vida! Domina los principios de la animación tradicional, el squash and stretch y la expresividad del estilo cartoon.', 29.99, 'caricaturas.jpeg');

INSERT INTO payment_methods (name, description) VALUES
('BAC/LAFISE', 'Transferencia bancaria vía BAC o LAFISE'),
('Western Union', 'Pago internacional con Western Union'),
('PayPal', 'Pago seguro con PayPal');

-- Ejemplo de usuario (la contraseña debe guardarse en forma segura en producción)
INSERT INTO users (email, password_hash, name) VALUES
('usuario@example.com', 'password123', 'Usuario de Prueba');

-- Ejemplo de orden de compra
INSERT INTO orders (user_id, course_id, payment_method_id, amount, status) VALUES
(1, 2, 2, 49.99, 'completed');
