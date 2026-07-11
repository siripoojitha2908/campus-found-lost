import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from './models/User.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/campus-lost-found';

const seedAdmin = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    const existingAdmin = await User.findOne({ email: 'admin@campus.edu' });
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash('Admin@123', 10);
      await User.create({
        name: 'System Admin',
        studentId: 'ADM001',
        email: 'admin@campus.edu',
        password: hashedPassword,
        role: 'admin'
      });
      console.log('Admin seeded');
    } else {
      console.log('Admin already exists');
    }
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedAdmin();
