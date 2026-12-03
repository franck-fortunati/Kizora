import express from "express";
import { isAdmin, isEditorOrAdmin } from "../middlewares/authMiddleware.js";

import {
    dashboardHome,
    dashboardUsers,
    dashboardAnimes,
    dashboardGenres,
    dashboardActuality,
    createGenre,
    createAnime,
    createArticle,
    modifyUser,
    modifyGenre,
    modifyAnime,
    modifyArticle,
    deleteUser,
    deleteGenre,
    deleteAnime,
    deleteArticle
} from '../controllers/dashboardController.js';

const router = express.Router();

router.get('/', isAdmin, dashboardHome);
router.get('/users', isAdmin, dashboardUsers);
router.get('/animes', isAdmin, dashboardAnimes);
router.get('/genres', isAdmin, dashboardGenres);
router.get('/actuality', isEditorOrAdmin, dashboardActuality);

router.post('/genres', isAdmin, createGenre);
router.post('/animes', isAdmin, createAnime);
router.post('/actuality', isEditorOrAdmin, createArticle);

router.put('/users/:id/role', isAdmin, modifyUser);
router.put('/genres/:id', isAdmin, modifyGenre);
router.put('/animes/:id', isAdmin, modifyAnime);
router.put('/actuality/:id', isEditorOrAdmin, modifyArticle);

router.delete('/users/:id', isAdmin, deleteUser);
router.delete('/genres/:id', isAdmin, deleteGenre);
router.delete('/animes/:id', isAdmin, deleteAnime);
router.delete('/actuality/:id', isEditorOrAdmin, deleteArticle);

export default router;