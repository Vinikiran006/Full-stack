import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { adminService, eventService } from '../services/api';
import { toast } from 'react-toastify';
import { 
  Plus, 
  Users, 
  Calendar, 
  Activity, 
  TrendingUp, 
  Trash2, 
  Edit3, 
  Download,
  Search
} from 'lucide-react';
import EventForm from '../components/EventForm';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await adminService.getStats();
      setStats(res.data);
    } catch (err) {
      toast.error("Failed to fetch terminal data");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("ARE_YOU_SURE? THIS_ACTION_IS_IRREVERSIBLE.")) return;
    try {
      await eventService.delete(id);
      toast.success("Event purged from matrix");
      fetchStats();
    } catch (err) {
      toast.error("Failed to delete event");
    }
  };

  const handleEdit = (event) => {
    // Format date for datetime-local input
    const formattedDate = new Date(event.date).toISOString().slice(0, 16);
    setEditingEvent({ ...event, date: formattedDate });
    setIsModalOpen(true);
  };

  const openNewEvent = () => {
    setEditingEvent(null);
    setIsModalOpen(true);
  };

  if (loading) return <div className="h-screen flex items-center justify-center font-mono text-xs">INITIALIZING_CONSOLE...</div>;

  return (
    <div className="pt-32 pb-20 px-6 max-w-[1600px] mx-auto">
      <div className="flex justify-between items-end mb-16">
        <div>
          <h1 className="editorial-heading !text-6xl md:!text-8xl">Console</h1>
          <p className="font-mono text-xs uppercase tracking-[0.5em] text-white/30 mt-4">System_Status: Operational_</p>
        </div>
        <button 
          onClick={openNewEvent}
          className="glass-button flex items-center gap-2 group pointer-events-auto"
        >
          <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
          New_Event
        </button>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 grid-rows-auto gap-6">
        {/* Stat 1: Total Events */}
        <div className="md:col-span-4 spatial-card p-8 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="w-12 h-12 rounded-2xl bg-accent-primary/10 flex items-center justify-center text-accent-primary">
              <Calendar className="w-6 h-6" />
            </div>
            <span className="font-mono text-[10px] text-accent-vibrant">+12%</span>
          </div>
          <div className="mt-8">
            <p className="font-mono text-[10px] uppercase text-white/30 mb-2">Total_Active_Events</p>
            <h2 className="font-display font-black text-6xl">{stats.totalEvents}</h2>
          </div>
        </div>

        {/* Stat 2: Total Participants */}
        <div className="md:col-span-4 spatial-card p-8 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="w-12 h-12 rounded-2xl bg-accent-secondary/10 flex items-center justify-center text-accent-secondary">
              <Users className="w-6 h-6" />
            </div>
            <span className="font-mono text-[10px] text-accent-vibrant">LIVE</span>
          </div>
          <div className="mt-8">
            <p className="font-mono text-[10px] uppercase text-white/30 mb-2">Confirmed_Participants</p>
            <h2 className="font-display font-black text-6xl">{stats.totalParticipants}</h2>
          </div>
        </div>

        {/* Stat 3: Recent Activity */}
        <div className="md:col-span-4 md:row-span-2 spatial-card p-8 overflow-hidden">
          <h3 className="font-display font-bold text-xl uppercase mb-8 flex items-center gap-3">
            <Activity className="w-5 h-5 text-accent-primary" />
            Neural_Feed
          </h3>
          <div className="space-y-6">
            {stats.recentActivity.map((act, i) => (
              <div key={i} className="flex gap-4 items-start pb-6 border-b border-white/5 last:border-0">
                <div className="w-2 h-2 rounded-full bg-accent-primary mt-2" />
                <div>
                  <p className="font-mono text-[10px] uppercase text-white/80">
                    <span className="text-accent-primary">{act.name}</span> registered for {act.eventId.title}
                  </p>
                  <p className="font-mono text-[9px] uppercase text-white/20 mt-1">
                    {new Date(act.registeredAt).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Big Table/List Section */}
        <div className="md:col-span-8 spatial-card p-8">
          <div className="flex justify-between items-center mb-12">
            <h3 className="font-display font-bold text-xl uppercase">Event_Fleet</h3>
            <div className="flex gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-white/30" />
                <input 
                  type="text" 
                  placeholder="FILTER_FLEET"
                  className="bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 font-mono text-[10px] uppercase focus:outline-none"
                />
              </div>
              <button className="p-2 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {stats.registrationsPerEvent.map((ev, i) => (
              <div key={i} className="group p-6 bg-white/5 border border-white/5 hover:border-white/20 rounded-2xl transition-all flex items-center justify-between">
                <div className="flex-1">
                  <h4 className="font-display font-bold text-lg uppercase group-hover:text-accent-primary transition-colors">
                    {ev.title}
                  </h4>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-accent-primary" style={{ width: `${ev.percentage}%` }} />
                    </div>
                    <span className="font-mono text-[10px] text-white/30 uppercase">
                      {ev.count} / {ev.capacity} ({ev.percentage}%)
                    </span>
                  </div>
                </div>
                
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => handleEdit(ev)}
                    className="p-2 hover:text-accent-primary transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleDelete(ev._id)}
                    className="p-2 hover:text-accent-secondary transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <EventForm 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchStats}
        initialData={editingEvent}
      />
    </div>
  );
};

export default AdminDashboard;
