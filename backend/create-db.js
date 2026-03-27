require('dotenv').config();
const mysql = require('mysql2/promise');

async function createDatabase() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || '127.0.0.1',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASS || '',
    });
    
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'study_auth_db'}\`;`);
    console.log(`Database "${process.env.DB_NAME || 'study_auth_db'}" created or already exists.`);
    
    await connection.end();
  } catch (err) {
    console.error('Error creating database:', err.message);
  }
}

createDatabase();
