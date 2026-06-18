const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');
const config = require('./config');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

const db = mysql.createPool(config.db);

// Verificar conexión
db.getConnection((err, connection) => {
    if (err) {
        if (err.code === 'PROTOCOL_CONNECTION_LOST') {
            console.error('Database connection was closed.');
        }
        if (err.code === 'ER_CON_COUNT_ERROR') {
            console.error('Database has too many connections.');
        }
        if (err.code === 'ER_AUTHENTICATION_PLUGIN_ERROR') {
            console.error('Database authentication failed.');
        }
    }
    if (connection) connection.release();
    return;
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/api/cursos', (req, res) => {
    db.query('SELECT * FROM courses', (err, rows) => {
        if (err) {
            console.error('Error cursos:', err);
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
    db.query(query, [email, password, email], (err, result) => {
        if (err) {
            console.error('Error registro:', err);
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({ error: 'El email ya está registrado' });
            }
            return res.status(500).json({ error: 'Error al registrar usuario: ' + err.message });
        }
        res.status(201).json({ id: result.insertId, email, message: 'Usuario registrado correctamente' });
    });
});

app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    
    if (!email || !password) {
        return res.status(400).json({ error: 'Email y contraseña son obligatorios' });
    }

    db.query('SELECT id, email FROM users WHERE email = ? AND password = ?', [email, password], (err, results) => {
        if (err) {
            console.error('Error login:', err);
            return res.status(500).json({ error: 'Error al verificar credenciales' });
        }
        if (results.length === 0) {
            return res.status(401).json({ error: 'Email o contraseña incorrectos' });
        }
        res.json({ id: results[0].id, email: results[0].email, message: 'Login exitoso' });
    });
});

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});