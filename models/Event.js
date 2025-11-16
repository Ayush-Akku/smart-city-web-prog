const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  summary: { type: String },
  date: { type: Date, required: true },
  location: { type: String },
  category: { type: String, default: 'general' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Event', EventSchema);
