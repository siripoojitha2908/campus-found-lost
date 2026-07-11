import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Post from '../models/Post.js';
import { connectToDatabase } from './db.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/campus-lost-found';

const ensureUser = async ({ name, studentId, email, password, role }) => {
  let user = await User.findOne({ email });
  if (!user) {
    const hashedPassword = await bcrypt.hash(password, 10);
    user = await User.create({ name, studentId, email, password: hashedPassword, role });
  }
  return user;
};

export const seedSampleData = async () => {
  await connectToDatabase(MONGO_URI);

  const admin = await ensureUser({
    name: 'Admin User',
    studentId: 'ADM001',
    email: 'admin@gitam.edu',
    password: 'Admin@123',
    role: 'admin'
  });

  const demoUser = await ensureUser({
    name: 'Demo Student',
    studentId: 'DEM001',
    email: 'demo@student.gitam.edu',
    password: 'Demo@123',
    role: 'user'
  });

  const existingPosts = await Post.countDocuments();
  if (existingPosts === 0) {
    const samplePosts = [
      {
        title: 'Black Wallet near Central Library',
        type: 'lost',
        category: 'Wallet',
        description: 'Lost black wallet near the Central Library. It contains student ID, cash, and a few cards.',
        location: 'Central Library',
        date: new Date().toISOString(),
        image: '',
        status: 'open',
        approved: true,
        postedBy: demoUser._id
      },
      {
        title: 'Student ID Card near CSE Block',
        type: 'lost',
        category: 'ID Card',
        description: 'Student ID card lost near the CSE block. Please help if found.',
        location: 'CSE Block',
        date: new Date().toISOString(),
        image: '',
        status: 'open',
        approved: true,
        postedBy: demoUser._id
      },
      {
        title: 'Apple AirPods near Food Court',
        type: 'lost',
        category: 'Earphones',
        description: 'AirPods lost near the food court. White case with a sticker on it.',
        location: 'Food Court',
        date: new Date().toISOString(),
        image: '',
        status: 'open',
        approved: true,
        postedBy: demoUser._id
      },
      {
        title: 'Blue Water Bottle near Hostel A',
        type: 'lost',
        category: 'Water Bottle',
        description: 'Blue water bottle with a black cap lost near Hostel A.',
        location: 'Hostel A',
        date: new Date().toISOString(),
        image: '',
        status: 'open',
        approved: true,
        postedBy: demoUser._id
      },
      {
        title: 'Lenovo Laptop Charger in Lab 302',
        type: 'found',
        category: 'Charger',
        description: 'Found a Lenovo laptop charger in Lab 302. Please claim it if it is yours.',
        location: 'Lab 302',
        date: new Date().toISOString(),
        image: '',
        status: 'open',
        approved: true,
        postedBy: admin._id
      },
      {
        title: 'House Keys near Main Gate',
        type: 'found',
        category: 'Keys',
        description: 'A bunch of house keys found near the main gate. No label attached.',
        location: 'Main Gate',
        date: new Date().toISOString(),
        image: '',
        status: 'open',
        approved: true,
        postedBy: admin._id
      },
      {
        title: 'Calculator in Examination Hall',
        type: 'found',
        category: 'Other',
        description: 'Scientific calculator found in the examination hall after the afternoon session.',
        location: 'Examination Hall',
        date: new Date().toISOString(),
        image: '',
        status: 'open',
        approved: true,
        postedBy: admin._id
      },
      {
        title: 'Notebook in Mechanical Block',
        type: 'found',
        category: 'Books',
        description: 'A spiral notebook left behind in the mechanical block hallway.',
        location: 'Mechanical Block',
        date: new Date().toISOString(),
        image: '',
        status: 'open',
        approved: true,
        postedBy: admin._id
      }
    ];

    await Post.create(samplePosts);
    console.log('Seeded sample posts and users');
  }
};

export default seedSampleData;
