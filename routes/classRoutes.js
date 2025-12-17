
import express from 'express';
import { createClass, getClasses, getInstructorClasses, updateClass, deleteClass } from '../controllers/classController.js';

const router = express.Router();

router.route('/').post(createClass).get(getClasses);
router.route('/instructor/:name').get(getInstructorClasses);
router.route('/:id').put(updateClass).delete(deleteClass);

export default router;
