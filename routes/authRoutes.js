import express from 'express';
const router = express.Router();
import { authUser, registerUser, deleteAllUsers, deleteUser, getUsers } from '../controllers/authController.js';

router.post('/register', registerUser);
router.post('/login', authUser);
router.get('/users', getUsers);
router.delete('/users', deleteAllUsers);
router.delete('/users/:id', deleteUser);

export default router;
