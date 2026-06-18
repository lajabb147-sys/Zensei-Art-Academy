const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const DB_PATH = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(DB_PATH, (err) => {
    if (err) {
        console.error('Error al abrir la base de datos:', err.message);
        process.exit(1);
    }
    console.log('Base de datos SQLite conectada en', DB_PATH);
});

const initSql = [
    `CREATE TABLE IF NOT EXISTS users (Cannot GET /
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        name TEXT,
        
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );`,
    `CREATE TABLE IF NOT EXISTS courses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        price REAL NOT NULL,
        image_path TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );`,
    `CREATE TABLE IF NOT EXISTS payment_methods (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE,
        description TEXT
    );`,
    `CREATE TABLE IF NOT EXISTS orders (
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
    );`
];

function initDatabase() {
    db.serialize(() => {
        initSql.forEach(sql => db.run(sql));

        db.get('SELECT COUNT(*) AS count FROM courses', (err, row) => {
            if (!err && row.count === 0) {
                const stmt = db.prepare('INSERT INTO courses (title, description, price, image_path) VALUES (?, ?, ?, ?)');
                stmt.run('Lineart Minimalista', 'El arte de la simplicidad. Explora cómo la línea pura puede transmitir emociones profundas y crear composiciones modernas de alto impacto visual.', 25.00, 'luna.jpeg');
                stmt.run('Realismo e Hiperrealismo', 'Domina la luz, la sombra y el detalle. Aprende técnicas de dibujo de alta precisión para capturar la realidad con un nivel de realismo asombroso.', 49.99, 'shelby.jpeg');
                stmt.run('Manga y Anime Profesional', 'Del boceto a la página publicada. Aprende anatomía, narrativa visual y el estilo estético que define al manga y anime profesional actual.', 39.99, 'itachi.jpeg');
                stmt.run('Cartoon y Animación Tradicional', 'Que tus personajes cobren vida! Domina los principios de la animación tradicional, el squash and stretch y la expresividad del estilo cartoon.', 29.99, 'caricaturas.jpeg');
                stmt.finalize();
            }
        });

        db.get('SELECT COUNT(*) AS count FROM payment_methods', (err, row) => {
            if (!err && row.count === 0) {
                const stmt = db.prepare('INSERT INTO payment_methods (name, description) VALUES (?, ?)');
                stmt.run('BAC/LAFISE', 'Transferencia bancaria vía BAC o LAFISE');
                stmt.run('Western Union', 'Pago internacional con Western Union');
                stmt.run('PayPal', 'Pago seguro con PayPal');
                stmt.finalize();
            }
        });
    });
}

initDatabase();

app.get('/api/cursos', (req, res) => {
    db.all('SELECT * FROM courses', (err, rows) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Error al obtener cursos' });
        }
        res.json(rows);
    });
});

app.post('/api/register', (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ error: 'Email y contraseña son obligatorios' });
    }

    const query = 'INSERT INTO users (email, password, name) VALUES (?, ?, ?)';
    db.run(query, [email, password, email], function(err) {
        if (err) {
            console.error(err);
            if (err.message.includes('UNIQUE')) {
                return res.status(409).json({ error: 'El usuario ya existe' });
            }
            return res.status(500).json({ error: 'Error al registrar usuario' });
        }
        res.status(201).json({ id: this.lastID, email });
    });
});

app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ error: 'Email y contraseña son obligatorios' });
    }

    db.get('SELECT id, email FROM users WHERE email = ? AND password = ?', [email, password], (err, user) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Error al verificar credenciales' });
        }
        if (!user) {
            return res.status(401).json({ error: 'Credenciales inválidas' });
        }
        res.json({ id: user.id, email: user.email });
    });
});

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});