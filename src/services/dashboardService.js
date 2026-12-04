import AppError from '../utils/AppError.js';

import {
    findAllUsers,
    findAllAnimes,
    findAllAnimeGenres,
    findAllGenres,
    findAllArticles,
    findUserById,
    findGenreByName,
    findAnimeByName,
    findGenreById,
    findAnimeById,
    findArticleById,
    findDuplicateAnime,
    findGenresByAnimeId,
    addGenre,
    addAnime,
    addArticle,
    editUser,
    editGenre,
    editAnime,
    editArticle,
    removeUser,
    removeGenre,
    removeAnime,
    removeArticle,
    invalidateUserSessions
} from '../models/dashboardModel.js';

export const getUsers = async () => {
    const findUsers = await findAllUsers();
    return findUsers;
};

export const getAnimes = async () => {
    const findAnimes = await findAllAnimes();
    const findAssociations = await findAllAnimeGenres();

    const animes = findAnimes.map(anime => ({
        ...anime,
        genreIds: findAssociations
        .filter((association) => {
            association.anime_id
        })
        .map((association) => {
            association.genre_id
        })
    }));

    return animes;
};

export const getAnimeById = async (animeId) => {
    const animeIdNumber = Number(animeId);

    if (!Number.isSafeInteger(animeIdNumber) || animeIdNumber <= 0) {
        throw new AppError('Identifiant invalide.', 400);
    };

    const anime = await findAnimeById(animeIdNumber);

    if (!anime) {
        throw new AppError('Animé introuvable.', 404);
    };

    const genres = await findGenresByAnimeId(animeIdNumber);

    return {
        ...anime,
        genres: genres
    };
};

export const getGenres = async () => {
    const findGenres = await findAllGenres();
    return findGenres;
};

export const getArticles = async () => {
    const findArticles = await findAllArticles();
    return findArticles;
};

export const getArticleById = async (articleId) => {
    const articleIdNumber = Number(articleId);

    if (!Number.isSafeInteger(articleIdNumber) || articleIdNumber <= 0) {
        throw new AppError('Identifiant invalide.', 400);
    };

    const article = await findArticleById(articleIdNumber);

    if (!article) {
        throw new AppError('Article introuvable.', 404);
    };

    return article;
};

export const saveGenre = async (data) => {

    if (typeof data !== "string") {
        throw new AppError('Le nom du genre doit être une chaîne de caractères.', 400)
    };

    const cleanData = data.trim()
    
    if (cleanData === "") {
        throw new AppError('Le nom du genre est obligatoire.', 400);
    };

    if (cleanData.length > 255) {
        throw new AppError('La longueur maximale est de 255 caractères.', 400);
    };

    const findGenre = await findGenreByName(cleanData);

    if (findGenre) {
        throw new AppError('Le genre existe déjà.', 409)
    };

    const add = await addGenre(cleanData);
    return add;

};

export const saveAnime = async (data) => {
    if (!data || Object.keys(data).length === 0) {
        throw new AppError('Au moins un champ est obligatoire.', 400);
    };

    const cleanData = {...data};

    for (const key in cleanData) {
        if (typeof cleanData[key] === 'string') {
            cleanData[key] = cleanData[key].trim();
        };
    };

    if (typeof cleanData.title !== 'string' || cleanData.title === '') {
        throw new AppError('Le titre est obligatoire.', 400);
    };

    if (typeof cleanData.status !== 'string' || cleanData.status === '') {
        throw new AppError('Le statut est obligatoire.', 400);
    };

    const genreIds = cleanData.genreIds;
    let genreArray;

    if (genreIds === undefined) {
        genreArray = [];
    } else if (Array.isArray(genreIds)) {
        genreArray = genreIds;
    } else {
        genreArray = [genreIds];
    };

    if (!genreArray.every(id => typeof id === 'string' || typeof id === 'number')) {
        throw new AppError('Les identifiants des genres sont invalides.', 400);
    };

    genreArray = genreArray.map(id => Number(id));

    if (!genreArray.every(id => Number.isSafeInteger(id) && id > 0)) {
        throw new AppError('Les identifiants des genres doivent être des entiers positifs.', 400);
    };

    genreArray = [...new Set(genreArray)];

    for (const genreId of genreArray) {
        const findGenre = await findGenreById(genreId);

        if (!findGenre) {
            throw new AppError('Un des genres sélectionnés est introuvable.', 400);
        };
    };

    const findAnime = await findAnimeByName(cleanData.title, cleanData.japanese_title || null)

    if (findAnime) {
        throw new AppError('L\'anime existe déjà.', 409);
    };

    let episodeCount = null;

    if (cleanData.episode_count !== undefined && cleanData.episode_count !== null && cleanData.episode_count !== '') {
        episodeCount = Number(cleanData.episode_count);

        if (!Number.isInteger(episodeCount) || episodeCount < 0) {
            throw new AppError('Le nombre d\'épisodes doit être un entier positif ou nul.', 400);
        };
    };

    const animeData = {
        title: cleanData.title,
        japanese_title: cleanData.japanese_title || null,
        synopsis: cleanData.synopsis || null,
        start_date: cleanData.start_date || null,
        end_date: cleanData.end_date || null,
        status: cleanData.status,
        cover: cleanData.cover || null,
        episode_count: episodeCount,
    };

    const add = await addAnime(animeData, genreArray);
    return add;
};

