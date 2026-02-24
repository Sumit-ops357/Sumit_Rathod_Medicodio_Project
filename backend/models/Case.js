const mongoose = require('mongoose');

const CaseSchema = new mongoose.Schema({
  caseNumber: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  clientName: { type: String, required: true },
  type: {
    type: String,
    enum: ['Criminal', 'Civil', 'Corporate', 'Family', 'Immigration'],
    required: true
  },
  status: {
    type: String,
    enum: ['Active', 'Pending', 'Closed', 'Won', 'Lost'],
    default: 'Pending'
  },
  priority: {
    type: String,
    enum: ['High', 'Medium', 'Low'],
    default: 'Medium'
  },
  assignedAttorney: { type: String, required: true },
  filingDate: { type: Date, default: Date.now },
  hearingDate: { type: Date },
  description: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Case', CaseSchema);
