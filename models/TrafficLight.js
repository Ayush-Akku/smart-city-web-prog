const mongoose = require('mongoose');
const TrafficLightSchema = new mongoose.Schema({
  location: String,
  status: { type: String, enum: ['green','yellow','red','offline'], default: 'green' },
  lastUpdated: { type: Date, default: Date.now },
  intersectionId: String
});
module.exports = mongoose.model('TrafficLight', TrafficLightSchema);
