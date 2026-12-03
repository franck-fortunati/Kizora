import {
    getUsers,
    getAnimes,
    getGenres,
    getArticles,
    saveGenre,
    saveAnime,
    saveArticle,
    changeUser,
    changeGenre,
    changeAnime,
    changeArticle,
    eraseUser,
    eraseGenre,
    eraseAnime,
    eraseArticle
} from '../services/dashboardService.js';

export const dashboardHome = async (req, res, next) => {
    try {
        const users = await getUsers();
        const animes = await getAnimes();
        const genres = await getGenres();
        const articles = await getArticles();

        res.render('dashboard', {
            title: 'Tableau de bord',
            description: 'Le tableau de bord admin pour le site web Kizora',
            page: 'pages/admin/dashboardHome',
            users: users,
            animes: animes,
            genres: genres,
            articles: articles,
            error: null
        });
    } catch (err) {
        return next(err);
    };
};

export const dashboardUsers = async (req, res, next) => {
    try {
        const users = await getUsers();

        res.render('dashboard', {
            title: 'Administration Utilisateurs',
            description: 'La page administration des utilisateurs pour le site web Kizora',
            page: 'pages/admin/dashboardUsers',
            users: users,
            error: null
        });
    } catch (err) {
        return next(err);
    };
};

export const dashboardAnimes = async (req, res, next) => {
    try {
        const animes = await getAnimes();
        const genres = await getGenres();

        res.render('dashboard', {
            title: 'Administration Animés',
            description: 'La page administration des animés pour le site web Kizora',
            page: 'pages/admin/dashboardAnimes',
            animes: animes,
            genres: genres,
            error: null
        });
    } catch (err) {
        return next(err);
    };
};

export const dashboardGenres = async (req, res, next) => {
    try {
        const genres = await getGenres();

        res.render('dashboard', {
            title: 'Administration Genres',
            description: 'La page administration des genres pour le site web Kizora',
            page: 'pages/admin/dashboardGenres',
            genres: genres,
            error: null
        });
    } catch (err) {
        return next(err);
    };
};

export const dashboardActuality = async (req, res, next) => {
    try {
        const articles = await getArticles();

        res.render('dashboard', {
            title: 'Administration Actualités',
            description: 'La page administration des actualités pour le site web Kizora',
            page: 'pages/admin/dashboardActuality',
            articles: articles,
            error: null
        });
    } catch (err) {
        return next(err);
    };
};

export const createGenre = async (req, res, next) => {
    try {
        const data = req.body.name
        await saveGenre(data)

        return res.redirect(303, '/dashboard/genres')
    } catch (err) {
        return next(err);
    };
};

export const createAnime = async (req, res, next) => {
    try {
        const data = req.body;
        const userId = req.session.user.id;
        await saveAnime(data, userId);

        return res.redirect(303, '/dashboard/animes');
    } catch (err) {
        return next(err);
    };
};

export const createArticle = async (req, res, next) => {
    try {
        const userId = req.session.user.id;
        await saveArticle(req.body, userId);
        
        return res.redirect(303, '/dashboard/actuality');
    } catch (err) {
        return next(err);
    };
};

export const modifyUser = async (req, res, next) => {
    try {
        const userId = req.params.id;
        const role = req.body.role;
        await changeUser(userId, role);
        
        return res.redirect(303, '/dashboard/users');
    } catch (err) {
        return next(err);
    };
};

export const modifyGenre = async (req, res, next) => {
    try {
        const data = req.body.name;
        const genreId = req.params.id;
        await changeGenre(data, genreId);

        return res.redirect(303, '/dashboard/genres');
    } catch (err) {
        return next(err);
    };
};

export const modifyAnime = async (req, res, next) => {
    try {
        const data = req.body;
        const animeId = req.params.id;
        await changeAnime(data, animeId);

        return res.redirect(303, '/dashboard/animes');
    } catch (err) {
        return next(err);
    };
};

export const modifyArticle = async (req, res, next) => {
    try {
        const data = req.body;
        const articleId = req.params.id;
        await changeArticle(data, articleId);

        return res.redirect(303, '/dashboard/actuality');
    } catch (err) {
        return next(err);
    };
};

export const deleteUser = async (req, res, next) => {
    try {
        const userId = req.params.id;
        await eraseUser(userId);

        return res.redirect(303, '/dashboard/users');
    } catch (err) {
        return next(err);
    };
};

export const deleteGenre = async (req, res, next) => {
    try {
        const genreId = req.params.id;
        await eraseGenre(genreId);

        return res.redirect(303, '/dashboard/genres');
    } catch (err) {
        return next(err);
    };
};

export const deleteAnime = async (req, res, next) => {
    try {
        const animeId = req.params.id;
        await eraseAnime(animeId);

        return res.redirect(303, '/dashboard/animes');
    } catch (err) {
        return next(err);
    };
};

export const deleteArticle = async (req, res, next) => {
    try {
        const articleId = req.params.id;
        await eraseArticle(articleId);

        return res.redirect(303, '/dashboard/actuality')
    } catch (err) {
        return next(err);
    };
};