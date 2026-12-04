import { getArticles, getArticleById } from '../services/dashboardService.js';
import { paginate } from '../utils/pagination.js';

export const allArticles = async (req, res, next) => {
    try {
        const articles = await getArticles();
        const pagination = paginate(articles, req.query.page, 6);

        res.render('layout', {
            title: 'Actualités',
            description: 'Découvrez les dernières actualités de la culture japonaise sur Kizora.',
            page: 'pages/actuality',
            articles: pagination.items,
            pagination: pagination,
            error: null
        });
    } catch (err) {
        return next(err);
    };
};

export const articleDetails = async (req, res, next) => {
    try {
        const articleId = req.params.id;
        const article = await getArticleById(articleId);

        res.render('layout', {
            title: article.title,
            description: article.content.slice(0, 160),
            page: 'pages/articleDetails',
            article: article,
            error: null
        });
    } catch (err) {
        return next(err);
    };
};