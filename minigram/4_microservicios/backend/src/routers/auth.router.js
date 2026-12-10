import { Router } from 'express';
import { login, logout } from '../services/auth.service.js';

const authRouter = Router();

// Login
authRouter.get('/login', (req, res) => {
  res.render('auth/login', {error: null});
});
authRouter.post('/login', login);

// Logout
authRouter.get('/logout', logout);

export default authRouter;
