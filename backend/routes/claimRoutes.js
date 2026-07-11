import express from 'express';
import { createClaim, deleteClaim, listClaims, updateClaimStatus } from '../controllers/claimController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, listClaims);
router.post('/', protect, createClaim);
router.put('/:id', protect, updateClaimStatus);
router.delete('/:id', protect, deleteClaim);

export default router;
