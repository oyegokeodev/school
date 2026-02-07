const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  employeeId: {
    type: String,
    required: true,
    unique: true
  },
  subjects: [{
    type: String
  }],
  classes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Class'
  }],
  isClassTeacher: {
    type: Boolean,
    default: false
  },
  classTeacherOf: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Class'
  },
  qualification: String,
  experience: Number, // years
  dateOfJoining: {
    type: Date,
    default: Date.now
  },
  specialization: [String],
  status: {
    type: String,
    enum: ['active', 'on-leave', 'resigned'],
    default: 'active'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Teacher', teacherSchema);
