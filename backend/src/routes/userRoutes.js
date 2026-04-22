const express = require('express');
const router = express.Router();
const UserController = require('../controllers/UserController');

router.post('/', UserController.criar);
router.get('/', UserController.listar);
router.post('/login', UserController.login);

module.exports = router;