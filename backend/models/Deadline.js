const mongoose = require('mongoose');

const DeadlineSchema = new mongoose.Schema({
  caseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Case', required: true },
  caseNumber: { type: String },
  title: { type: String, required: true },
  type: {
    type: String,
    enum: ['Filing', 'Hearing', 'Response', 'Discovery', 'Settlement'],
    required: true
  },
  dueDate: { type: Date, required: true },
  status: {
    type: String,
    enum: ['Upcoming', 'Due Soon', 'Overdue', 'Completed'],
    default: 'Upcoming'
  },
  notes: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Deadline', DeadlineSchema);
