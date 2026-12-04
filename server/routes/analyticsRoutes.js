import express from 'express';
import mongoose from 'mongoose';
import Analytics from '../models/Analytics.js';
import { protectAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

const ALLOWED_TYPES = new Set([
  'page_view',
  'project_click',
  'resume_download',
  'whatsapp_click',
  'quote_estimate'
]);

const memoryCounters = new Map();

// POST /api/analytics/event — Privacy-friendly aggregate counter (no PII / no cookies)
router.post('/event', async (req, res) => {
  try {
    const { type, target = 'global' } = req.body || {};
    if (!type || !ALLOWED_TYPES.has(type)) {
      return res.status(400).json({ success: false, error: 'Invalid analytics event type' });
    }

    const cleanTarget = String(target || 'global').trim().slice(0, 80);
    const key = `${type}:${cleanTarget}`;

    if (mongoose.connection.readyState === 1) {
      await Analytics.findOneAndUpdate(
        { key },
        {
          $inc: { count: 1 },
          $set: { category: type, label: cleanTarget, updatedAt: new Date() }
        },
        { upsert: true }
      );
    } else {
      const existing = memoryCounters.get(key) || { key, category: type, label: cleanTarget, count: 0 };
      existing.count += 1;
      existing.updatedAt = new Date();
      memoryCounters.set(key, existing);
    }

    return res.status(202).json({ success: true });
  } catch (error) {
    return res.status(202).json({ success: false });
  }
});

// GET /api/analytics — Admin analytics summary (Protected)
router.get('/', protectAdmin, async (req, res) => {
  try {
    let entries = [];
    if (mongoose.connection.readyState === 1) {
      entries = await Analytics.find().sort({ count: -1 }).lean();
    } else {
      entries = Array.from(memoryCounters.values()).sort((a, b) => b.count - a.count);
    }

    const totals = {
      page_view: 0,
      project_click: 0,
      resume_download: 0,
      whatsapp_click: 0,
      quote_estimate: 0
    };

    for (const item of entries) {
      if (Object.prototype.hasOwnProperty.call(totals, item.category)) {
        totals[item.category] += item.count || 0;
      }
    }

    return res.json({ totals, entries: entries.slice(0, 30) });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to load analytics' });
  }
});

export default router;
