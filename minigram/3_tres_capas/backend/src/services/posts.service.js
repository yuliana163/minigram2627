import db from '../database/database.js';

// Create Post
const createPost = async (req, res) => {
    if(!req.file){
        return res.status(400).send('Debe seleccionar una imagen')
    }

    // Guardar la informacion en la base de datos
    const { caption } = req.body;
    const username = req.username;

    const resultado = await db.query(
        'SELECT * FROM users WHERE username = $1',
        [username]
    );

    const user = resultado.rows[0];

    if (!user) {
        return res.status(401).send('Usuario no encontrado');
    }

    const userId = user.id;

    await db.query(
        'INSERT INTO posts (user_id, caption, image_filename) VALUES($1, $2, $3)',
        [userId, caption, req.file.filename]
    );

    res.send('Post creado exitosamente')
}

const deletePost = async (req, res) => {
    const { id } = req.params;
    const username = req.username;
    const resultadoPost = await db.query('SELECT * FROM posts WHERE id = $1', [id]);
    const post = resultadoPost.rows[0];

    if (!post) {
        return res.status(404).send('Post no encontrado');
    }

    const resultadoUser = await db.query('SELECT * FROM users WHERE username = $1', [username]);
    const user = resultadoUser.rows[0];

    if (!user) {
        return res.status(401).send('Usuario no encontrado');
    }

    if (post.user_id !== user.id) {
        return res.status(403).send('No tienes permiso para eliminar este post');
    }

    const client = await db.connect();
    try {
        await client.query('BEGIN');
        await client.query('DELETE FROM likes WHERE post_id = $1', [id]);
        await client.query('DELETE FROM posts WHERE id = $1', [id]);
        await client.query('COMMIT');
        res.send('Post eliminado correctamente');
    } catch (error) {
        await client.query('ROLLBACK');
        console.error(error);
        res.status(500).send('Error al eliminar el post');
    } finally {
        client.release();
    }
}



const getFeed = async (req, res) => {
    const posts =await db.query(`
        SELECT  posts.id,
                posts.caption,
                posts.image_filename,
                posts.created_at,
                users.username,
                avatar_filename
        FROM posts
        JOIN users
        ON posts.user_id = users.id
        ORDER BY posts.created_at
        DESC LIMIT 20
    `);
    res.json(posts.rows);

}

export { createPost, deletePost, getFeed };