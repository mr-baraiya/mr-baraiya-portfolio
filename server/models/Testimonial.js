import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  role: { type: String, required: true, trim: true },
  company: { type: String, default: '', trim: true },
  project: { type: String, default: '', trim: true },
  quote: { type: String, required: true, trim: true },
  location: { type: String, default: '', trim: true },
  featured: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Testimonial', testimonialSchema);
