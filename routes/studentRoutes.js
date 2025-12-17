import express from 'express';
const router = express.Router();
import { getStudents, enrollClass } from '../controllers/studentController.js';

router.get('/', getStudents);
router.post('/enroll', enrollClass);

export default router;
