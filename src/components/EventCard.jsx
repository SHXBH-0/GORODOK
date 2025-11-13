import React from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Calendar, 
  Clock, 
  ExternalLink, 
  Trophy,
  Users
} from 'lucide-react';

const EventCard = ({ event, onRegister }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getTypeColor = (type) => {
    return type === 'hackathon' 
      ? 'bg-pink-500/20 text-pink-400 border-pink-500/30' 
      : 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-6 h-full flex flex-col shadow-2xl transition-all duration-300"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white mb-2 line-clamp-2">
            {event.name}
          </h3>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="px-2 py-1 rounded-full text-xs border bg-[#c2c391] text-[#c2c391] border-[#c2c391]">
              {event.city}
            </span>
            <span className={`px-2 py-1 rounded-full text-xs border ${getTypeColor(event.type)}`}>
              {event.type}
            </span>
          </div>
        </div>
      </div>

      {/* Event Details */}
      <div className="space-y-3 mb-4 flex-1">
        <div className="flex items-center text-gray-300 text-sm">
          <Calendar className="w-4 h-4 mr-2 text-[#c2c391]" />
          <span>{formatDate(event.date)}</span>
        </div>

        <div className="flex items-center text-gray-300 text-sm">
          <MapPin className="w-4 h-4 mr-2 text-[#c2c391]" />
          <span className="line-clamp-1">{event.location}</span>
        </div>

        <div className="flex items-center text-gray-300 text-sm">
          <Clock className="w-4 h-4 mr-2 text-[#c2c391]" />
          <span>Deadline: {formatDate(event.deadline)}</span>
        </div>

        {event.prize !== 'N/A' && (
          <div className="flex items-center text-gray-300 text-sm">
            <Trophy className="w-4 h-4 mr-2 text-[#c2c391]" />
            <span>{event.prize}</span>
          </div>
        )}

        <div className="flex items-center text-gray-300 text-sm">
          <Users className="w-4 h-4 mr-2 text-[#c2c391]" />
          <span>{event.participants} participants</span>
        </div>

        <p className="text-gray-400 text-sm line-clamp-3 mt-3">
          {event.description}
        </p>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1 mb-4">
        {event.tags.slice(0, 3).map((tag, index) => (
          <span
            key={index}
            className="px-2 py-1 bg-white/10 text-gray-300 rounded text-xs"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Action Button */}
      <motion.a
        href={event.registrationLink}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="btn-3d bg-gradient-to-r from-[#c2c391] to-[#c2c391] text-white px-4 py-3 rounded-lg font-medium text-center flex items-center justify-center space-x-2 hover:shadow-glow transition-all duration-200"
        onClick={() => onRegister && onRegister(event.id)}
      >
        <span>Register Now</span>
        <ExternalLink className="w-4 h-4" />
      </motion.a>
    </motion.div>
  );
};

export default EventCard;
