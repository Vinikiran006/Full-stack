import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { participantService } from '../services/api';
import { toast } from 'react-toastify';
import { Check, Loader2, Send } from 'lucide-react';

const RegistrationForm = ({ event, onRegister }) => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const isFull = event.participantCount >= event.capacity;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await participantService.register({
        ...formData,
        eventId: event._id
      });
      
      toast.success(res.data.status === 'waitlisted' 
        ? "Added to Waitlist!" 
        : "Registration Successful!");
      
      setSuccess(true);
      onRegister();
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="spatial-card p-12 text-center"
      >
        <div className="w-20 h-20 bg-accent-vibrant rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_50px_rgba(16,185,129,0.3)]">
          <Check className="w-10 h-10 text-black" />
        </div>
        <h3 className="font-display font-black text-3xl uppercase mb-4">Transmission_Received</h3>
        <p className="font-mono text-xs text-white/40 uppercase tracking-widest leading-relaxed">
          Your credentials have been logged.<br/>Check your matrix for confirmation.
        </p>
        <button 
          onClick={() => setSuccess(false)}
          className="mt-8 font-mono text-[10px] uppercase text-accent-primary hover:underline"
        >
          Register_Another
        </button>
      </motion.div>
    );
  }

  return (
    <div className="spatial-card p-8 md:p-12">
      <div className="mb-12">
        <h3 className="font-display font-black text-4xl uppercase mb-2">Access_Panel</h3>
        <div className="flex items-center gap-3">
          <div className="h-[2px] flex-1 bg-white/10 overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${(event.participantCount / event.capacity) * 100}%` }}
              className={`h-full ${isFull ? 'bg-accent-secondary' : 'bg-accent-primary'}`}
            />
          </div>
          <span className="font-mono text-[10px] text-white/40">
            {event.participantCount}/{event.capacity}
          </span>
        </div>
        {isFull && (
          <p className="mt-4 font-mono text-[10px] text-accent-secondary uppercase animate-pulse">
            ! CAPACITY_REACHED: REDIRECTING_TO_WAITLIST
          </p>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="space-y-2 group">
          <label className="block font-mono text-[10px] uppercase text-white/30 group-focus-within:text-accent-primary transition-colors">
            Identity_Name
          </label>
          <input 
            required
            type="text" 
            placeholder="ENTER_FULL_NAME"
            className="w-full bg-white/5 border-b border-white/10 py-4 focus:outline-none focus:border-accent-primary transition-colors font-display text-xl placeholder:text-white/10"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
        </div>

        <div className="space-y-2 group">
          <label className="block font-mono text-[10px] uppercase text-white/30 group-focus-within:text-accent-primary transition-colors">
            Matrix_Email
          </label>
          <input 
            required
            type="email" 
            placeholder="USER@DOMAIN.SYS"
            className="w-full bg-white/5 border-b border-white/10 py-4 focus:outline-none focus:border-accent-primary transition-colors font-display text-xl placeholder:text-white/10"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
        </div>

        <div className="space-y-2 group">
          <label className="block font-mono text-[10px] uppercase text-white/30 group-focus-within:text-accent-primary transition-colors">
            Neural_Phone
          </label>
          <input 
            required
            type="tel" 
            placeholder="+00 (000) 000-0000"
            className="w-full bg-white/5 border-b border-white/10 py-4 focus:outline-none focus:border-accent-primary transition-colors font-display text-xl placeholder:text-white/10"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
          />
        </div>

        <button 
          disabled={loading}
          className="w-full glass-button group relative overflow-hidden"
        >
          <span className="relative z-10 flex items-center justify-center gap-3">
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
              <>
                {isFull ? 'Join_Waitlist' : 'Initialize_Registration'}
                <Send className="w-4 h-4 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
              </>
            )}
          </span>
          <motion.div 
            className="absolute inset-0 bg-accent-primary"
            initial={{ y: "100%" }}
            whileHover={{ y: 0 }}
            transition={{ duration: 0.4 }}
          />
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;
