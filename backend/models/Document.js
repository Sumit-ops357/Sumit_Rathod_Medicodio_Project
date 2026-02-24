const mongoose = require('mongoose');

const DocumentSchema = new mongoose.Schema({
  caseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Case', required: true },
  caseNumber: { type: String },
  title: { type: String, required: true },
  type: {
    type: String,
    enum: ['Contract', 'Motion', 'Evidence', 'Affidavit', 'Court Order'],
    required: true
  },
  status: {
    type: String,
    enum: ['Pending', 'Reviewed', 'Approved', 'Rejected'],
    default: 'Pending'
  },
  uploadedBy: { type: String, required: true },
  uploadDate: { type: Date, default: Date.now },
  fileSize: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Document', DocumentSchema);
