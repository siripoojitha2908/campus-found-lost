import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { isValidGitamEmail } from '../utils/emailValidation.js';
import { createUser, findUserByEmail, findUserByEmailOrStudentId } from '../utils/userStore.js';

const generateToken = (user) => jwt.sign({ id: user._id, email: user.email, role: user.role }, process.env.JWT_SECRET || 'campus-secret', { expiresIn: '7d' });

export const register = async (req, res) => {
  try {
    const { name, studentId, email, password, confirmPassword } = req.body;

    if (!name || !studentId || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (!isValidGitamEmail(email)) {
      return res.status(400).json({ message: 'Only GITAM email addresses are allowed.' });
    }

    if (password.length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters' });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match' });
    }

    const existingUser = await findUserByEmailOrStudentId(email, studentId);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await createUser({ name, studentId, email, password: hashedPassword });

    res.status(201).json({ token: generateToken(user), user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    res.status(400).json({ message: error.message || 'Registration failed' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    if (!isValidGitamEmail(email)) {
      return res.status(400).json({ message: 'Only GITAM email addresses are allowed.' });
    }

    const user = await findUserByEmail(email);
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    res.json({ token: generateToken(user), user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    res.status(400).json({ message: error.message || 'Login failed' });
  }
};

export const getProfile = async (req, res) => {
  res.json(req.user);
};
