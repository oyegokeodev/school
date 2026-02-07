const express = require('express');
const router = express.Router();
const Grade = require('../models/Grade');
const { protect, authorize } = require('../middleware/auth');

router.get('/student/:studentId', protect, async (req, res) => {
  try {
    const { term, academicYear, subject } = req.query;
    const query = { student: req.params.studentId };

    if (term) query.term = term;
    if (academicYear) query.academicYear = academicYear;
    if (subject) query.subject = subject;

    const grades = await Grade.find(query)
      .populate('teacher', 'user')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: grades.length, data: grades });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/', protect, authorize('admin', 'teacher'), async (req, res) => {
  try {
    const grade = await Grade.create({
      ...req.body,
      teacher: req.user._id
    });

    res.status(201).json({ success: true, data: grade });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
