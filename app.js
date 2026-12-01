import express from 'express';
import session from './src/config/session.js';
import helmet from 'helmet';
import authRoute from './src/routes/authRoute.js';
import { notFound, errorHandler } from './src/middlewares/errorMiddleware.js';
import { generateToken, csrfSynchronisedProtection } from './src/middlewares/csrfMiddleware.js';

const app = express();

app.use(helmet({
    strictTransportSecurity: process.env.NODE_ENV === 'production',
    contentSecurityPolicy: {
        directives: {
            'upgrade-insecure-requests':
                process.env.NODE_ENV === 'production' ? [] : null
        }
    }
}));

app.use(express.json());
app.use(express.static('public'));
app.use(express.urlencoded({extended: false}));
app.use(session);

app.use(csrfSynchronisedProtection);

app.use((req, res, next) => {
    res.locals.csrfToken = generateToken(req);
    res.locals.user = req.session?.user || null;
    next();
});

app.set('view engine', 'ejs');
app.set('views', './src/views');

app.get('/', (req, res, next) => {
    try {
        res.render('layout', {
            title: 'Accueil',
            description: 'Découvrez les animés et les actualités de la culture japonaise.',
            page: 'pages/accueil',
            error: null
        });
    } catch (err) {
        return next(err);
    };
});

app.use('/auth', authRoute);
app.use(notFound);
app.use(errorHandler);

app.listen(process.env.PORT || 8080, () => {
  console.log(`Le serveur à démarré sur le port ${process.env.PORT || 8080} à l'adresse suivante : http://localhost:${process.env.PORT || 8080}/`);
});