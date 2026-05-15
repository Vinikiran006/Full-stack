const mongoose = require('mongoose');

const participantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  status: { 
    type: String, 
    enum: ['confirmed', 'waitlisted'], 
    required: true 
  },
  registeredAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Participant', participantSchema);
