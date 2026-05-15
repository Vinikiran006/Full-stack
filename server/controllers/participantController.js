const Participant = require('../models/Participant');
const Event = require('../models/Event');

// @desc    Register for an event
// @route   POST /api/participants
exports.register = async (req, res, next) => {
  try {
    const { eventId, email } = req.body;

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    // Check if already registered
    const existing = await Participant.findOne({ eventId, email });
    if (existing) return res.status(400).json({ message: 'Already registered for this event' });

    // Check capacity
    const confirmedCount = await Participant.countDocuments({ eventId, status: 'confirmed' });
    
    const status = confirmedCount < event.capacity ? 'confirmed' : 'waitlisted';

    const participant = new Participant({ ...req.body, status });
    await participant.save();

    res.status(201).json(participant);
  } catch (err) {
    next(err);
  }
};

// @desc    Cancel registration
// @route   DELETE /api/participants/:id
exports.cancelRegistration = async (req, res, next) => {
  try {
    const participant = await Participant.findById(req.params.id);
    if (!participant) return res.status(404).json({ message: 'Registration not found' });

    const { eventId, status } = participant;
    await participant.deleteOne();

    // If a confirmed person cancelled, promote the first person from waitlist
    if (status === 'confirmed') {
      const event = await Event.findById(eventId);
      const nextInWaitlist = await Participant.findOne({ eventId, status: 'waitlisted' }).sort({ registeredAt: 1 });
      
      if (nextInWaitlist) {
        nextInWaitlist.status = 'confirmed';
        await nextInWaitlist.save();
      }
    }

    res.json({ message: 'Registration cancelled' });
  } catch (err) {
    next(err);
  }
};

// @desc    Get participants for an event
// @route   GET /api/participants/event/:eventId
exports.getParticipantsByEvent = async (req, res, next) => {
  try {
    const participants = await Participant.find({ eventId: req.params.eventId }).sort({ registeredAt: 1 });
    res.json(participants);
  } catch (err) {
    next(err);
  }
};
