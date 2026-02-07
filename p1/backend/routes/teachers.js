const express = require('express');
const router = express.Router();
const Teacher = require('../models/Teacher');
const { protect, authorize } = require('../middleware/auth');

router.get('/', protect, authorize('admin', 'owner'), async (req, res) => {
  try {
    const teachers = await Teacher.find()
      .populate('user', 'firstName lastName email phone avatar')
      .populate('classes', 'name grade')
      .populate('classTeacherOf', 'name grade');

    res.json({ success: true, count: teachers.length, data: teachers });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/:id', protect, async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id)
      .populate('user')
      .populate('classes')
      .populate('classTeacherOf');

    if (!teacher) {
      return res.status(404).json({ success: false, message: 'Teacher not found' });
    }

    res.json({ success: true, data: teacher });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
