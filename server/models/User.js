const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  uid: { type: String, required: true, unique: true },
  email: { type: String, required: true },
  displayName: { type: String },
  photoURL: { type: String },
  studyLogs: [{ type: mongoose.Schema.Types.ObjectId, ref: 'StudyLog' }],
  solvedQuestions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'SolvedQuestion' }],
});

module.exports = mongoose.model('User', userSchema);
