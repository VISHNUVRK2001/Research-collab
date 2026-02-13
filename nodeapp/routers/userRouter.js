const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');



router.post('/signup', userController.addUser);
router.post('/login', userController.getUserByEmailAndPassword);

module.exports = router;