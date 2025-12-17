
import mongoose from 'mongoose';

const classSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    style: {
        type: String,
        required: true,
    },
    instructor: {
        type: String, // Storing instructor name for now to link with mock auth
        required: true,
    },
    days: {
        type: String,
        required: true,
    },
    time: {
        type: String,
        required: true,
    },
    room: {
        type: String,
        required: true,
    },
    capacity: {
        type: Number,
        required: true,
    },
    enrolled: {
        type: Number,
        default: 0,
    }
}, {
    timestamps: true,
});

const Class = mongoose.model('Class', classSchema);

export default Class;
