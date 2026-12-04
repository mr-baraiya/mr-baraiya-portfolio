import express from 'express';
import mongoose from 'mongoose';
import Note from '../models/Note.js';
import { protectAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

const DEFAULT_NOTES = [
  {
    _id: 'note-webpack-prs',
    title: 'What I Learned Getting 18+ Pull Requests Merged into Webpack',
    slug: 'webpack-18-merged-prs-lessons',
    category: 'Open Source',
    readTime: '4 min read',
    tags: ['Webpack', 'Open Source', 'Tailwind CSS', 'Accessibility'],
    published: true,
    createdAt: '2026-04-18T00:00:00.000Z',
    summary:
      'How migrating SCSS components to Tailwind CSS, fixing MutationObserver leaks, and clarifying loader execution order taught me real-world open-source engineering.',
    content: [
      'Contributing to webpack/webpack.js.org started with reading open issues and understanding how the documentation site was structured.',
      'Across 18+ merged PRs, the biggest takeaways were:',
      '1. Keep PRs small and single-purpose: Migrating one component at a time from SCSS to Tailwind CSS (like Container and Sponsors) made reviews fast and reversible.',
      '2. Clean up side effects: In PR #8007, disconnecting a DOM MutationObserver once the hash target appeared prevented unnecessary background callbacks during navigation.',
      '3. Clear documentation saves developer hours: Clarifying Webpack loader execution order (right-to-left) directly helps developers avoid subtle build pipeline mistakes.'
    ].join('\n\n')
  },
  {
    _id: 'note-custom-domain-cloudflare-vercel',
    title: 'Connecting a Custom Domain with DigitalPlat, Cloudflare DNS & Vercel',
    slug: 'custom-domain-digitalplat-cloudflare-vercel',
    category: 'DevOps & Cloud',
    readTime: '3 min read',
    tags: ['Cloudflare', 'Vercel', 'DNS', 'SSL'],
    published: true,
    createdAt: '2026-12-01T00:00:00.000Z',
    summary:
      'A clean production architecture for separating your frontend (vishalbaraiya.dpdns.org) and backend API (api.vishalbaraiya.dpdns.org) behind Cloudflare SSL.',
    content: [
      'When deploying a full-stack portfolio or client web app, separating the static React/Vite frontend and Express.js API under clean subdomains keeps deployments modular.',
      'Architecture:',
      '- Registrar (DigitalPlat): Holds domain ownership and delegates nameservers to Cloudflare.',
      '- Cloudflare: Manages DNS records, edge caching, protection, and Full (strict) HTTPS/SSL.',
      '- Vercel + Backend Host: Serves the frontend on the root domain and the Express API on api.<domain>.',
      'Always verify CORS allowedOrigins and environment variables (VITE_API_URL on client, CLIENT_URL on server) before switching DNS live.'
    ].join('\n\n')
  },
  {
    _id: 'note-pdf-cover-pymupdf',
    title: 'Generating Crisp Certificate Cover Images Automatically with PyMuPDF',
    slug: 'automated-pdf-cover-generation-pymupdf',
    category: 'Backend',
    readTime: '3 min read',
    tags: ['Node.js', 'PyMuPDF', 'Vercel Blob', 'Automation'],
    published: true,
    createdAt: '2026-10-15T00:00:00.000Z',
    summary:
      'How the portfolio upload pipeline renders Page 1 of uploaded PDF certificates into fast PNG previews stored on Vercel Blob CDN.',
    content: [
      'Uploading a raw PDF certificate for a portfolio gallery creates a UX problem: browsers cannot render a PDF inline inside a lightweight <img> card thumbnail.',
      'To solve this in the Admin upload pipeline:',
      '1. Multer receives the PDF buffer in memory and uploads the original PDF to Vercel Blob.',
      '2. A temporary file in os.tmpdir() is rendered at 150 DPI for Page 1 using PyMuPDF (pymupdf).',
      '3. The resulting PNG buffer is uploaded alongside the PDF and linked automatically as the card cover image.'
    ].join('\n\n')
  }
];

const toSlug = (text) =>
  String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || `note-${Date.now()}`;

// GET all notes (public gets published notes; ?all=true for admin with valid token handled on admin side or via separate flag)
router.get('/', async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json(DEFAULT_NOTES);
    }
    const items = await Note.find({ published: { $ne: false } }).sort({ createdAt: -1 });
    if (items.length === 0) {
      return res.json(DEFAULT_NOTES);
    }
    return res.json(items);
  } catch (error) {
    console.error('Error fetching notes:', error);
    return res.json(DEFAULT_NOTES);
  }
});

// GET all notes for Admin (Protected)
router.get('/admin/all', protectAdmin, async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json(DEFAULT_NOTES);
    }
    const items = await Note.find().sort({ createdAt: -1 });
    return res.json(items);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

// POST new note (Protected)
router.post('/', protectAdmin, async (req, res) => {
  try {
    const payload = { ...req.body };
    delete payload._id;
    delete payload.__v;
    payload.slug = toSlug(payload.slug || payload.title);
    if (typeof payload.tags === 'string') {
      payload.tags = payload.tags.split(',').map((t) => t.trim()).filter(Boolean);
    }
    const item = new Note(payload);
    const saved = await item.save();
    return res.status(201).json(saved);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

// PUT update note (Protected)
router.put('/:id', protectAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const payload = { ...req.body };
    delete payload._id;
    delete payload.__v;
    if (payload.title && !payload.slug) {
      payload.slug = toSlug(payload.title);
    }
    if (typeof payload.tags === 'string') {
      payload.tags = payload.tags.split(',').map((t) => t.trim()).filter(Boolean);
    }
    let updated;
    if (mongoose.Types.ObjectId.isValid(id)) {
      updated = await Note.findByIdAndUpdate(id, payload, { new: true });
    } else {
      updated = await Note.findOneAndUpdate({ _id: id }, payload, { new: true });
    }
    return res.json(updated);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

// DELETE note (Protected)
router.delete('/:id', protectAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    if (mongoose.Types.ObjectId.isValid(id)) {
      await Note.findByIdAndDelete(id);
    } else {
      await Note.deleteOne({ _id: id });
    }
    return res.json({ message: 'Note deleted successfully' });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

export default router;
