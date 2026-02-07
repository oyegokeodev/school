const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const { protect, authorize } = require('../middleware/auth');

// @route   GET /api/students
// @desc    Get all students
// @access  Private (admin, teacher)
router.get('/', protect, authorize('admin', 'teacher', 'owner'), async (req, res) => {
  try {
    const { class: classId, search, status = 'active' } = req.query;
    
    let query = { status };
    if (classId) query.class = classId;
    
    const students = await Student.find(query)
      .populate('user', 'firstName lastName email avatar')
      .populate('class', 'name grade')
      .populate('parent');

    res.json({ success: true, count: students.length, data: students });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/students/:id
// @desc    Get single student
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const student = await Student.findById(req.params.id)
      .populate('user')
      .populate('class')
      .populate('parent');

    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    res.json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
