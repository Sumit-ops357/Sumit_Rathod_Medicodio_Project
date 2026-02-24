const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  caseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Case', required: true },
  caseNumber: { type: String },
  title: { type: String, required: true },
  description: { type: String },
  assignedTo: { type: String, required: true },
  status: {
    type: String,
    enum: ['Todo', 'In Progress', 'Completed'],
    default: 'Todo'
  },
  priority: {
    type: String,
    enum: ['High', 'Medium', 'Low'],
    default: 'Medium'
  },
  completionPercentage: { type: Number, min: 0, max: 100, default: 0 },
  dueDate: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Task', TaskSchema);
