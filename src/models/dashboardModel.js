import db from "../config/db.js";

export const findAllUsers = async () => {
    const [result] = await db.query('SELECT id, pseudo, email, role, created_at FROM users ORDER BY created_at DESC');
    return result;
};

export const findAllAnimes = async () => {
    const [result] = await db.query('SELECT * FROM animes');
    return result;
};

export const findAllAnimeGenres = async () => {
    const [result] = await db.query('SELECT * FROM animes_genres');
    return result;
}

export const findAllGenres = async () => {
    const [result] = await db.query('SELECT * FROM genres ORDER BY id ASC');
    return result;
};

export const findAllArticles = async () => {
    const [result] = await db.query(`SELECT articles.*, users.pseudo FROM articles LEFT JOIN users ON articles.user_id = users.id ORDER BY articles.created_at DESC, articles.id DESC`);
    return result;
};

export const findGenreByName = async (cleanData) => {
    const [result] = await db.query('SELECT id, name FROM genres WHERE name = ?', [cleanData]);
    return result[0];
};

export const findAnimeByName = async (title, japanese_title) => {
    const [result] = await db.query('SELECT id, title, japanese_title FROM animes WHERE title = ? OR japanese_title = ?', [title, japanese_title]);
    return result[0];
};

export const findUserById = async (userId) => {
    const [result] = await db.query('SELECT id, role FROM users WHERE id = ?', [userId]);
    return result[0];
};

export const findGenreById = async (genreId) => {
    const [result] = await db.query('SELECT id, name FROM genres WHERE id = ?', [genreId]);
    return result[0];
};

export const findAnimeById = async (animeId) => {
    const [result] = await db.query('SELECT * FROM animes WHERE id = ?', [animeId]);
    return result[0];
};

export const findArticleById = async (articleId) => {
    const [result] = await db.query(`SELECT articles.*, users.pseudo FROM articles LEFT JOIN users ON articles.user_id = users.id WHERE articles.id = ?`, [articleId]);
    return result[0];
};

export const findDuplicateAnime = async (title, japanese_title, animeId) => {
    const [result] = await db.query('SELECT id FROM animes WHERE (title = ? OR japanese_title = ?) AND id <> ?', [title, japanese_title, animeId])
    return result[0]
};

export const findGenresByAnimeId = async (animeId) => {
    const [result] = await db.query(`SELECT genres.* FROM genres INNER JOIN animes_genres ON genres.id = animes_genres.genre_id WHERE animes_genres.anime_id = ? ORDER BY genres.id ASC`, [animeId]);
    return result;
};

export const addGenre = async (cleanData) => {
    const [result] = await db.query('INSERT INTO genres (name) VALUES (?)', [cleanData]);
    return result;
};

export const addAnime = async (animeData, genreArray) => {
    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        const [result] = await connection.query('INSERT INTO animes SET ?', [animeData]);
        const animeId = result.insertId;

        for (const genreId of genreArray) {
            await connection.query('INSERT INTO animes_genres (anime_id, genre_id) VALUES (?, ?)', [animeId, genreId]);
        };

        await connection.commit();
        return result;
    } catch (err) {
        await connection.rollback();
        throw err;
    } finally {
        connection.release();
    };
};

export const addArticle = async (articleData) => {
    const [result] = await db.query('INSERT INTO articles SET ?', [articleData]);
    return result;
};

export const editUser = async (userId, role) => {
    const [result] = await db.query('UPDATE users SET role = ? WHERE id = ? AND role <> "admin"', [role, userId])
    return result;
};

export const editGenre = async (cleanData, genreId) => {
    const [result] = await db.query('UPDATE genres SET name = ? WHERE id = ?', [cleanData, genreId])
    return result;
};

export const editAnime = async (updatedData, animeId, genreArray) => {
    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        const [result] = await connection.query('UPDATE animes SET ? WHERE id = ?', [updatedData, animeId]);

        await connection.query('DELETE FROM animes_genres WHERE anime_id = ?',[animeId]);

        for (const genreId of genreArray) {
            await connection.query('INSERT INTO animes_genres (anime_id, genre_id) VALUES (?, ?)', [animeId, genreId]);
        };

        await connection.commit();
        return result;
    } catch (err) {
        await connection.rollback();
        throw err;
    } finally {
        connection.release();
    };
};

export const editArticle = async (articleData, articleId) => {
    const [result] = await db.query('UPDATE articles SET ? WHERE id = ?', [articleData, articleId]);
    return result;
};

export const invalidateUserSessions = async (userId) => {
    const [result] = await db.query('DELETE FROM sessions WHERE JSON_EXTRACT(data, "$.user.id") = ?', [userId]);
    return result;
};

export const removeUser = async (userId) => {
    const [result] = await db.query('DELETE FROM users WHERE id = ? AND role <> "admin"', [userId]);
    return result;
};

export const removeGenre = async (genreId) => {
    const [result] = await db.query('DELETE FROM genres WHERE id = ?', [genreId]);
    return result;
};

export const removeAnime = async (animeId) => {
    const [result] = await db.query('DELETE FROM animes WHERE id = ?', [animeId]);
    return result;
};

export const removeArticle = async (articleId) => {
    const [result] = await db.query('DELETE FROM articles WHERE id = ?', [articleId]);
    return result;
};