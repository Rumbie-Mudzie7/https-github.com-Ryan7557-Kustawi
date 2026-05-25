const { drizzle } = require('drizzle-orm/mysql2');
const mysql = require('mysql2/promise');

// Create a coonection pool
const pool = mysql.createPool({
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: 'password',
    database: 'kustawi',
});