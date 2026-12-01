import { validationResult } from 'express-validator';
import AppError from '../utils/AppError.js';

import {
    createUser,
    verificationLogin
} from '../services/authService.js'

export const registerForm = (req, res, next) => {
    try {
        res.render('layout', {
            title: 'Inscription',
            description: 'La page inscription pour le site web Kizora',
            page: 'pages/register',
            error: null
        });
    } catch (err) {
        return next(err);
    };
};

export const loginForm = (req, res, next) => {
    try {
        const confirmMessage = req.session.success || null;

        delete req.session.success;

        res.render('layout', {
            title: 'Connexion',
            description: 'La page connexion pour le site web Kizora',
            page: 'pages/login',
            message: confirmMessage,
            error: null
        });
    } catch (err) {
        return next(err);
    };
};

export const register = async (req, res, next) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            const message = errors.array()[0].msg;
            return res.status(400).render('layout', {
                title: 'Inscription',
                description: 'La page inscription pour le site web Kizora',
                page: 'pages/register',
                error: message
            });
        };

        const data = req.body;
        await createUser(data);

        req.session.success = "Inscription réussie ! Bienvenue parmi nous, vous pouvez désormais vous connecter.";

        req.session.save((err) => {
            if (err) {
                return next(err);
            };

            return res.redirect('/auth/login');
        });
    } catch (err) {
        if (err instanceof AppError && (err.status === 400 || err.status === 409)) {
            return res.status(err.status).render('layout', {
                title: 'Inscription',
                description: 'La page inscription pour le site web Kizora',
                page: 'pages/register',
                error: err.message
            });
        };

        return next(err);
    };
};

export const login = async (req, res, next) => {
    try {

        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            const message = errors.array()[0].msg
            return res.status(400).render('layout', {
                title: 'Connexion',
                description: 'La page connexion pour le site web Kizora',
                page: 'pages/login',
                message: null,
                error: message
            });
        };

        const data = req.body;
        const user = await verificationLogin(data);

        req.session.regenerate((err) => {
            if (err) {
                return next(err);
            };

            req.session.user = {
                id: user.id,
                pseudo: user.pseudo,
                email: user.email,
                role: user.role
            };

            req.session.save((err) => {
                if (err) {
                    return next(err);
                };

                return res.redirect('/');
            });
        });
    } catch (err) {
        if (err instanceof AppError && (err.status === 400 || err.status === 401)) {
            return res.status(err.status).render('layout', {
                title: 'Connexion',
                description: 'La page connexion pour le site web Kizora',
                page: 'pages/login',
                message: null,
                error: err.message
            });
        };

        return next(err);
    };
};

export const logout = (req, res, next) => {
    try {
        req.session.destroy((err) => {
            if (err) {
                return next(err);
            };

            res.clearCookie('kizora.sid', {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                path: '/'
            });

            return res.redirect('/');
        });
    } catch (err) {
        return next(err);
    };
};