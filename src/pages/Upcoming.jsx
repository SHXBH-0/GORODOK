import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import EventCard from '../components/EventCard';
import { eventsData } from '../data/events';
import { useAuth } from '../contexts/AuthContext';
import { Clock, Calendar } from 'lucide-react';
import PixelBlast from './Particles/Particles';

const Upcoming = () => {
  const [timeFilter, setTimeFilter] = useState('all');
  const { registerForEvent } = useAuth();

  const upcomingEvents = useMemo(() => {
    const today = new Date();
    const filtered = eventsData.filter(event => {
      const eventDate = new Date(event.date);
      const diffTime = eventDate.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (timeFilter === 'week') return diffDays <= 7 && diffDays >= 0;
      if (timeFilter === 'month') return diffDays <= 30 && diffDays >= 0;
      if (timeFilter === 'quarter') return diffDays <= 90 && diffDays >= 0;

      return diffDays >= 0; // All upcoming events
    });

    return filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [timeFilter]);

  const getDaysUntil = (dateString) => {
    const today = new Date();
    const eventDate = new Date(dateString);
    const diffTime = eventDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    if (diffDays < 7) return `${diffDays} days`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks`;
    return `${Math.ceil(diffDays / 30)} months`;
  };

  const timeFilters = [
    { key: 'all', label: 'All Upcoming', count: upcomingEvents.length },
    { key: 'week', label: 'This Week', count: eventsData.filter(e => {
      const days = Math.ceil((new Date(e.date) - new Date()) / (1000 * 60 * 60 * 24));
      return days <= 7 && days >= 0;
    }).length },
    { key: 'month', label: 'This Month', count: eventsData.filter(e => {
      const days = Math.ceil((new Date(e.date) - new Date()) / (1000 * 60 * 60 * 24));
      return days <= 30 && days >= 0;
    }).length },
    { key: 'quarter', label: 'Next 3 Months', count: eventsData.filter(e => {
      const days = Math.ceil((new Date(e.date) - new Date()) / (1000 * 60 * 60 * 24));
      return days <= 90 && days >= 0;
    }).length }
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Particle background */}
      <PixelBlast
        color="#000000"
        pixelSize={3}
        patternScale={2}
        patternDensity={1}
        variant="circle"
        edgeFade={0.5}
        transparent={true}
        className="fixed inset-0 w-full h-full pointer-events-none z-0"
        style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh' }}
      />
    <div className="max-w-7xl mx-auto py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-white mb-2">
          <span className="text-[#c2c391] glow-[#c2c391]">Upcoming</span> Events
        </h1>
        <p className="text-gray-400">
          Don't miss out on these exciting events coming up soon
        </p>
      </motion.div>

      {/* Time Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-2 mb-8 inline-block"
      >
        <div className="flex space-x-1">
          {timeFilters.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setTimeFilter(filter.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                timeFilter === filter.key
                  ? 'bg-gradient-to-r from-[#c2c391] text-white shadow-glow'
                  : 'text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {filter.label} ({filter.count})
            </button>
          ))}
        </div>
      </motion.div>

      {upcomingEvents.length > 0 ? (
        <div className="space-y-8">
          {/* Timeline View */}
          <div className="space-y-6">
            {upcomingEvents.map((event, index) => {
              const daysUntil = getDaysUntil(event.date);
              const isUrgent = Math.ceil((new Date(event.date) - new Date()) / (1000 * 60 * 60 * 24)) <= 7;

              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start space-x-6"
                >
                  {/* Timeline indicator */}
                  <div className="flex flex-col items-center">
                    <div className={`w-4 h-4 rounded-full ${
                      isUrgent ? 'bg-red-400 animate-pulse' : 'bg-[#c2c391]'
                    }`} />
                    {index < upcomingEvents.length - 1 && (
                      <div className="w-0.5 h-20 bg-gradient-to-b from-[#c2c391]/50 to-transparent mt-2" />
                    )}
                  </div>

                  {/* Event card */}
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                        isUrgent
                          ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                          : 'bg-[#c2c391]/20 text-[#c2c391] border border-[#c2c391]'
                      }`}>
                        <Clock className="w-4 h-4 inline mr-1" />
                        {daysUntil}
                      </div>
                      <span className="text-gray-400 text-sm">
                        {new Date(event.date).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </span>
                    </div>

                    <div className="w-full max-w-md">
                      <EventCard event={event} onRegister={registerForEvent} />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-16"
        >
          <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No upcoming events</h3>
          <p className="text-gray-400 mb-6">
            {timeFilter === 'all' 
              ? "There are no upcoming events at this time" 
              : `No events found for the selected time period`
            }
          </p>
          <button
            onClick={() => setTimeFilter('all')}
            className="btn-3d bg-gradient-to-r from-[#c2c391] text-white px-6 py-3 rounded-lg hover:shadow-glow"
          >
            View All Upcoming
          </button>
        </motion.div>
      )}
    </div>
    </div>
  );
};

export default Upcoming;