const Event = require('../models/Event');
const Participant = require('../models/Participant');

// @desc    Admin dashboard stats
// @route   GET /api/admin/dashboard
exports.getDashboardStats = async (req, res, next) => {
  try {
    const totalEvents = await Event.countDocuments();
    const totalParticipants = await Participant.countDocuments({ status: 'confirmed' });
    
    // Registrations per event
    const events = await Event.find();
    const registrationsPerEvent = await Promise.all(events.map(async (event) => {
      const count = await Participant.countDocuments({ eventId: event._id, status: 'confirmed' });
      return {
        ...event.toObject(),
        count,
        percentage: Math.round((count / event.capacity) * 100)
      };
    }));

    // Recent activity (last 5 registrations)
    const recentActivity = await Participant.find()
      .populate('eventId', 'title')
      .sort({ registeredAt: -1 })
      .limit(5);

    res.json({
      totalEvents,
      totalParticipants,
      registrationsPerEvent,
      recentActivity
    });
  } catch (err) {
    next(err);
  }
};
