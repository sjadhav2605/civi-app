const express = require('express');
const { register, login, getProfile, changePassword } = require('../controllers/auth.controller');
const { protect } = require('../middleware/auth');
const { loginValidator, registerValidator, changePasswordValidator, validate } = require('../validators/auth.validator');

const router = express.Router();

router.post('/register', registerValidator, validate, register);
router.post('/login', loginValidator, validate, login);
router.get('/profile', protect, getProfile);
router.put('/change-password', protect, changePasswordValidator, validate, changePassword);

module.exports = router;
