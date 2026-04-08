const mongoose = require('mongoose');

const trafficFineSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  violation: { type: String, required: true },
  amount: { type: Number, required: true },
  status: { type: String, enum: ['Paid', 'Unpaid'], default: 'Unpaid' },
}, { timestamps: true });

module.exports = mongoose.model('TrafficFine', trafficFineSchema);
