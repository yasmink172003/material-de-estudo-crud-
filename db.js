const { Pool } = require('pg');
let pool;

if (!pool) {
  pool = new Pool({
    user: 'postgres',
    host: '127.0.0.1',
    database: 'agreements_newarrival',
    password: '#Yas200322',
    port: 5432,
    max: 100,
    idleTimeoutMillis: 5000,
    connectionTimeoutMillis: 40000,
    statement_timeout: 20000, // Timeout para execução de queries
  });
}

module.exports = {
    pool
};