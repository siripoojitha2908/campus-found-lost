import mongoose from 'mongoose';
import User from '../models/User.js';
import { isDbReady } from './db.js';

const memoryUsers = [
  {
    _id: 'demo-user',
    name: 'Demo Student',
    studentId: 'DEM001',
    email: 'demo@student.gitam.edu',
    password: '$2a$10$7D/8p3E9kL8nVbR3ypu6JOkWJf5QyAg2L4Z4rC5X2JzQ9mB1Q6pYq',
    role: 'user',
    isBlocked: false,
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

const normalizeEmail = (email) => (email || '').trim().toLowerCase();

const isDatabaseAvailable = () => mongoose.connection.readyState === 1 || isDbReady();

export const findUserById = async (id) => {
  const normalizedId = (id || '').toString();

  if (!normalizedId) return null;

  if (!isDatabaseAvailable()) {
    return memoryUsers.find((user) => user._id?.toString() === normalizedId) || null;
  }

  return User.findById(normalizedId).select('-password');
};

export const findUserByEmail = async (email) => {
  const normalizedEmail = normalizeEmail(email);

  if (!isDatabaseAvailable()) {
    return memoryUsers.find((user) => user.email === normalizedEmail) || null;
  }

  return User.findOne({ email: normalizedEmail });
};

export const findUserByEmailOrStudentId = async (email, studentId) => {
  const normalizedEmail = normalizeEmail(email);
  const normalizedStudentId = (studentId || '').trim();

  if (!isDatabaseAvailable()) {
    return memoryUsers.find((user) => user.email === normalizedEmail || user.studentId === normalizedStudentId) || null;
  }

  return User.findOne({ $or: [{ email: normalizedEmail }, { studentId: normalizedStudentId }] });
};

export const createUser = async (userData) => {
  const normalizedEmail = normalizeEmail(userData.email);

  if (!isDatabaseAvailable()) {
    const newUser = {
      ...userData,
      email: normalizedEmail,
      studentId: (userData.studentId || '').trim(),
      _id: `${Date.now()}`,
      role: userData.role || 'user',
      isBlocked: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    memoryUsers.push(newUser);
    return newUser;
  }

  return User.create({ ...userData, email: normalizedEmail });
};
