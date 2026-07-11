import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Post from './models/Post.js';
import User from './models/User.js';

dotenv.config();

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/campus-lost-found');
    const postCount = await Post.countDocuments();
    const userCount = await User.countDocuments();
    console.log('postCount', postCount);
    console.log('userCount', userCount);
    const posts = await Post.find().limit(3).lean();
    console.log('posts sample', posts.map((p) => ({ title: p.title, type: p.type, approved: p.approved })));
  } catch (error) {
    console.error('check-error', error.message || error);
  } finally {
    process.exit(0);
  }
};

run();
