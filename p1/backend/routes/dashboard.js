const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Teacher = require('../models/Teacher');
const Attendance = require('../models/Attendance');
const Assignment = require('../models/Assignment');
const Event = require('../models/Event');
const Announcement = require('../models/Announcement');
const { protect } = require('../middleware/auth');

router.get('/stats', protect, async (req, res) => {
  try {
    const stats = {};

    if (req.user.role === 'admin' || req.user.role === 'owner') {
      const [studentCount, teacherCount, todayAttendance, upcomingEvents] = await Promise.all([
        Student.countDocuments({ status: 'active' }),
        Teacher.countDocuments({ status: 'active' }),
        Attendance.countDocuments({ date: new Date().toISOString().split('T')[0] }),
        Event.countDocuments({ startDate: { $gte: new Date() } })
      ]);

      stats.students = studentCount;
      stats.teachers = teacherCount;
      stats.todayAttendance = todayAttendance;
      stats.upcomingEvents = upcomingEvents;
    }

    const recentAnnouncements = await Announcement.find({ isActive: true })
      .sort({ publishDate: -1 })
      .limit(5)
      .populate('author', 'firstName lastName');

    const upcomingEvents = await Event.find({ 
      startDate: { $gte: new Date() },
      isPublic: true 
    })
      .sort({ startDate: 1 })
      .limit(5);

    res.json({
      success: true,
      data: {
        stats,
        recentAnnouncements,
        upcomingEvents
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
