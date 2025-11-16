const mongoose = require('mongoose');
const HospitalSchema = new mongoose.Schema({
  name: String,
  address: String,
  bedsTotal: Number,
  bedsAvailable: Number,
  contact: String,
  services: [String]
});
module.exports = mongoose.model('Hospital', HospitalSchema);
