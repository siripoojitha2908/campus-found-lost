import Claim from '../models/Claim.js';
import { findPosts, findPostById, createPost as createPostStore, updatePost as updatePostStore, deletePost as deletePostStore, findUserPosts } from '../utils/postStore.js';

export const listPosts = async (req, res) => {
  try {
    const posts = await findPosts(req.query);
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPostById = async (req, res) => {
  try {
    const post = await findPostById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createPost = async (req, res) => {
  try {
    const { title, type, category, description, location, date } = req.body || {};
    const normalizedTitle = (title || '').trim();
    const normalizedType = (type || '').trim();
    const normalizedCategory = (category || '').trim();
    const normalizedDescription = (description || '').trim();
    const normalizedLocation = (location || '').trim();
    const normalizedDate = (date || '').trim();

    if (!normalizedTitle || !normalizedType || !normalizedCategory || !normalizedDescription || !normalizedLocation || !normalizedDate) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    if (normalizedDescription.length < 15) {
      return res.status(400).json({ message: 'Description must be at least 15 characters' });
    }

    const image = req.file ? `/uploads/${req.file.filename}` : '';
    const post = await createPostStore({
      title: normalizedTitle,
      type: normalizedType,
      category: normalizedCategory,
      description: normalizedDescription,
      location: normalizedLocation,
      date: normalizedDate,
      image,
      postedBy: req.user._id,
      approved: req.user.role === 'admin'
    }, req.user);

    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updatePost = async (req, res) => {
  try {
    const updatedData = { ...req.body };
    if (req.file) updatedData.image = `/uploads/${req.file.filename}`;
    const updatedPost = await updatePostStore(req.params.id, updatedData, req.user);
    if (!updatedPost) return res.status(404).json({ message: 'Post not found or access denied' });
    res.json(updatedPost);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deletePost = async (req, res) => {
  try {
    const deletedPost = await deletePostStore(req.params.id, req.user);
    if (!deletedPost) return res.status(404).json({ message: 'Post not found or access denied' });
    await Claim.deleteMany({ postId: deletedPost._id });
    res.json({ message: 'Post deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const listUserPosts = async (req, res) => {
  try {
    const posts = await findUserPosts(req.user);
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
