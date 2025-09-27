const express = require('express');
const { signup, login } = require('../controllers/authcontroller');
const { signupValidation, loginValidation } = require('../middlewares/signupvalidation'); // ✅ Import middleware

const router = express.Router();

// ✅ Attach validation before controller
router.post('/signup', signupValidation, signup);
router.post('/login', loginValidation, login);

module.exports = router;
