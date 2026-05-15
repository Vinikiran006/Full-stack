const express = require('express');
const router = express.Router();

const { 
  getEvents, 
  getEventById, 
  createEvent, 
  updateEvent, 
  deleteEvent 
} = require('../controllers/eventController');

const { 
  register, 
  cancelRegistration, 
  getParticipantsByEvent 
} = require('../controllers/participantController');

const { getDashboardStats } = require('../controllers/adminController');

const { validateParticipant, validateEvent } = require('../middleware/validate');

// Event Routes
router.get('/events', getEvents);
router.get('/events/:id', getEventById);
router.post('/events', validateEvent, createEvent);
router.put('/events/:id', validateEvent, updateEvent);
router.delete('/events/:id', deleteEvent);

// Participant Routes
router.post('/participants', validateParticipant, register);
router.delete('/participants/:id', cancelRegistration);
router.get('/participants/event/:eventId', getParticipantsByEvent);

// Admin Routes
router.get('/admin/dashboard', getDashboardStats);

module.exports = router;
