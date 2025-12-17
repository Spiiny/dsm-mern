
import Class from '../models/Class.js';

// @desc    Create a new class
// @route   POST /api/classes
// @access  Public (for now)
const createClass = async (req, res) => {
    try {
        const { name, style, instructor, days, time, room, capacity } = req.body;

        const newClass = await Class.create({
            name,
            style,
            instructor,
            days,
            time,
            room,
            capacity
        });

        res.status(201).json(newClass);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get all classes
// @route   GET /api/classes
// @access  Public
const getClasses = async (req, res) => {
    try {
        const classes = await Class.find({});
        res.json(classes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get classes by instructor name
// @route   GET /api/classes/instructor/:name
// @access  Public
const getInstructorClasses = async (req, res) => {
    try {
        const classes = await Class.find({ instructor: req.params.name });
        res.json(classes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a class
// @route   PUT /api/classes/:id
// @access  Public
const updateClass = async (req, res) => {
    try {
        const { name, style, instructor, days, time, room, capacity } = req.body;

        const cls = await Class.findById(req.params.id);

        if (cls) {
            cls.name = name || cls.name;
            cls.style = style || cls.style;
            cls.instructor = instructor || cls.instructor;
            cls.days = days || cls.days;
            cls.time = time || cls.time;
            cls.room = room || cls.room;
            cls.capacity = capacity || cls.capacity;

            const updatedClass = await cls.save();
            res.json(updatedClass);
        } else {
            res.status(404).json({ message: 'Class not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a class
// @route   DELETE /api/classes/:id
// @access  Public
const deleteClass = async (req, res) => {
    try {
        const cls = await Class.findById(req.params.id);

        if (cls) {
            await cls.deleteOne();
            res.json({ message: 'Class removed' });
        } else {
            res.status(404).json({ message: 'Class not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export { createClass, getClasses, getInstructorClasses, updateClass, deleteClass };
