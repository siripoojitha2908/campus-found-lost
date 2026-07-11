import mongoose from 'mongoose';
import Claim from '../models/Claim.js';
import { isDbReady } from './db.js';
import { sampleClaims } from './sampleData.js';
import { findPostById } from './postStore.js';

let memoryClaims = [...sampleClaims];

const isDatabaseAvailable = () => mongoose.connection.readyState === 1 || isDbReady();

export const findClaims = async (user) => {
  if (isDatabaseAvailable()) {
    const query = user.role === 'admin' ? {} : { userId: user._id };
    return Claim.find(query)
      .populate('postId')
      .populate('userId', 'name email studentId')
      .sort({ createdAt: -1 });
  }

  return memoryClaims
    .filter((claim) => (user.role === 'admin' ? true : claim.userId._id === user._id))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

export const createClaim = async ({ postId, claimReason, identifyingDetails }, user) => {
  if (isDatabaseAvailable()) {
    return Claim.create({ postId, userId: user._id, claimReason, identifyingDetails });
  }

  const post = await findPostById(postId);
  if (!post) return null;

  const newClaim = {
    _id: `claim-${Date.now()}`,
    postId: post,
    userId: { _id: user._id, name: user.name, email: user.email, studentId: user.studentId },
    claimReason,
    identifyingDetails,
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  memoryClaims.unshift(newClaim);
  return newClaim;
};

export const findClaimById = async (id) => {
  if (isDatabaseAvailable()) {
    return Claim.findById(id).populate('postId');
  }

  return memoryClaims.find((claim) => claim._id === id) || null;
};

export const updateClaimStatus = async (id, status) => {
  if (isDatabaseAvailable()) {
    const claim = await Claim.findById(id).populate('postId');
    if (!claim) return null;
    claim.status = status;
    await claim.save();
    return claim;
  }

  const claim = memoryClaims.find((entry) => entry._id === id);
  if (!claim) return null;
  claim.status = status;
  claim.updatedAt = new Date().toISOString();
  return claim;
};

export const deleteClaim = async (id, user) => {
  if (isDatabaseAvailable()) {
    const claim = await Claim.findById(id);
    if (!claim) return null;
    if (claim.userId.toString() !== user._id.toString() && user.role !== 'admin') return null;
    await Claim.findByIdAndDelete(id);
    return claim;
  }

  const index = memoryClaims.findIndex((entry) => entry._id === id);
  if (index === -1) return null;
  const claim = memoryClaims[index];
  if (claim.userId._id !== user._id && user.role !== 'admin') return null;
  memoryClaims.splice(index, 1);
  return claim;
};
