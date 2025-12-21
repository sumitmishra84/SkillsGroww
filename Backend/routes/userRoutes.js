const express = require('express');
const { createUser, getAllUsers, generateOTP } = require('../controllers/userController');

const router = express.Router();

// POST - Create User
router.post('/create', createUser);

// GET - Get All Users
router.get('/', getAllUsers);

// POST - Generate OTP
router.post('/generate-otp', generateOTP);

module.exports = router;
