const mongoose = require('mongoose');
const WasteBinSchema = new mongoose.Schema({
  location: String,
  capacityLitres: Number,
  fillLevelPercent: Number,
  needsCollection: { type: Boolean, default: false },
  lastCollected: Date
});
module.exports = mongoose.model('WasteBin', WasteBinSchema);
