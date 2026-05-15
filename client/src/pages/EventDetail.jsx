import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { eventService, participantService } from '../services/api';
import { toast } from 'react-toastify';
import { Calendar, MapPin, Users, ArrowLeft, ChevronRight } from 'lucide-react';
import RegistrationForm from '../components/RegistrationForm';

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const fetchEvent = async () => {
    try {
      const res = await eventService.getById(id);
      setEvent(res.data);
    } catch (err) {
      toast.error("Failed to load event");
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="h-screen flex items-center justify-center font-mono text-xs">LOADING_DATA...</div>;
  if (!event) return null;

  return (
    <div className="relative">
      {/* Background Parallax Image */}
      <div className="h-[70vh] w-full overflow-hidden relative">
        <motion.img 
          style={{ y: y1 }}
          src={event.coverImage} 
          className="w-full h-[120%] object-cover opacity-60 scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-32 left-8 glass-button !px-4 !py-4"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 -mt-32 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 pb-32">
        {/* Left Side: Info */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="flex gap-4 mb-8">
              {event.tags?.map(tag => (
                <span key={tag} className="font-mono text-[10px] uppercase border border-white/20 px-3 py-1 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>

            <h1 className="font-display font-black text-6xl md:text-8xl tracking-tighter uppercase leading-none mb-12">
              {event.title}
            </h1>

            <div className="flex flex-wrap gap-12 mb-16 font-mono text-xs uppercase tracking-widest text-white/60">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-accent-primary">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-white/30">Temporal_</p>
                    <p className="text-white">
                      {new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-accent-primary">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-white/30">Spatial_</p>
                    <p className="text-white">{event.location}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="prose prose-invert max-w-none mb-16">
              <p className="text-xl text-white/70 leading-relaxed font-light">
                {event.description}
              </p>
            </div>

            <div className="pt-8 border-t border-white/10">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex -space-x-3">
                  {[1,2,3,4,5].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-zinc-800 overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?u=${i + event._id}`} alt="avatar" />
                    </div>
                  ))}
                  <div className="w-10 h-10 rounded-full border-2 border-background bg-accent-primary flex items-center justify-center font-mono text-[10px] text-black font-bold">
                    +{event.participantCount > 5 ? event.participantCount - 5 : 0}
                  </div>
                </div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                  {event.participantCount} Confirmed_Participants
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Registration */}
        <div className="lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="sticky top-32"
          >
            <RegistrationForm event={event} onRegister={fetchEvent} />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;
