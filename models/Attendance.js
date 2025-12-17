
import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema({
    classId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Class',
        required: true,
    },
    date: {
        type: String, // YYYY-MM-DD format
        required: true,
    },
    records: [{
        studentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        },
        name: String,
        status: {
            type: String,
            enum: ['present', 'absent'],
            default: 'present',
        }
    }]
}, {
    timestamps: true,
});

// Compound index to ensure one attendance record per class per date
attendanceSchema.index({ classId: 1, date: 1 }, { unique: true });

const Attendance = mongoose.model('Attendance', attendanceSchema);

export default Attendance;
