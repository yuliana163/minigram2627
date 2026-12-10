INSERT INTO users (username, email, password, avatar_filename) VALUES 
('yuli', 'yuli@example.com', '$2b$10$rjExSozgwyStxTQlxFQWtuLBG79zWUUMiSqOtGEEFJALCdlZKo0/O', 'perfil1.png'),
('oscar', 'oscar@example.com','$2b$10$rjExSozgwyStxTQlxFQWtuLBG79zWUUMiSqOtGEEFJALCdlZKo0/O', 'perfil2.png'),
('pececito', 'pececito@example.com', '$2b$10$rjExSozgwyStxTQlxFQWtuLBG79zWUUMiSqOtGEEFJALCdlZKo0/O', 'perfil3.png');

INSERT INTO posts (user_id, caption, image_filename) VALUES
(1, 'My first post on the plataform', 'post1.jpg'),
(2, 'Hello world', 'post2.jpg'),
(3, 'Gatito miau', 'post3.jpg');

INSERT INTO comments (post_id, user_id, comment) VALUES
(1, 2, 'Buen post jajaja'),
(2, 1, 'Qué buena foto'),
(3, 3, 'Me encanta este gato');

INSERT INTO likes (post_id, user_id) VALUES
(1, 2),
(1, 3),
(2, 1);

