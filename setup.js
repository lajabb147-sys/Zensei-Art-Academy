const mysql = require('mysql2');
const fs = require('fs');
const config = require('./config');

// Conexión sin base de datos para crear mipagina
const connectionWithoutDb = mysql.createConnection({
    host: config.db.host,
    user: config.db.user,
    password: config.db.password
});

connectionWithoutDb.connect((err) => {
    if (err) {
        console.error('Error conectando a MySQL:', err.message);
        process.exit(1);
    }
    console.log('Conectado a MySQL');

    // Leer el archivo SQL
    const sql = fs.readFileSync('./setup.sql', 'utf8');
    
    // Ejecutar cada sentencia SQL
    const statements = sql.split(';').filter(stmt => stmt.trim());
    
    let index = 0;
    const executeNext = () => {
        if (index >= statements.length) {
            console.log('Base de datos configurada correctamente');
            connectionWithoutDb.end();
            return;
        }
        
        const statement = statements[index].trim();
        if (statement) {
            connectionWithoutDb.query(statement, (err) => {
                if (err) {
                    console.error('Error:', err.message);
                } else {
                    console.log('Ejecutado:', statement.substring(0, 50) + '...');
                }
                index++;
                executeNext();
            });
        } else {
            index++;
            executeNext();
        }
    };
    
    executeNext();
});
