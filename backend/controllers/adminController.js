import User from '../models/User.js';
import Post from '../models/Post.js';
import Claim from '../models/Claim.js';

export const getStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalPosts = await Post.countDocuments();
    const lostItems = await Post.countDocuments({ type: 'lost' });
    const foundItems = await Post.countDocuments({ type: 'found' });
    const pendingClaims = await Claim.countDocuments({ status: 'pending' });
    res.json({ totalUsers, totalPosts, lostItems, foundItems, pendingClaims });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAdminPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate('postedBy', 'name studentId').sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAdminUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updatePostApproval = async (req, res) => {
  try {
    const { approved, status } = req.body;
    const update = {};
    if (typeof approved === 'boolean') update.approved = approved;
    if (status) update.status = status;
    const post = await Post.findByIdAndUpdate(req.params.id, update, { new: true });
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    await Post.deleteMany({ postedBy: req.params.id });
    await Claim.deleteMany({ userId: req.params.id });
    res.json({ message: 'User deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
