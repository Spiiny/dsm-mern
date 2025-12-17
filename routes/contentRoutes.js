
import express from 'express';
import { createContent, getContent, deleteContent } from '../controllers/contentController.js';

const router = express.Router();

router.route('/')
    .get(getContent)
    .post(createContent);

router.route('/:id')
    .delete(deleteContent);

export default router;
