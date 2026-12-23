const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.get('/', authController.renderLogin);
router.post('/login', authController.login);

router.get('/register', authController.renderRegister);
router.post('/register', authController.register);

module.exports = router;