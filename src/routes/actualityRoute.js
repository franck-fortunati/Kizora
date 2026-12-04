import express from "express";

import { allArticles, articleDetails } from '../controllers/actualityController.js'

const router = express.Router();

router.get('/', allArticles);
router.get('/:id', articleDetails);

export default router;