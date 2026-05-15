const Event = require('../models/Event');
const Participant = require('../models/Participant');

// @desc    Get all events with filters
// @route   GET /api/events
exports.getEvents = async (req, res, next) => {
  try {
    const { category, date } = req.query;
    let query = {};

    if (category) query.category = category;
    if (date) {
      const searchDate = new Date(date);
      const nextDay = new Date(date);
      nextDay.setDate(nextDay.getDate() + 1);
      query.date = { $gte: searchDate, $lt: nextDay };
    }

    const events = await Event.find(query).sort({ date: 1 });
    
    // Get participant count for each event
    const eventsWithCount = await Promise.all(events.map(async (event) => {
      const count = await Participant.countDocuments({ eventId: event._id, status: 'confirmed' });
      return { ...event.toObject(), participantCount: count };
    }));

    res.json(eventsWithCount);
  } catch (err) {
    next(err);
  }
};

// @desc    Get single event + participant list
// @route   GET /api/events/:id
exports.getEventById = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    const participantCount = await Participant.countDocuments({ eventId: event._id, status: 'confirmed' });
    const waitlistCount = await Participant.countDocuments({ eventId: event._id, status: 'waitlisted' });

    res.json({ ...event.toObject(), participantCount, waitlistCount });
  } catch (err) {
    next(err);
  }
};

// @desc    Create event
// @route   POST /api/events
exports.createEvent = async (req, res, next) => {
  try {
    const event = new Event(req.body);
    await event.save();
    res.status(201).json(event);
  } catch (err) {
    next(err);
  }
};

// @desc    Update event
// @route   PUT /api/events/:id
exports.updateEvent = async (req, res, next) => {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.json(event);
  } catch (err) {
    next(err);
  }
};

// @desc    Delete event
// @route   DELETE /api/events/:id
exports.deleteEvent = async (req, res, next) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    
    // Cleanup participants
    await Participant.deleteMany({ eventId: req.params.id });
    
    res.json({ message: 'Event deleted' });
  } catch (err) {
    next(err);
  }
};
