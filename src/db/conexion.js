const { Pool } = require('pg');

const pool = new Pool({
  host: 'localhost',
  user: 'postgres',
  password: '12345',
  database: 'gestion_alumnos',
  port: 5432
});

pool.on('connect', () => {
  console.log('🟢 Conectado a PostgreSQL');
});

module.exports = pool;
