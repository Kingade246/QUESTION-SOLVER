const mongoose = require('mongoose');

const studyLogSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  startTime: { type: Date, required: true },
  endTime: { type: Date },
  duration: { type: Number }, // in minutes
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('StudyLog', studyLogSchema);
