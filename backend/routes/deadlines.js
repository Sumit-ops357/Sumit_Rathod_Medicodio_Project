const express = require('express');
const router = express.Router();
const Deadline = require('../models/Deadline');

// GET all deadlines
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.type) filter.type = req.query.type;
    if (req.query.caseId) filter.caseId = req.query.caseId;
    if (req.query.search) {
      filter.$or = [
        { title: { $regex: req.query.search, $options: 'i' } },
        { notes: { $regex: req.query.search, $options: 'i' } }
      ];
    }
    const deadlines = await Deadline.find(filter).populate('caseId', 'caseNumber title').sort({ dueDate: 1 });
    res.json(deadlines);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET single deadline
router.get('/:id', async (req, res) => {
  try {
    const deadline = await Deadline.findById(req.params.id).populate('caseId', 'caseNumber title');
    if (!deadline) return res.status(404).json({ message: 'Deadline not found' });
    res.json(deadline);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create deadline
router.post('/', async (req, res) => {
  try {
    const newDeadline = new Deadline(req.body);
    const saved = await newDeadline.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT update deadline
router.put('/:id', async (req, res) => {
  try {
    const updated = await Deadline.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: 'Deadline not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE deadline
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Deadline.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Deadline not found' });
    res.json({ message: 'Deadline deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
