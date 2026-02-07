const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  type: {
    type: String,
    enum: ['sports', 'cultural', 'academic', 'holiday', 'meeting', 'exam', 'other'],
    required: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: Date,
  startTime: String,
  endTime: String,
  location: String,
  organizer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  participants: {
    type: [String],
    enum: ['all', 'students', 'parents', 'teachers', 'specific-class'],
    default: ['all']
  },
  classes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Class'
  }],
  color: {
    type: String,
    default: '#3B82F6'
  },
  isPublic: {
    type: Boolean,
    default: true
  },
  attachments: [{
    filename: String,
    url: String
  }],
  rsvp: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    status: {
      type: String,
      enum: ['attending', 'not-attending', 'maybe']
    },
    respondedAt: Date
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Event', eventSchema);
