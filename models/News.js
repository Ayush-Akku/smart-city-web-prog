const mongoose = require('mongoose');

const NewsSchema = new mongoose.Schema({
  title: { type: String, required: true },
  summary: { type: String },
  category: { type: String, default: 'general' },
  publishedAt: { type: Date, default: Date.now },
  sourceLink: { type: String }
});

module.exports = mongoose.model('News', NewsSchema);
