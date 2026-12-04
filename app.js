import express from 'express';
import session from './src/config/session.js';
import helmet from 'helmet';
import methodOverride from 'method-override';
import authRoute from './src/routes/authRoute.js';
import dashboardRoute from './src/routes/dashboardRoute.js';
import animeRoute from './src/routes/animeRoute.js';
import actualityRoute from './src/routes/actualityRoute.js';
import { notFound, errorHandler } from './src/middlewares/errorMiddleware.js';
import { generateToken, csrfSynchronisedProtection } from './src/middlewares/csrfMiddleware.js';
import { getArticles } from './src/services/dashboardService.js';

const app = express();

app.use(helmet({
    strictTransportSecurity: process.env.NODE_ENV === 'production',
    contentSecurityPolicy: {
        directives: {
            'img-src': ["'self'", "data:", "https:"],
            'upgrade-insecure-requests':
                process.env.NODE_ENV === 'production' ? [] : null
        }
    }
}));

app.use(express.json());
app.use(express.static('public'));
app.use(express.urlencoded({extended: false}));

app.use(methodOverride((req) => {
    const method = req.body?._method;

    if (method === 'PUT' || method === 'DELETE') {
        delete req.body._method;
        return method;
    };
}, {
    methods: ['POST']
}));

app.use(session);

app.use(csrfSynchronisedProtection);

app.use((req, res, next) => {
    res.locals.csrfToken = generateToken(req);
    res.locals.user = req.session?.user || null;
    res.locals.currentPath = req.path;
    next();
});

app.set('view engine', 'ejs');
app.set('views', './src/views');

app.get('/', async (req, res, next) => {
    try {
        const articles = await getArticles();

        res.render('layout', {
            title: 'Accueil',
            description: 'Découvrez les animés et les actualités de la culture japonaise.',
            page: 'pages/index',
            articles: articles,
            error: null
        });
    } catch (err) {
        return next(err);
    };
});

app.get('/contact', (req, res, next) => {
    try {
        res.render('layout', {
            title: 'Contact',
            description: 'Contactez Kizora pour toutes vos questions, suggestions ou signalements.',
            page: 'pages/contact',
            contactEmail: process.env.CONTACT_EMAIL || null,
            error: null
        });
    } catch (err) {
        return next(err);
    };
});

app.get('/mentions-legales', (req, res, next) => {
    try {
        res.render('layout', {
            title: 'Mentions légales',
            description: 'Consultez les mentions légales du site Kizora.',
            page: 'pages/mentionsLegales',
            error: null
        });
    } catch (err) {
        return next(err);
    };
});

app.get('/confidentialite', (req, res, next) => {
    try {
        res.render('layout', {
            title: 'Politique de confidentialité',
            description: 'Découvrez comment Kizora traite vos données personnelles.',
            page: 'pages/confidentialite',
            error: null
        });
    } catch (err) {
        return next(err);
    };
});

app.get('/cookies', (req, res, next) => {
    try {
        res.render('layout', {
            title: 'Gestion des cookies',
            description: 'Découvrez les cookies utilisés sur Kizora.',
            page: 'pages/cookies',
            error: null
        });
    } catch (err) {
        return next(err);
    };
});

app.use('/auth', authRoute);
app.use('/dashboard', dashboardRoute)
app.use('/animes', animeRoute);
app.use('/actuality', actualityRoute);
app.use(notFound);
app.use(errorHandler);

app.listen(process.env.PORT || 8080, () => {
  console.log(`Le serveur à démarré sur le port ${process.env.PORT || 8080} à l'adresse suivante : http://localhost:${process.env.PORT || 8080}/`);
});