export const saveArticle = async (data, userId) => {
    if (!data || Object.keys(data).length === 0) {
        throw new AppError('Au moins un champ est obligatoire.', 400);
    };

    if (!Number.isSafeInteger(userId) || userId <= 0) {
        throw new AppError('Identifiant utilisateur invalide.', 400);
    };

    const cleanData = {...data};

    for (const key in cleanData) {
        if (typeof cleanData[key] === 'string') {
            cleanData[key] = cleanData[key].trim();
        };
    };

    if (typeof cleanData.title !== 'string' || cleanData.title === '') {
        throw new AppError('Le titre est obligatoire.', 400);
    };

    if (typeof cleanData.content !== 'string' || cleanData.content === '') {
        throw new AppError('Le contenu est obligatoire.', 400);
    };

    const articleData = {
        title: cleanData.title,
        content: cleanData.content,
        cover: cleanData.cover || null,
        user_id: userId
    };
    
    const add = await addArticle(articleData)
};

export const changeUser = async (userId, role) => {
    const userIdNumber = Number(userId)

    if (!Number.isInteger(userIdNumber) || userIdNumber <= 0) {
        throw new AppError('L\'identifiant utilisateur doit être un entier positif.', 400);
    };

    if (role !== 'user' && role !== 'editor') {
        throw new AppError('role incorrect.', 400);
    };

    const findUser = await findUserById(userIdNumber);

    if (!findUser) {
        throw new AppError('Utilisateur introuvable.', 404);
    };

    if (findUser.role === 'admin') {
        throw new AppError('L\'utilisateur est administrateur, interdiction de changer son rôle.', 403);
    };

    if (findUser.role === role) {
        return null;
    };

    const changeRole = await editUser(userIdNumber, role);
    await invalidateUserSessions(userIdNumber);
    return changeRole;
};

export const changeGenre = async (data, genreId) => {
    if (typeof data !== "string") {
        throw new AppError('Le nom du genre doit être une chaîne de caractères.', 400);
    };

    const cleanData = data.trim();

    if (cleanData === "") {
        throw new AppError('Le nom du genre est obligatoire.', 400);
    };

    if (cleanData.length > 255) {
        throw new AppError('La longueur maximale est de 255 caractères.', 400);
    };

    const genreIdNumber = Number(genreId);

    if (!Number.isInteger(genreIdNumber) || genreIdNumber <= 0) {
        throw new AppError('L\'identifiant genre doit être un entier positif.', 400);
    };

    const findGenre = await findGenreById(genreIdNumber);

    if (!findGenre) {
        throw new AppError('Genre introuvable.', 404);
    };

    if (findGenre.name === cleanData) {
        return null;
    };

    const existingGenre = await findGenreByName(cleanData);

    if (existingGenre && existingGenre.id !== genreIdNumber) {
        throw new AppError('Le genre existe déjà.', 409);
    };

    const change = await editGenre(cleanData, genreIdNumber);
    return change;
};

