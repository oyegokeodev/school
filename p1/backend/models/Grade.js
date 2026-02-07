const mongoose = require('mongoose');

const gradeSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  class: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Class',
    required: true
  },
  subject: {
    type: String,
    required: true
  },
  term: {
    type: String,
    enum: ['First Term', 'Second Term', 'Third Term'],
    required: true
  },
  academicYear: {
    type: String,
    required: true
  },
  assessments: [{
    type: {
      type: String,
      enum: ['quiz', 'test', 'assignment', 'project', 'exam', 'class-work']
    },
    title: String,
    score: Number,
    maxScore: Number,
    date: Date,
    weight: Number // percentage weight of this assessment
  }],
  continuousAssessment: Number, // CA score
  exam: Number, // Exam score
  total: Number, // Total score
  grade: {
    type: String,
    enum: ['A+', 'A', 'B+', 'B', 'C+', 'C', 'D', 'F']
  },
  remarks: String,
  teacherComment: String,
  teacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Teacher'
  }
}, {
  timestamps: true
});

// Calculate grade automatically
gradeSchema.pre('save', function(next) {
  if (this.total !== undefined) {
    if (this.total >= 90) this.grade = 'A+';
    else if (this.total >= 80) this.grade = 'A';
    else if (this.total >= 75) this.grade = 'B+';
    else if (this.total >= 70) this.grade = 'B';
    else if (this.total >= 65) this.grade = 'C+';
    else if (this.total >= 60) this.grade = 'C';
    else if (this.total >= 50) this.grade = 'D';
    else this.grade = 'F';
  }
  next();
});

module.exports = mongoose.model('Grade', gradeSchema);
