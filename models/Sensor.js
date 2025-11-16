const mongoose = require('mongoose');
const SensorSchema = new mongoose.Schema({
  sensorId: String,
  type: String,
  location: String,
  value: Number,
  unit: String,
  recordedAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Sensor', SensorSchema);