export const changeAnime = async (data, animeId) => {
    if (!data || Object.keys(data).length === 0) {
        throw new AppError('Au moins un champ est obligatoire.', 400);
    };

    const cleanData = {...data};

    for (const key in cleanData) {
        if (typeof cleanData[key] === 'string') {
            cleanData[key] = cleanData[key].trim();
        };
    };

    if (typeof cleanData.title !== 'string' || cleanData.title === '') {
        throw new AppError('Le titre est obligatoire.', 400);
    };

    if (typeof cleanData.status !== 'string' || cleanData.status === '') {
        throw new AppError('Le statut est obligatoire.', 400);
    };

    const genreIds = cleanData.genreIds;
    let genreArray;

    if (genreIds === undefined) {
        genreArray = [];
    } else if (Array.isArray(genreIds)) {
        genreArray = genreIds;
    } else {
        genreArray = [genreIds];
    };

    if (!genreArray.every(id => typeof id === 'string' || typeof id === 'number')) {
        throw new AppError('Les identifiants des genres sont invalides.', 400);
    };

    genreArray = genreArray.map(id => Number(id));

    if (!genreArray.every(id => Number.isSafeInteger(id) && id > 0)) {
        throw new AppError('Les identifiants des genres doivent être des entiers positifs.', 400);
    };

    genreArray = [...new Set(genreArray)];

    for (const genreId of genreArray) {
        const findGenre = await findGenreById(genreId);

        if (!findGenre) {
            throw new AppError('Un des genres sélectionnés est introuvable.', 400);
        };
    };

    const animeIdNumber = Number(animeId);

    if (!Number.isInteger(animeIdNumber) || animeIdNumber <= 0) {
        throw new AppError('L\'identifiant anime doit être un entier positif.', 400);
    };

    const findAnime = await findAnimeById(animeIdNumber);

    if (!findAnime) {
        throw new AppError('Anime introuvable.', 404)
    };

    const existingAnime = await findDuplicateAnime(cleanData.title, cleanData.japanese_title || null, animeIdNumber);

    if (existingAnime) {
        throw new AppError('L\'anime existe déjà.', 409);
    };

    let episodeCount = null;

    if (cleanData.episode_count !== undefined && cleanData.episode_count !== null && cleanData.episode_count !== '') {
        episodeCount = Number(cleanData.episode_count);

        if (!Number.isInteger(episodeCount) || episodeCount < 0) {
            throw new AppError('Le nombre d\'épisodes doit être un entier positif ou nul.', 400);
        };
    };

    const updatedData = {
        title: cleanData.title,
        japanese_title: cleanData.japanese_title || null,
        synopsis: cleanData.synopsis || null,
        start_date: cleanData.start_date || null,
        end_date: cleanData.end_date || null,
        status: cleanData.status,
        cover: cleanData.cover || null,
        episode_count: episodeCount,
    };

    const change = await editAnime(updatedData, animeIdNumber, genreArray);
    return change;
};

export const changeArticle = async (data, articleId) => {
    const articleIdNumber = Number(articleId);

    if (!Number.isSafeInteger(articleIdNumber) || articleIdNumber <= 0) {
        throw new AppError('Identifiant invalide.', 400);
    };

    if (!data || Object.keys(data).length === 0) {
        throw new AppError('Au moins un champ est obligatoire.', 400);
    };

    const cleanData = {...data};

    for (const key in cleanData) {
        if (typeof cleanData[key] === 'string') {
            cleanData[key] = cleanData[key].trim();
        };
    };

    if (typeof cleanData.title !== 'string' || cleanData.title === '') {
        throw new AppError('Le titre est obligatoire.', 400);
    };

    if (typeof cleanData.content !== 'string' || cleanData.content === '') {
        throw new AppError('Le contenu est obligatoire.', 400);
    };

    const findArticle = await findArticleById(articleIdNumber);

    if (!findArticle) {
        throw new AppError('Article introuvable.', 404);
    };

    if (findArticle.title === cleanData.title && findArticle.content === cleanData.content && findArticle.cover === (cleanData.cover || null)) {
        return null;
    };
    
    const articleData = {
        title: cleanData.title,
        content: cleanData.content,
        cover: cleanData.cover || null
    };

    return await editArticle(articleData, articleIdNumber);
};

export const eraseUser = async (userId) => {
    const userIdNumber = Number(userId)

    if (!Number.isInteger(userIdNumber) || userIdNumber <= 0) {
        throw new AppError('L\'identifiant utilisateur doit être un entier positif.', 400);
    };

    const findUser = await findUserById(userIdNumber);

    if (!findUser) {
        throw new AppError('Utilisateur introuvable.', 404);
    };

    if (findUser.role === 'admin') {
        throw new AppError('L\'utilisateur est administrateur, interdiction de changer son rôle.', 403);
    };

    const del = await removeUser(userIdNumber);
    await invalidateUserSessions(userIdNumber);
    return del;
};

export const eraseGenre = async (genreId) => {
    const genreIdNumber = Number(genreId);

    if (!Number.isInteger(genreIdNumber) || genreIdNumber <= 0) {
        throw new AppError('L\'identifiant genre doit être un entier positif.', 400);
    };

    const findGenre = await findGenreById(genreIdNumber);

    if (!findGenre) {
        throw new AppError('Genre introuvable.', 404);
    };

    const del = await removeGenre(genreIdNumber);
    return del;
};

export const eraseAnime = async (animeId) => {
    const animeIdNumber = Number(animeId);

    if (!Number.isInteger(animeIdNumber) || animeIdNumber <= 0) {
        throw new AppError('L\'identifiant anime doit être un entier positif.', 400);
    };

    const findAnime = await findAnimeById(animeIdNumber);

    if (!findAnime) {
        throw new AppError('Anime introuvable.', 404);
    };

    const del = await removeAnime(animeIdNumber);
    return del;
};

export const eraseArticle = async (articleId) => {
    const articleIdNumber = Number(articleId);

    if (!Number.isSafeInteger(articleIdNumber) || articleIdNumber <= 0) {
        throw new AppError('Identifiant invalide.', 400);
    };

    const findArticle = await findArticleById(articleIdNumber);

    if (!findArticle) {
        throw new AppError('Article introuvable.', 404);
    };

    return await removeArticle(articleIdNumber);
};