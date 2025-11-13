import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Trophy, 
  Clock, 
  CheckCircle, 
  XCircle,
  ExternalLink,
  Star,
  Award
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { eventsData } from '../data/events';
import PixelBlast from './Particles/Particles';

const MyEvents = () => {
  const [activeTab, setActiveTab] = useState('registered');
  const { user } = useAuth();

  const userEvents = useMemo(() => {
    const registered = eventsData.filter(event => 
      user?.registeredEvents?.includes(event.id)
    );

    const today = new Date();

    return {
      registered,
      upcoming: registered.filter(event => new Date(event.date) > today),
      completed: registered.filter(event => new Date(event.date) <= today),
      total: registered.length
    };
  }, [user]);

  const getEventStatus = (event) => {
    const today = new Date();
    const eventDate = new Date(event.date);
    const deadlineDate = new Date(event.deadline);

    if (eventDate < today) return 'completed';
    if (deadlineDate < today) return 'missed';
    return 'registered';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'registered': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'missed': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return CheckCircle;
      case 'registered': return Clock;
      case 'missed': return XCircle;
      default: return Clock;
    }
  };

  const tabs = [
    { 
      id: 'registered', 
      label: 'All Events', 
      count: userEvents.total,
      events: userEvents.registered 
    },
    { 
      id: 'upcoming', 
      label: 'Upcoming', 
      count: userEvents.upcoming.length,
      events: userEvents.upcoming 
    },
    { 
      id: 'completed', 
      label: 'Completed', 
      count: userEvents.completed.length,
      events: userEvents.completed 
    }
  ];

  const currentEvents = tabs.find(tab => tab.id === activeTab)?.events || [];

  return (
    <div className="relative min-h-screen overflow-hidden">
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
            My <span className="text-[#c2c391] glow-[#c2c391]">Event Journey</span>
          </h1>
          <p className="text-gray-400">
            Track your hackathon progress and achievements
          </p>
        </motion.div>

        {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-white">{userEvents.total}</div>
              <div className="text-sm text-gray-400">Total Events</div>
            </div>
            <Calendar className="w-8 h-8 text-[#c2c391]" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-white">{userEvents.upcoming.length}</div>
              <div className="text-sm text-gray-400">Upcoming</div>
            </div>
            <Clock className="w-8 h-8 text-[#c2c391]" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-white">{userEvents.completed.length}</div>
              <div className="text-sm text-gray-400">Completed</div>
            </div>
            <CheckCircle className="w-8 h-8 text-green-400" />
          </div>
        </motion.div>
      </div>

      {/* Tab Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card p-2 mb-8 inline-block"
      >
        <div className="flex space-x-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-[#c2c391] text-white shadow-glow'
                  : 'text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </motion.div>

      {/* Events List */}
      {currentEvents.length > 0 ? (
        <div className="space-y-4">
          {currentEvents.map((event, index) => {
            const status = getEventStatus(event);
            const StatusIcon = getStatusIcon(status);

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="glass-card p-6 hover:shadow-glow transition-all duration-300"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <h3 className="text-xl font-semibold text-white">{event.name}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm border ${getStatusColor(status)}`}>
                        <StatusIcon className="w-4 h-4 inline mr-1" />
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </span>
                    </div>

                    <p className="text-gray-400 mb-4 line-clamp-2">{event.description}</p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div className="flex items-center text-gray-300">
                        <Calendar className="w-4 h-4 mr-2 text-[#c2c391]" />
                        <span>{new Date(event.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center text-gray-300">
                        <Trophy className="w-4 h-4 mr-2 text-yellow-400" />
                        <span>{event.prize}</span>
                      </div>
                      <div className="flex items-center text-gray-300">
                        <Clock className="w-4 h-4 mr-2 text-#c2c391" />
                        <span>Deadline: {new Date(event.deadline).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="ml-6">
                    <a
                      href={event.registrationLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-3d bg-white/10 text-white border border-white/20 px-4 py-2 rounded-lg hover:bg-white/20 flex items-center space-x-2"
                    >
                      <span>View Event</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center py-16"
        >
          <Award className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">
            {activeTab === 'registered' ? 'No events registered yet' : 
             activeTab === 'upcoming' ? 'No upcoming events' : 'No completed events'}
          </h3>
          <p className="text-gray-400 mb-6">
            {activeTab === 'registered' 
              ? "Start exploring hackathons to begin your journey!" 
              : activeTab === 'upcoming'
              ? "All your registered events have passed or you haven't registered for any upcoming events"
              : "Complete some hackathons to see them here"
            }
          </p>
        </motion.div>
      )}
      </div>
    </div>
  );
};

export default MyEvents;