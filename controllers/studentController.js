import asyncHandler from 'express-async-handler';
import User from '../models/User.js';

// @desc    Get all students
// @route   GET /api/students
// @access  Public (or Protected later)
const getStudents = asyncHandler(async (req, res) => {
    const students = await User.find({ role: 'student' }).select('-password');
    res.json(students);
});

// @desc    Enroll student in a class
// @route   POST /api/students/enroll
// @access  Public (should be private)
const enrollClass = asyncHandler(async (req, res) => {
    const { userId, classData } = req.body;

    const user = await User.findById(userId);

    if (user) {
        // Check if already enrolled in this class ID
        // Note: classData from frontend mock might use simple IDs like 1, 2, 3. 
        // Ensure consistent types (String vs Number)
        const alreadyEnrolled = user.enrolledClasses.find(cls => cls.classId == classData.classId);

        if (alreadyEnrolled) {
            res.status(400);
            throw new Error('Already enrolled in this class');
        }

        user.enrolledClasses.push(classData);
        await user.save();

        res.status(200).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            interestedStyles: user.interestedStyles,
            enrolledClasses: user.enrolledClasses,
        });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

export { getStudents, enrollClass };
