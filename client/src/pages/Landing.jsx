import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { eventService } from '../services/api';
import EventCard from '../components/EventCard';
import { Filter, Search } from 'lucide-react';

const Landing = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ category: '', search: '' });

  useEffect(() => {
    fetchEvents();
  }, [filter.category]);

  const fetchEvents = async () => {
    try {
      const res = await eventService.getAll({ category: filter.category });
      setEvents(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredEvents = events.filter(e => 
    e.title.toLowerCase().includes(filter.search.toLowerCase())
  );

  return (
    <div className="pt-48 pb-20 px-6 md:px-12 max-w-[1800px] mx-auto min-h-screen">
      {/* Hero Section */}
      <section className="mb-32 relative">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="editorial-heading relative z-10">
            Radial<br/>
            <span className="text-accent-primary">Future</span><br/>
            Events
          </h1>
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-accent-primary/20 blur-[120px] rounded-full" />
        </motion.div>
        
        <div className="mt-12 flex flex-wrap gap-4 items-center">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input 
              type="text" 
              placeholder="SEARCH_EXPERIENCES"
              className="w-full bg-glass border border-glass-border rounded-full py-4 pl-12 pr-6 font-mono text-xs uppercase tracking-widest focus:outline-none focus:border-accent-primary transition-colors"
              value={filter.search}
              onChange={(e) => setFilter({...filter, search: e.target.value})}
            />
          </div>
          
          <div className="flex gap-2">
            {['Experimental', 'Design', 'Workshop', 'Tech', 'Art'].map(cat => (
              <button 
                key={cat}
                onClick={() => setFilter({...filter, category: filter.category === cat ? '' : cat})}
                className={`px-6 py-3 rounded-full font-mono text-[10px] uppercase tracking-tighter transition-all ${
                  filter.category === cat 
                  ? 'bg-accent-primary text-black' 
                  : 'bg-glass border border-glass-border hover:border-white/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Uniform Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
        {loading ? (
          [1,2,3,4,5,6].map(i => (
            <div key={i} className="aspect-[4/5] bg-glass rounded-3xl animate-pulse" />
          ))
        ) : (
          filteredEvents.map((event, index) => (
            <motion.div
              key={event._id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="w-full"
            >
              <EventCard event={event} />
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

export default Landing;
