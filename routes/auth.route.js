const express = require('express');
const { signUp, login, getMe, changePassword } = require('../controllers/auth.controller');
const router = express.Router();
const { protect } = require('../middlewares/auth.middleware');
// http://localhost:3000/auth/signup
router.post('/signup', signUp);
// post :http://localhost:3000/auth/login 
router.get('/me', protect, getMe);
router.put('/change-password', protect, changePassword);

router.post('/login', login);
module.exports = router; 