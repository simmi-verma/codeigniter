const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');

const Teacher = sequelize.define('teacher', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: User,
            key: 'id'
        }
    },
    university_name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    gender: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    year_joined: {
        type: DataTypes.INTEGER,
        allowNull: false,
    }
}, {
    tableName: 'teachers',
    timestamps: false
});

User.hasOne(Teacher, { foreignKey: 'user_id', onDelete: 'CASCADE' });
Teacher.belongsTo(User, { foreignKey: 'user_id' });

module.exports = Teacher;
