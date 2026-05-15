import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users } from 'lucide-react';

const EventCard = ({ event }) => {
  const progress = (event.participantCount / event.capacity) * 100;
  
  return (
    <Link to={`/event/${event._id}`}>
      <motion.div 
        whileHover={{ y: -10 }}
        className="spatial-card group cursor-none"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-zinc-900">
          <motion.img 
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.8 }}
            src={event.coverImage} 
            alt={event.title}
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964';
            }}
            className="w-full h-full object-cover transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />
          
          <div className="absolute top-6 right-6">
            <span className="bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full font-mono text-[10px] uppercase">
              {event.category}
            </span>
          </div>

          <div className="absolute bottom-8 left-8 right-8">
            <motion.h3 className="font-display font-bold text-3xl leading-tight mb-4 group-hover:text-accent-primary transition-colors">
              {event.title}
            </motion.h3>
            
            <div className="flex flex-wrap gap-4 text-[10px] font-mono text-white/60 uppercase tracking-widest mb-6">
              <span className="flex items-center gap-2">
                <Calendar className="w-3 h-3" />
                {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="w-3 h-3" />
                {event.location.split(',')[0]}
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between font-mono text-[9px] uppercase text-white/40">
                <span>Capacity</span>
                <span>{event.participantCount} / {event.capacity}</span>
              </div>
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className={`h-full ${progress >= 100 ? 'bg-accent-secondary' : 'bg-accent-primary'}`}
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default EventCard;
