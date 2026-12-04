import mongoose from 'mongoose';

const analyticsSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  category: { type: String, required: true, default: 'event' },
  label: { type: String, default: '' },
  count: { type: Number, default: 0 },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model('Analytics', analyticsSchema);
