const sequelize = require('../config/db');
const User = require('./User');
const Teacher = require('./Teacher');

module.exports = {
    sequelize,
    User,
    Teacher
};
