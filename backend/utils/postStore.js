import mongoose from 'mongoose';
import Post from '../models/Post.js';
import { isDbReady } from './db.js';
import { samplePosts } from './sampleData.js';

let memoryPosts = [...samplePosts];

const isDatabaseAvailable = () => mongoose.connection.readyState === 1 || isDbReady();

const matches = (post, query) => {
  if (query.search && !post.title.toLowerCase().includes(query.search.toLowerCase())) return false;
  if (query.type && post.type !== query.type) return false;
  if (query.category && post.category !== query.category) return false;
  if (query.status && post.status !== query.status) return false;
  if (query.location && !post.location.toLowerCase().includes(query.location.toLowerCase())) return false;
  return true;
};

export const findPosts = async ({ search, type, category, status, location, sort = 'desc' }) => {
  if (isDatabaseAvailable()) {
    const query = { approved: true };
    if (search) query.title = { $regex: search, $options: 'i' };
    if (type) query.type = type;
    if (category) query.category = category;
    if (status) query.status = status;
    if (location) query.location = { $regex: location, $options: 'i' };

    return Post.find(query)
      .populate('postedBy', 'name studentId email')
      .sort({ createdAt: sort === 'asc' ? 1 : -1 });
  }

  const sorted = [...memoryPosts].filter((post) => matches(post, { search, type, category, status, location }));
  return sorted.sort((a, b) => (sort === 'asc' ? new Date(a.date) - new Date(b.date) : new Date(b.date) - new Date(a.date)));
};

export const findPostById = async (id) => {
  if (isDatabaseAvailable()) {
    return Post.findById(id).populate('postedBy', 'name studentId email');
  }
  return memoryPosts.find((post) => post._id === id) || null;
};

export const createPost = async (data, user) => {
  if (isDatabaseAvailable()) {
    return Post.create(data);
  }

  const newPost = {
    ...data,
    _id: `post-${Date.now()}`,
    status: 'open',
    approved: true,
    postedBy: { _id: user._id, name: user.name, studentId: user.studentId, email: user.email },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  memoryPosts.unshift(newPost);
  return newPost;
};

export const updatePost = async (id, data, user) => {
  if (isDatabaseAvailable()) {
    const post = await Post.findById(id);
    if (!post) return null;
    if (post.postedBy.toString() !== user._id.toString() && user.role !== 'admin') return null;
    if (data.image) post.image = data.image;
    Object.assign(post, data);
    await post.save();
    return post;
  }

  const index = memoryPosts.findIndex((post) => post._id === id);
  if (index === -1) return null;
  const existing = memoryPosts[index];
  if (existing.postedBy._id !== user._id && user.role !== 'admin') return null;
  memoryPosts[index] = { ...existing, ...data, updatedAt: new Date().toISOString() };
  return memoryPosts[index];
};

export const deletePost = async (id, user) => {
  if (isDatabaseAvailable()) {
    const post = await Post.findById(id);
    if (!post) return null;
    if (post.postedBy.toString() !== user._id.toString() && user.role !== 'admin') return null;
    await Post.findByIdAndDelete(id);
    return post;
  }

  const index = memoryPosts.findIndex((post) => post._id === id);
  if (index === -1) return null;
  const existing = memoryPosts[index];
  if (existing.postedBy._id !== user._id && user.role !== 'admin') return null;
  memoryPosts.splice(index, 1);
  return existing;
};

export const findUserPosts = async (user) => {
  if (isDatabaseAvailable()) {
    return Post.find({ postedBy: user._id }).sort({ createdAt: -1 });
  }

  return memoryPosts.filter((post) => post.postedBy._id === user._id);
};
