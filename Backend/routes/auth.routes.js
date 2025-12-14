import express from 'express';
import { getUserData, login, logout, signUp } from '../controllers/auth.controllers.js';
import { checkAuth } from '../middleware/checkAuth.js';

const authRouter = express.Router();



authRouter.post('/signUp', signUp)
authRouter.post('/login', login)
authRouter.post('/logout', logout)
authRouter.get('/getUserData', checkAuth, getUserData)
authRouter.get('/getUserData', checkAuth, getUserData)

export default authRouter;
