import { getAnimes, getAnimeById } from '../services/dashboardService.js';
import { paginate } from '../utils/pagination.js';


export const allAnimes = async (req, res, next) => {
    try {
        const animes = await getAnimes();
        const pagination = paginate(animes, req.query.page, 8);

        res.render('layout', {
            title: 'Catalogue des animés',
            description: 'Découvrez le catalogue des animés japonais sur Kizora.',
            page: 'pages/animes',
            animes: pagination.items,
            pagination: pagination,
            error: null
        });
    } catch (err) {
        return next(err);
    };
};

export const animeDetails = async (req, res, next) => {
    try {
        const animeId = req.params.id;
        const anime = await getAnimeById(animeId);

        res.render('layout', {
            title: anime.title,
            description: anime.synopsis || 'Découvrez cet animé sur Kizora.',
            page: 'pages/animeDetails',
            anime: anime,
            error: null
        });
    } catch (err) {
        return next(err);
    };
};