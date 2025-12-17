
import express from 'express';
import { saveAttendance, getAttendance, getStudentsForClass } from '../controllers/attendanceController.js';

const router = express.Router();

router.post('/', saveAttendance);
router.get('/:classId/:date', getAttendance);
router.get('/students/:classId', getStudentsForClass);

export default router;
