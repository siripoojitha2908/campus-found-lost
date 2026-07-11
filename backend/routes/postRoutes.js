import express from 'express';
import { createPost, deletePost, getPostById, listPosts, listUserPosts, updatePost } from '../controllers/postController.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';
import { upload } from '../utils/fileUpload.js';

const router = express.Router();

router.get('/', listPosts);
router.get('/mine', protect, listUserPosts);
router.get('/:id', getPostById);
router.post('/', protect, upload.single('image'), createPost);
router.put('/:id', protect, upload.single('image'), updatePost);
router.delete('/:id', protect, deletePost);

export default router;
