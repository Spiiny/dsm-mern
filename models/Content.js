
import mongoose from 'mongoose';

const contentSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    type: {
        type: String,
        enum: ['video', 'article', 'document'],
        default: 'video',
    },
    url: {
        type: String,
        required: true,
    },
    style: {
        type: String,
        required: true,
    },
    instructor: {
        type: String, // Storing instructor name for now
        required: true,
    },
}, {
    timestamps: true,
});

const Content = mongoose.model('Content', contentSchema);

export default Content;
