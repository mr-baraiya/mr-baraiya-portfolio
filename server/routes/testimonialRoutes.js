import express from 'express';
import mongoose from 'mongoose';
import Testimonial from '../models/Testimonial.js';
import { protectAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// GET all testimonials
router.get('/', async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json([]);
    }
    const items = await Testimonial.find().sort({ featured: -1, createdAt: -1 });
    return res.json(items);
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    return res.status(500).json({ error: 'Failed to fetch testimonials' });
  }
});

// POST new testimonial (Protected)
router.post('/', protectAdmin, async (req, res) => {
  try {
    const payload = { ...req.body };
    delete payload._id;
    delete payload.__v;
    const item = new Testimonial(payload);
    const saved = await item.save();
    return res.status(201).json(saved);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

// PUT update testimonial (Protected)
router.put('/:id', protectAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const payload = { ...req.body };
    delete payload._id;
    delete payload.__v;

    let updated;
    if (mongoose.Types.ObjectId.isValid(id)) {
      updated = await Testimonial.findByIdAndUpdate(id, payload, { new: true });
    } else {
      updated = await Testimonial.findOneAndUpdate({ _id: id }, payload, { new: true });
    }
    return res.json(updated);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

// DELETE testimonial (Protected)
router.delete('/:id', protectAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    if (mongoose.Types.ObjectId.isValid(id)) {
      await Testimonial.findByIdAndDelete(id);
    } else {
      await Testimonial.deleteOne({ _id: id });
    }
    return res.json({ message: 'Testimonial deleted successfully' });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

export default router;
