const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Student = require('../models/Student');
const Teacher = require('../models/Teacher');
const Parent = require('../models/Parent');
const { protect } = require('../middleware/auth');

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE
  });
};

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public (restricted in production)
router.post('/register', async (req, res) => {
  try {
    const { email, password, role, firstName, lastName, phone, ...additionalData } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email'
      });
    }

    // Create user
    const user = await User.create({
      email,
      password,
      role,
      firstName,
      lastName,
      phone
    });

    // Create role-specific profile
    if (role === 'student' && additionalData.studentData) {
      await Student.create({
        user: user._id,
        ...additionalData.studentData
      });
    } else if (role === 'teacher' && additionalData.teacherData) {
      await Teacher.create({
        user: user._id,
        ...additionalData.teacherData
      });
    } else if (role === 'parent' && additionalData.parentData) {
      await Parent.create({
        user: user._id,
        ...additionalData.parentData
      });
    }

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
        firstName: user.firstName,
        lastName: user.lastName
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }

    // Find user with password field
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Check password
    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    const token = generateToken(user._id);

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
        firstName: user.firstName,
        lastName: user.lastName,
        avatar: user.avatar
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/auth/me
// @desc    Get current user
// @access  Private
router.get('/me', protect, async (req, res) => {
  try {
    let userData = { ...req.user.toObject() };

    // Fetch role-specific data
    if (req.user.role === 'student') {
      const student = await Student.findOne({ user: req.user._id })
        .populate('class')
        .populate('parent');
      userData.studentProfile = student;
    } else if (req.user.role === 'teacher') {
      const teacher = await Teacher.findOne({ user: req.user._id })
        .populate('classes')
        .populate('classTeacherOf');
      userData.teacherProfile = teacher;
    } else if (req.user.role === 'parent') {
      const parent = await Parent.findOne({ user: req.user._id })
        .populate('children');
      userData.parentProfile = parent;
    }

    res.json({
      success: true,
      data: userData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
