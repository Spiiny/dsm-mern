import express from 'express';
const router = express.Router();
import { getPayments, createPayment } from '../controllers/paymentController.js';

router.route('/').get(getPayments).post(createPayment);

export default router;
