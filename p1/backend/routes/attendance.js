const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, authorize('admin', 'teacher'), async (req, res) => {
  try {
    const { students, date, classId } = req.body;

    const attendanceRecords = await Promise.all(
      students.map(student =>
        Attendance.create({
          student: student.studentId,
          class: classId,
          date,
          status: student.status,
          remarks: student.remarks,
          markedBy: req.user._id,
          checkInTime: student.checkInTime
        })
      )
    );

    res.status(201).json({ success: true, data: attendanceRecords });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/student/:studentId', protect, async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const query = { student: req.params.studentId };

    if (startDate && endDate) {
      query.date = { $gte: new Date(startDate), $lte: new Date(endDate) };
    }

    const attendance = await Attendance.find(query)
      .populate('markedBy', 'firstName lastName')
      .sort({ date: -1 });

    const stats = {
      total: attendance.length,
      present: attendance.filter(a => a.status === 'present').length,
      absent: attendance.filter(a => a.status === 'absent').length,
      late: attendance.filter(a => a.status === 'late').length,
      excused: attendance.filter(a => a.status === 'excused').length
    };

    res.json({ success: true, data: attendance, stats });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
