
import Content from '../models/Content.js';

// @desc    Create new content
// @route   POST /api/content
// @access  Public (should be Instructor)
const createContent = async (req, res) => {
    try {
        const { title, description, type, url, style, instructor } = req.body;

        const content = await Content.create({
            title,
            description,
            type,
            url,
            style,
            instructor
        });

        res.status(201).json(content);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get all content (optionally filtered by instructor)
// @route   GET /api/content
// @access  Public
const getContent = async (req, res) => {
    try {
        const { instructor } = req.query;
        let query = {};

        if (instructor) {
            query.instructor = instructor;
        }

        const content = await Content.find(query).sort({ createdAt: -1 });
        res.json(content);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete content
// @route   DELETE /api/content/:id
// @access  Public
const deleteContent = async (req, res) => {
    try {
        const content = await Content.findById(req.params.id);

        if (!content) {
            return res.status(404).json({ message: 'Content not found' });
        }

        await content.deleteOne();
        res.json({ message: 'Content removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export { createContent, getContent, deleteContent };
