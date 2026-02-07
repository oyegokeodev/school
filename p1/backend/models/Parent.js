const mongoose = require('mongoose');

const parentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  relationship: {
    type: String,
    enum: ['father', 'mother', 'guardian'],
    required: true
  },
  occupation: String,
  workAddress: String,
  workPhone: String,
  children: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student'
  }],
  isEmergencyContact: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Parent', parentSchema);
