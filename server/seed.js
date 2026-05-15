const mongoose = require('mongoose');
const Event = require('./models/Event');
const Participant = require('./models/Participant');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/event_registration';

const events = [
  {
    title: "NEON VOID: SPATIAL SOUND",
    description: "An immersive 3D audio experience in a pitch-black environment. Explore the boundaries of perception through generative soundscapes and haptic feedback.",
    date: new Date("2026-06-15T20:00:00"),
    location: "Warehouse 42, Berlin",
    capacity: 50,
    coverImage: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070",
    category: "Experimental",
    tags: ["Sound", "Immersive", "Tech"]
  },
  {
    title: "KINETIC ARCHITECTURE SUMMIT",
    description: "A gathering of designers and engineers discussing the future of responsive environments. Live demonstrations of shapeshifting structures.",
    date: new Date("2026-07-10T10:00:00"),
    location: "Digital Pavilion, Tokyo",
    capacity: 100,
    coverImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070",
    category: "Design",
    tags: ["Architecture", "Future", "Robotics"]
  },
  {
    title: "LIQUID TYPOGRAPHY WORKSHOP",
    description: "Master the art of variable fonts and fluid motion in typography. A hands-on session with the world's leading editorial designers.",
    date: new Date("2026-08-05T14:00:00"),
    location: "Studio Zero, New York",
    capacity: 30,
    coverImage: "https://images.unsplash.com/photo-1561070791-26c145824e4d?q=80&w=1964",
    category: "Workshop",
    tags: ["Typography", "Motion", "Editorial"]
  },
  {
    title: "BRUTALIST WEB EXPO",
    description: "Celebrating the raw and unpolished side of the internet. A showcase of radical web design and non-conformist UI patterns.",
    date: new Date("2026-09-20T18:00:00"),
    location: "Concrete Hall, London",
    capacity: 75,
    coverImage: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=2069",
    category: "Tech",
    tags: ["Web", "Brutalism", "UI"]
  },
  {
    title: "CHROMATIC FUSION GALA",
    description: "Where fashion meets digital art. An evening of high-contrast visuals, avant-garde performances, and color-theory exploration.",
    date: new Date("2026-10-12T21:00:00"),
    location: "Prism Arena, Paris",
    capacity: 150,
    coverImage: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=2070",
    category: "Art",
    tags: ["Fashion", "Visuals", "Event"]
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    await Event.deleteMany({});
    await Participant.deleteMany({});

    const createdEvents = await Event.insertMany(events);
    console.log(`${createdEvents.length} events created!`);

    // Add some dummy participants to the first event to test waitlist
    const firstEvent = createdEvents[0];
    const dummyParticipants = [];
    
    // Fill 48/50 spots
    for (let i = 1; i <= 48; i++) {
      dummyParticipants.push({
        name: `User ${i}`,
        email: `user${i}@example.com`,
        phone: `+123456789${i}`,
        eventId: firstEvent._id,
        status: 'confirmed'
      });
    }

    await Participant.insertMany(dummyParticipants);
    console.log('Dummy participants added to NEON VOID!');

    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();
