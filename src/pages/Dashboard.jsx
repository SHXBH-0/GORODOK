import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Calendar, MapPin, TrendingUp, Award, Users, Clock, Star } from 'lucide-react';
import PixelBlast from './Particles/Particles';
import { useAuth } from '../contexts/AuthContext';
import { eventsData } from '../data/events';

// --- Reusable StatCard Component ---
const StatCard = ({ icon: Icon, title, value, color, description }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="glass-card p-6 hover:shadow-glow transition-all duration-300"
  >
    <div className="flex items-center justify-between mb-4">
      <div className={`w-12 h-12 bg-gradient-to-r ${color} rounded-lg flex items-center justify-center flex-shrink-0`}>
        <Icon className="w-6 h-6 text-[#c2c391]" />
      </div>
      <div className="text-right">
        <div className="text-2xl font-bold text-[#c2c391]">{value}</div>
        <div className="text-sm text-[#c2c391]">{description}</div>
      </div>
    </div>
    <h3 className="text-lg font-semibold text-white truncate">{title}</h3>
  </motion.div>
);

// --- Registered Events List Component ---
const RegisteredEventsList = ({ events }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.2 }}
    className="glass-card p-6 lg:col-span-2"
  >
    <h2 className="text-xl font-semibold text-[#c2c391] mb-6 flex items-center">
      <TrendingUp className="w-5 h-5 mr-2 text-[#c2c391]" />
      Your Registered Events
    </h2>
    {events.length > 0 ? (
      <div className="space-y-4">
        {events.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            className="flex items-center space-x-4 p-4 bg-white/[.07] rounded-lg hover:bg-[#c2c391]/10 transition-all duration-200"
          >
            <div className="w-12 h-12 bg-gradient-to-r from-[#c2c391]  rounded-lg flex items-center justify-center flex-shrink-0">
              <Calendar className="w-6 h-6 text-[#c2c391]" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-white truncate">{event.name}</h3>
              <div className="flex items-center text-sm text-[#c2c391] mt-1">
                <MapPin className="w-3 h-3 mr-1.5 flex-shrink-0" />
                <span className="truncate">{event.location}</span>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-xs text-[#c2c391] mb-1">{new Date(event.date).toLocaleDateString()}</p>
              <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                event.type === 'hackathon'
                  ? 'bg-[#c2c391]/30 text-[#c2c391]'
                  : 'bg-[#c2c391]/30 text-[#c2c391]'
              }`}>
                {event.type}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    ) : (
      <div className="text-center py-8">
        <Calendar className="w-16 h-16 text-[#c2c391] mx-auto mb-4" />
        <p className="text-[#c2c391]">No registered events yet</p>
        <p className="text-sm text-[#c2c391]">Start exploring hackathons to get started!</p>
      </div>
    )}
  </motion.div>
);

// --- Achievements Card Component ---
const AchievementsCard = ({ user }) => {
  const userStats = {
    wins: user?.stats?.wins || 0,
    topRank: user?.stats?.topRank || 'N/A',
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="glass-card p-6 lg:col-span-1 h-full"
    >
      <h2 className="text-xl font-semibold text-[#c2c391] mb-6 flex items-center">
        <Award className="w-5 h-5 mr-2 text-[#c2c391]" />
        Achievements
      </h2>
      <div className="space-y-5">
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 bg-[#c2c391]/20 rounded-lg flex items-center justify-center">
            <Star className="w-5 h-5 text-[#c2c391]" />
          </div>
          <div>
            <p className="text-sm text-[#c2c391]">Hackathon Wins</p>
            <p className="text-lg font-semibold text-[#c2c391]">{userStats.wins}</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 bg-[#c2c391]/20 rounded-lg flex items-center justify-center">
            <Trophy className="w-5 h-5 text-[#c2c391]" />
          </div>
          <div>
            <p className="text-sm text-[#c2c391]">Completed</p>
            <p className="text-lg font-semibold text-[#c2c391]">{user?.stats?.eventsCompleted || 0}</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 bg-[#c2c391]/25 rounded-lg flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-[#c2c391]" />
          </div>
          <div>
            <p className="text-sm text-[#c2c391]">Best Rank</p>
            <p className="text-lg font-semibold text-[#c2c391]">{userStats.topRank}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalEvents: 0,
    registeredEvents: 0,
    upcomingEvents: 0,
    completedEvents: 0,
  });

  useEffect(() => {
    const today = new Date();
    const upcomingEvents = eventsData.filter(event => new Date(event.date) > today);
    const registeredEvents = eventsData.filter(event => user?.registeredEvents?.includes(event.id));
    setStats({
      totalEvents: eventsData.length,
      registeredEvents: registeredEvents.length,
      upcomingEvents: upcomingEvents.length,
      completedEvents: user?.stats?.eventsCompleted || 0,
    });
  }, [user]);

  const recentEvents = useMemo(() => (
    eventsData.filter(event => user?.registeredEvents?.includes(event.id)).slice(0, 3)
  ), [user]);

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
      {/* Optional accent shapes */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#c2c391]/20 rounded-full blur-xl floating"></div>
        <div className="absolute top-40 right-20 w-48 h-48 bg-[#c2c391]/20 rounded-full blur-xl floating" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-40 left-1/4 w-24 h-24 bg-white/10 rounded-full blur-xl floating" style={{ animationDelay: '4s' }}></div>
      </div>
      {/* Dashboard content */}
      <div className="relative z-20 max-w-7xl mx-auto p-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-[#c2c391] mb-2">
            HEY!{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#c2c391]  to-[#c2c391]">
              {user?.name ? user.name : ''}
            </span>
            {' '}👋
          </h1>
          <p className="text-[#c2c391]">
            Here's what's happening in your hackathon journey
          </p>
        </motion.div>
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={Calendar}
            title="Total Events"
            value={stats.totalEvents}
            color="from-[#c2c391]/20 to-[#c2c391]/20"
            description="Available"
          />
          <StatCard
            icon={Users}
            title="Registered"
            value={stats.registeredEvents}
            color="from-[#c2c391]/20 to-[#c2c391]/20"
            description="Events"
          />
          <StatCard
            icon={Clock}
            title="Upcoming"
            value={stats.upcomingEvents}
            color="from-[#c2c391]/20 to-[#c2c391]/20"
            description="This month"
          />
          <StatCard
            icon={Trophy}
            title="Completed"
            value={stats.completedEvents}
            color="from-[#c2c391]/20 to-[#c2c391]/20"
            description="Hackathons"
          />
        </div>
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <RegisteredEventsList events={recentEvents} />
          <AchievementsCard user={user} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
