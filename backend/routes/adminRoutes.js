import express from 'express';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';
import { deleteUser, getAdminPosts, getAdminUsers, getStats, updatePostApproval } from '../controllers/adminController.js';

const router = express.Router();

router.get('/stats', protect, authorizeRoles('admin'), getStats);
router.get('/posts', protect, authorizeRoles('admin'), getAdminPosts);
router.get('/users', protect, authorizeRoles('admin'), getAdminUsers);
router.put('/posts/:id', protect, authorizeRoles('admin'), updatePostApproval);
router.delete('/users/:id', protect, authorizeRoles('admin'), deleteUser);

export default router;
