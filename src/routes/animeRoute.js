import express from "express";

import {
    allAnimes,
    animeDetails
} from '../controllers/animeController.js';

const router = express.Router();

router.get('/', allAnimes);
router.get('/:id', animeDetails);

export default router;