
import Attendance from '../models/Attendance.js';
import User from '../models/User.js';
import Class from '../models/Class.js';

// @desc    Save attendance (Upsert)
// @route   POST /api/attendance
// @access  Public (should be Instructor/Admin)
const saveAttendance = async (req, res) => {
    try {
        const { classId, date, records } = req.body;

        if (!classId || !date || !records) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        // Upsert: Update if exists, Insert if not
        const attendance = await Attendance.findOneAndUpdate(
            { classId, date },
            { records },
            { new: true, upsert: true }
        );

        res.status(200).json(attendance);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get attendance for a specific class and date
// @route   GET /api/attendance/:classId/:date
// @access  Public
const getAttendance = async (req, res) => {
    try {
        const { classId, date } = req.params;
        const attendance = await Attendance.findOne({ classId, date });

        if (attendance) {
            res.json(attendance);
        } else {
            // Return empty records if not found, to let frontend handle "default present"
            res.json({ records: [] });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get students for attendance based on class style
// @route   GET /api/attendance/students/:classId
// @access  Public
const getStudentsForClass = async (req, res) => {
    try {
        const { classId } = req.params;

        // 1. Find the Class to get its Style
        const cls = await Class.findById(classId);
        if (!cls) {
            return res.status(404).json({ message: 'Class not found' });
        }

        // 2. Find Students who are linked to this class
        // Logic: 
        // A) Have the class style in 'interestedStyles' (Case Insensitive)
        // OR
        // B) Are explicitly enrolled in the class (Checking enrolledClasses array)

        // Create case-insensitive regex for style
        // Remove hyphens for looser matching (e.g. Hip-Hop matches Hip Hop)
        const normalizedStyle = cls.style.replace(/[-]/g, '.*');
        const styleRegex = new RegExp(`${normalizedStyle}`, 'i');

        console.log(`[Attendance] Fetching students for Class: ${cls.name} (${cls._id})`);
        console.log(`[Attendance] Style Filter: ${cls.style} (Regex: ${styleRegex})`);

        const students = await User.find({
            role: 'student',
            $or: [
                { interestedStyles: { $regex: styleRegex } },
                { 'enrolledClasses.style': { $regex: styleRegex } },
                { 'enrolledClasses.classId': classId }, // Direct enrollment check
                { 'enrolledClasses.classId': classId.toString() } // Safety check for type
            ]
        }).select('name _id interestedStyles enrolledClasses');

        console.log(`[Attendance] Found ${students.length} students`);
        // console.log(`[Attendance] Students:`, students.map(s => s.name));

        // Map to a format suitable for the attendance table
        const formattedStudents = students.map(student => ({
            id: student._id,
            name: student.name,
            status: 'present' // Default status for UI
        }));

        res.json(formattedStudents);
    } catch (error) {
        console.error("[Attendance] Error:", error);
        res.status(500).json({ message: error.message });
    }
};

export { saveAttendance, getAttendance, getStudentsForClass };
