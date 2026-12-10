import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import db from '../database/database.js';

// Register
export const register = async (req, res) => {
    const { username, email, password } = req.body
    console.log("Usuario:", username, "| Correo:", email, "| Password:", password)
    
    // vamos a hashear 
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Comprobar si el usuario existe 
    const userExist = await db.query('Select * FROM users WHERE username = $1 OR email = $2', [username, email]);

    if(userExist.rows.length > 0){
        return res.status(400).send('El usuario o el correo electronico ya estan registrados');
    }

    //Guardar usuario en la base de datos
    await db.query('INSERT INTO users (username, email, password) VALUES ($1, $2, $3)', [username, email, hashedPassword]);

    // Vamos a poner una cookie de sesion para el usuario que luego cambiaremos por JWT

    res.cookie('username', username, {maxAge: 900000, httpOnly: true})
    

    // Guardar usuario en la base de datos 

    res.send('registro exitoso')

    
    console.log('registro exitoso')
}

// Login (respuesta JSON para el frontend Angular)
export const login = async (req, res) => {
  const { username, password } = req.body;
  const resultado = await db.query('SELECT * FROM users WHERE username = $1', [username]);
  const user = resultado.rows[0];

  if (!user) {
    return res.status(401).json({ message: 'Usuario o contraseña incorrectos' });
  }

  const esCorrecto = await bcrypt.compare(password, user.password);
  if (!esCorrecto) {
    return res.status(401).json({ message: 'Usuario o contraseña incorrectos' });
  }

  const token = jwt.sign({ username: user.username }, 'patata', { expiresIn: '1h' });
  res.json({ token });
};

// Logout
export const logout = (req, res) => {
  res.clearCookie('username')
  res.redirect('/')
}