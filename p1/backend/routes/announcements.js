const express = require('express');
const router = express.Router();
const Announcement = require('../models/Announcement');
const { protect, authorize } = require('../middleware/auth');

router.get('/', protect, async (req, res) => {
  try {
    const query = { isActive: true };
    
    if (req.user.role === 'parent' || req.user.role === 'student') {
      query.$or = [
        { targetAudience: 'all' },
        { targetAudience: req.user.role + 's' }
      ];
    }

    const announcements = await Announcement.find(query)
      .populate('author', 'firstName lastName role')
      .sort({ priority: -1, publishDate: -1 })
      .limit(20);

    res.json({ success: true, count: announcements.length, data: announcements });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/', protect, authorize('admin', 'teacher', 'owner'), async (req, res) => {
  try {
    const announcement = await Announcement.create({
      ...req.body,
      author: req.user._id
    });

    res.status(201).json({ success: true, data: announcement });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
