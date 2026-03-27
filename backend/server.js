require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const sequelize = require('./config/db');
const mysql = require('mysql2/promise');

mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || ''
}).then(connection => {
    return connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'study_auth_db'}\`;`)
        .then(() => connection.end());
}).then(() => {
    return sequelize.sync({ alter: true });
}).then(() => {
    console.log('Database synced');
}).catch(err => {
    console.error('Database connection/sync error:', err);
});

const authRoutes = require('./routes/authRoutes');
const teacherRoutes = require('./routes/teacherRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/teacher', teacherRoutes);

app.get('/', (req, res) => {
    res.send('API is running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
