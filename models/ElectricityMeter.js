const mongoose = require('mongoose');
const ElectricityMeterSchema = new mongoose.Schema({
  meterId: String,
  location: String,
  currentUsageKW: Number,
  peakUsageKW: Number,
  updatedAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('ElectricityMeter', ElectricityMeterSchema);
