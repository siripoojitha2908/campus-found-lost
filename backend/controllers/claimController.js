import { findClaims as findClaimsStore, createClaim as createClaimStore, updateClaimStatus as updateClaimStatusStore, deleteClaim as deleteClaimStore } from '../utils/claimStore.js';

export const listClaims = async (req, res) => {
  try {
    const claims = await findClaimsStore(req.user);
    res.json(claims);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createClaim = async (req, res) => {
  try {
    const { postId, claimReason, identifyingDetails } = req.body;
    if (!postId || !claimReason || !identifyingDetails) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const claim = await createClaimStore({ postId, claimReason, identifyingDetails }, req.user);
    if (!claim) return res.status(404).json({ message: 'Post not found' });
    res.status(201).json(claim);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateClaimStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const claim = await updateClaimStatusStore(req.params.id, status);
    if (!claim) return res.status(404).json({ message: 'Claim not found' });
    res.json(claim);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteClaim = async (req, res) => {
  try {
    const claim = await deleteClaimStore(req.params.id, req.user);
    if (!claim) return res.status(404).json({ message: 'Claim not found or access denied' });
    res.json({ message: 'Claim deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
