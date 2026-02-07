const express = require('express');
const router = express.Router();
const Parent = require('../models/Parent');
const { protect, authorize } = require('../middleware/auth');

router.get('/my-children', protect, authorize('parent'), async (req, res) => {
  try {
    const parent = await Parent.findOne({ user: req.user._id })
      .populate({
        path: 'children',
        populate: [
          { path: 'user', select: 'firstName lastName email avatar' },
          { path: 'class', select: 'name grade' }
        ]
      });

    res.json({ success: true, data: parent?.children || [] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
