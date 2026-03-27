const { User, Teacher, sequelize } = require('../models');
const bcrypt = require('bcrypt');

exports.createTeacherUser = async (req, res) => {
    const t = await sequelize.transaction();
    try {
        const { email, first_name, last_name, password, university_name, gender, year_joined } = req.body;

        const existingUser = await User.findOne({ where: { email }, transaction: t });
        if (existingUser) {
            await t.rollback();
            return res.status(400).json({ message: 'User already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        
        const newUser = await User.create({
            email,
            first_name,
            last_name,
            password: hashedPassword
        }, { transaction: t });

        const newTeacher = await Teacher.create({
            user_id: newUser.id,
            university_name,
            gender,
            year_joined
        }, { transaction: t });

        await t.commit();
        res.status(201).json({ message: 'Teacher created successfully', user: newUser, teacher: newTeacher });
    } catch (err) {
        await t.rollback();
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getUsers = async (req, res) => {
    try {
        const users = await User.findAll({ attributes: { exclude: ['password'] } });
        res.json(users);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getTeachers = async (req, res) => {
    try {
        const teachers = await Teacher.findAll({ include: [{ model: User, attributes: ['first_name', 'last_name', 'email'] }] });
        res.json(teachers);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};
