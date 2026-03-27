const express = require('express');
const router = express.Router();
const { createTeacherUser, getUsers, getTeachers } = require('../controllers/teacherController');
const auth = require('../middlewares/auth');

router.post('/create', auth, createTeacherUser);
router.get('/users', auth, getUsers);
router.get('/', auth, getTeachers);

module.exports = router;
