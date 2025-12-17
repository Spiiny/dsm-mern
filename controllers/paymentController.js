import asyncHandler from 'express-async-handler';
import Payment from '../models/Payment.js';

// @desc    Get payments for a student
// @route   GET /api/payments
// @access  Public (should be private in prod)
const getPayments = asyncHandler(async (req, res) => {
    // Ideally we filter by req.user.id from authMiddleware, 
    // but for now we accept a query param or fetch all for demo/simplicity 
    // or filter by the passed userId if provided.

    // If the frontend sends ?userId=123
    const { userId } = req.query;

    let payments;
    if (userId) {
        payments = await Payment.find({ userId }).sort({ createdAt: -1 });
    } else {
        // If no userId provided, maybe return empty or all (admin view)
        // For student safety let's return empty if no ID
        payments = [];
    }

    res.json(payments);
});

// @desc    Create a payment record (For testing/Admin)
// @route   POST /api/payments
// @access  Public
const createPayment = asyncHandler(async (req, res) => {
    const { userId, studentName, style, amount, status, dueDate } = req.body;

    const payment = await Payment.create({
        userId,
        studentName,
        style,
        amount,
        status,
        dueDate,
    });

    if (payment) {
        res.status(201).json(payment);
    } else {
        res.status(400);
        throw new Error('Invalid payment data');
    }
});

export { getPayments, createPayment };
