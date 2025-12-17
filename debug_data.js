import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Class from './models/Class.js';
import User from './models/User.js';

dotenv.config({ path: './.env' });

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

const debugData = async () => {
    await connectDB();

    console.log('\n--- CLASSES ---');
    const classes = await Class.find({});
    classes.forEach(c => {
        console.log(`Class: "${c.name}", Style: "${c.style}", Instructor: "${c.instructor}"`);
    });

    console.log('\n--- STUDENTS ---');
    const students = await User.find({ role: 'student' });
    students.forEach(s => {
        console.log(`Student: "${s.name}", Interested Styles: ${JSON.stringify(s.interestedStyles)}`);
    });

    console.log('\n--- MATCH CHECK ---');
    for (const c of classes) {
        const matches = students.filter(s => s.interestedStyles.includes(c.style));
        console.log(`Class "${c.name}" (${c.style}) has ${matches.length} potential students.`);
    }

    process.exit();
};

debugData();
