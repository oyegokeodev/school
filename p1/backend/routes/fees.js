const express = require('express');
const router = express.Router();
const Fee = require('../models/Fee');
const { protect, authorize } = require('../middleware/auth');

router.get('/student/:studentId', protect, async (req, res) => {
  try {
    const fees = await Fee.find({ student: req.params.studentId })
      .sort({ academicYear: -1, term: -1 });

    const summary = {
      totalDue: fees.reduce((sum, fee) => sum + fee.totalAmount, 0),
      totalPaid: fees.reduce((sum, fee) => sum + fee.amountPaid, 0),
      totalBalance: fees.reduce((sum, fee) => sum + fee.balance, 0)
    };

    res.json({ success: true, data: fees, summary });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/', protect, authorize('admin', 'owner'), async (req, res) => {
  try {
    const fee = await Fee.create(req.body);
    res.status(201).json({ success: true, data: fee });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/:id/payment', protect, authorize('admin', 'owner'), async (req, res) => {
  try {
    const fee = await Fee.findById(req.params.id);
    
    fee.payments.push({
      ...req.body,
      receivedBy: req.user._id
    });
    
    fee.amountPaid += req.body.amount;
    await fee.save();

    res.json({ success: true, data: fee });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
