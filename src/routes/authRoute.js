import express from 'express';
import { registerValidation, loginValidation } from '../middlewares/validationMiddleware.js';
import { isAuthenticated, isGuest } from '../middlewares/authMiddleware.js';
import { loginLimiter, registerLimiter } from '../middlewares/rateLimitMiddleware.js';

import {
    registerForm,
    loginForm,
    register,
    login,
    logout
} from '../controllers/authController.js'

const router = express.Router();

router.get('/register', isGuest, registerForm);
router.get('/login', isGuest, loginForm);

router.post('/register', isGuest, registerLimiter, registerValidation, register);
router.post('/login', isGuest, loginLimiter, loginValidation, login);
router.post('/logout', isAuthenticated, logout);

export default router;