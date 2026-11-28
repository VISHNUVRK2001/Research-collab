require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/userModel');

const seedUsers = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Connected to MongoDB for seeding');

        const users = [
            {
                username: "researcher_2",
                email: "researcher1234@gmail.com",
                mobile: "3344557798",
                password: "respasss@123",
                role: "researcher"
            },
            {
                username: "mentor_2",
                email: "mentor1234@gmail.com",
                mobile: "3344558799",
                password: "menpasss@123",
                role: "mentor"
            }
        ];

        for (const u of users) {
            const exists = await User.findOne({ email: u.email });
            if (!exists) {
                await User.create(u);
                console.log(`Created user: ${u.email} (${u.role})`);
            } else {
                console.log(`User already exists: ${u.email}`);
            }
        }

        console.log('🎉 Seeding complete!');
        process.exit(0);
    } catch (err) {
        console.error('❌ Seeding failed:', err.message);
        process.exit(1);
    }
};

seedUsers();
