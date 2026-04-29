const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/auth');

router.post('/register', authController.registerUser);
router.post('/login', authController.loginUser);
router.post('/admin-login', authController.adminLogin);
router.get('/me', authMiddleware, authController.getUserProfile);

module.exports = router;
