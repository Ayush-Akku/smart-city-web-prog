const mongoose = require('mongoose');
const BusSchema = new mongoose.Schema({
  route: String,
  busNumber: String,
  capacity: Number,
  currentPassengers: Number,
  location: { lat: Number, lng: Number },
  lastSeen: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Bus', BusSchema);
