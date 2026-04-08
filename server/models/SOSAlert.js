const mongoose = require('mongoose');

const sosAlertSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  location: { 
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true }
  },
}, { timestamps: true });

module.exports = mongoose.model('SOSAlert', sosAlertSchema);
