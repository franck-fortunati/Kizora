import { body } from 'express-validator';

export const registerValidation = [
    body('pseudo')
        .isString()
        .withMessage('Le pseudo doit être une chaîne de caractères.')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('Le pseudo est obligatoire.')
        .bail()
        .isLength({ min: 3, max: 30 })
        .withMessage('Le pseudo doit contenir entre 3 et 30 caractères.'),

    body('email')
        .isString()
        .withMessage("L'adresse e-mail doit être une chaîne de caractères.")
        .bail()
        .trim()
        .notEmpty()
        .withMessage("L'adresse e-mail est obligatoire.")
        .bail()
        .isEmail()
        .withMessage("L'adresse e-mail est invalide.")
        .bail()
        .isLength({ max: 255 })
        .withMessage("L'adresse e-mail ne doit pas dépasser 255 caractères."),

    body('password')
        .isString()
        .withMessage('Le mot de passe doit être une chaîne de caractères.')
        .bail()
        .notEmpty()
        .withMessage('Le mot de passe est obligatoire.')
        .bail()
        .isLength({ min: 6 })
        .withMessage('Le mot de passe doit contenir au moins 6 caractères.'),

    body('confirmPassword')
        .isString()
        .withMessage('La confirmation doit être une chaîne de caractères.')
        .bail()
        .notEmpty()
        .withMessage('La confirmation du mot de passe est obligatoire.')
];

export const loginValidation = [
    body('email')
        .isString()
        .withMessage("L'adresse e-mail doit être une chaîne de caractères.")
        .bail()
        .trim()
        .notEmpty()
        .withMessage("L'adresse e-mail est obligatoire.")
        .bail()
        .isEmail()
        .withMessage("L'adresse e-mail est invalide.")
        .bail()
        .isLength({ max: 255 })
        .withMessage("L'adresse e-mail ne doit pas dépasser 255 caractères."),

    body('password')
        .isString()
        .withMessage('Le mot de passe doit être une chaîne de caractères.')
        .bail()
        .notEmpty()
        .withMessage('Le mot de passe est obligatoire.')
];