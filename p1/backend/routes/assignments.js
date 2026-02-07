const express = require('express');
const router = express.Router();
const Assignment = require('../models/Assignment');
const upload = require('../middleware/upload');
const { protect, authorize } = require('../middleware/auth');

router.get('/', protect, async (req, res) => {
  try {
    const { classId, subject } = req.query;
    const query = { isActive: true };

    if (classId) query.class = classId;
    if (subject) query.subject = subject;

    const assignments = await Assignment.find(query)
      .populate('teacher', 'user')
      .populate('class', 'name grade')
      .sort({ dueDate: -1 });

    res.json({ success: true, count: assignments.length, data: assignments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/', protect, authorize('admin', 'teacher'), upload.array('attachments', 5), async (req, res) => {
  try {
    const attachments = req.files?.map(file => ({
      filename: file.originalname,
      url: `/uploads/${file.filename}`,
      type: file.mimetype
    })) || [];

    const assignment = await Assignment.create({
      ...req.body,
      teacher: req.user._id,
      attachments
    });

    res.status(201).json({ success: true, data: assignment });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/:id/submit', protect, authorize('student'), upload.array('files', 3), async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    
    const files = req.files?.map(file => ({
      filename: file.originalname,
      url: `/uploads/${file.filename}`
    })) || [];

    assignment.submissions.push({
      student: req.user._id,
      submittedAt: new Date(),
      files,
      content: req.body.content,
      status: new Date() > assignment.dueDate ? 'late' : 'submitted'
    });

    await assignment.save();

    res.json({ success: true, data: assignment });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
