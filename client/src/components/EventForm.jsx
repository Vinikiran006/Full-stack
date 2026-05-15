import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, Loader2 } from 'lucide-react';
import { eventService } from '../services/api';
import { toast } from 'react-toastify';

const EventForm = ({ isOpen, onClose, onSuccess, initialData = null }) => {
  const [formData, setFormData] = useState(initialData || {
    title: '',
    description: '',
    date: '',
    location: '',
    capacity: 50,
    coverImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070',
    category: 'Experimental',
    tags: []
  });
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (initialData?._id) {
        await eventService.update(initialData._id, formData);
        toast.success("Event updated successfully");
      } else {
        await eventService.create(formData);
        toast.success("Event created successfully");
      }
      onSuccess();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Operation failed");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />
        
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-4xl bg-zinc-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
        >
          <div className="flex h-full min-h-[600px]">
            {/* Left: Form */}
            <div className="flex-1 p-12 overflow-y-auto max-h-[85vh]">
              <div className="flex justify-between items-center mb-12">
                <div>
                  <h2 className="font-display font-black text-4xl uppercase">
                    {initialData ? 'Edit_Event' : 'New_Experience'}
                  </h2>
                  <p className="font-mono text-[10px] text-white/30 uppercase mt-2">Step {step} of 2</p>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                {step === 1 ? (
                  <div className="space-y-8">
                    <div className="space-y-2">
                      <label className="font-mono text-[10px] uppercase text-white/30">Experience_Title</label>
                      <input 
                        required
                        className="w-full bg-white/5 border-b border-white/10 py-4 focus:outline-none focus:border-accent-primary font-display text-xl transition-colors"
                        value={formData.title}
                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="font-mono text-[10px] uppercase text-white/30">Description_Log</label>
                      <textarea 
                        required
                        rows={4}
                        className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:outline-none focus:border-accent-primary font-sans text-sm transition-colors"
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="font-mono text-[10px] uppercase text-white/30">Temporal_Date</label>
                        <input 
                          required
                          type="datetime-local"
                          className="w-full bg-white/5 border-b border-white/10 py-4 focus:outline-none focus:border-accent-primary font-mono text-sm transition-colors"
                          value={formData.date}
                          onChange={(e) => setFormData({...formData, date: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="font-mono text-[10px] uppercase text-white/30">Spatial_Capacity</label>
                        <input 
                          required
                          type="number"
                          className="w-full bg-white/5 border-b border-white/10 py-4 focus:outline-none focus:border-accent-primary font-mono text-sm transition-colors"
                          value={formData.capacity}
                          onChange={(e) => setFormData({...formData, capacity: parseInt(e.target.value)})}
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-8">
                    <div className="space-y-2">
                      <label className="font-mono text-[10px] uppercase text-white/30">Location_Node</label>
                      <input 
                        required
                        className="w-full bg-white/5 border-b border-white/10 py-4 focus:outline-none focus:border-accent-primary font-display text-xl transition-colors"
                        value={formData.location}
                        onChange={(e) => setFormData({...formData, location: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="font-mono text-[10px] uppercase text-white/30">Visual_Asset_URL</label>
                      <input 
                        required
                        className="w-full bg-white/5 border-b border-white/10 py-4 focus:outline-none focus:border-accent-primary font-mono text-sm transition-colors"
                        value={formData.coverImage}
                        onChange={(e) => setFormData({...formData, coverImage: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="font-mono text-[10px] uppercase text-white/30">Category_Type</label>
                      <select 
                        className="w-full bg-white/5 border-b border-white/10 py-4 focus:outline-none focus:border-accent-primary font-mono text-sm transition-colors appearance-none"
                        value={formData.category}
                        onChange={(e) => setFormData({...formData, category: e.target.value})}
                      >
                        {['Experimental', 'Design', 'Workshop', 'Tech', 'Art'].map(c => (
                          <option key={c} value={c} className="bg-zinc-900">{c}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="font-mono text-[10px] uppercase text-white/30">Tags (comma separated)</label>
                      <input 
                        className="w-full bg-white/5 border-b border-white/10 py-4 focus:outline-none focus:border-accent-primary font-mono text-sm transition-colors"
                        placeholder="Tag1, Tag2, Tag3"
                        value={formData.tags.join(', ')}
                        onChange={(e) => setFormData({...formData, tags: e.target.value.split(',').map(t => t.trim())})}
                      />
                    </div>
                  </div>
                )}

                <div className="flex gap-4 pt-8">
                  {step > 1 && (
                    <button 
                      type="button"
                      onClick={() => setStep(step - 1)}
                      className="flex-1 px-8 py-4 border border-white/10 rounded-full font-mono text-xs uppercase hover:bg-white/5 transition-all"
                    >
                      Previous_Phase
                    </button>
                  )}
                  {step < 2 ? (
                    <button 
                      type="button"
                      onClick={() => setStep(step + 1)}
                      className="flex-1 glass-button !bg-accent-primary !text-black"
                    >
                      Next_Phase
                    </button>
                  ) : (
                    <button 
                      disabled={loading}
                      className="flex-1 glass-button !bg-accent-vibrant !text-black flex items-center justify-center gap-2"
                    >
                      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : (initialData ? 'Update_Matrix' : 'Commit_Experience')}
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Right: Live Preview */}
            <div className="hidden lg:block w-80 bg-zinc-800 p-8 border-l border-white/10">
              <h3 className="font-mono text-[10px] uppercase text-white/30 mb-8 tracking-widest">Live_Preview</h3>
              <div className="spatial-card aspect-[3/4] relative overflow-hidden group">
                <img src={formData.coverImage} className="w-full h-full object-cover opacity-50" />
                <div className="absolute inset-0 bg-gradient-to-t from-black p-6 flex flex-col justify-end">
                  <p className="font-mono text-[8px] uppercase text-accent-primary mb-2">{formData.category}</p>
                  <h4 className="font-display font-bold text-xl uppercase leading-tight">{formData.title || 'Untitled_Experience'}</h4>
                </div>
              </div>
              <div className="mt-8 space-y-4">
                <div className="flex justify-between font-mono text-[9px] uppercase text-white/30">
                  <span>Capacity</span>
                  <span>0 / {formData.capacity}</span>
                </div>
                <div className="h-1 bg-white/10 rounded-full" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default EventForm;
