import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import EventCard from '../components/EventCard';
import FilterControls from '../components/FilterControls';
import { eventsData, regions, eventTypes } from '../data/events';
import { useAuth } from '../contexts/AuthContext';
import PixelBlast from './Particles/Particles';

const Events = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedType, setSelectedType] = useState('conference');
  const { registerForEvent } = useAuth();

  const filteredEvents = useMemo(() => {
    return eventsData.filter(event => {
      const matchesSearch = event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           event.location.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesRegion = selectedRegion === 'all' || event.region === selectedRegion;
      const matchesType = selectedType === 'all' || event.type === selectedType;

      return matchesSearch && matchesRegion && matchesType;
    });
  }, [searchTerm, selectedRegion, selectedType]);

  const conferences = filteredEvents.filter(event => event.type === 'conference');

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedRegion('all');
    setSelectedType('conference');
  };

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
          Tech <span className="text-[#c2c391] glow-[#c2c391]">Events & Conferences</span>
        </h1>
        <p className="text-gray-400">
          Join conferences, workshops, and tech meetups to expand your knowledge
        </p>
      </motion.div>

      <FilterControls
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedRegion={selectedRegion}
        onRegionChange={setSelectedRegion}
        selectedType={selectedType}
        onTypeChange={setSelectedType}
        regions={regions}
        eventTypes={eventTypes}
        onClearFilters={handleClearFilters}
      />

      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="text-gray-400">
            {conferences.length} event{conferences.length !== 1 ? 's' : ''} found
          </span>
        </div>
      </div>

      {conferences.length > 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {conferences.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <EventCard 
                event={event} 
                onRegister={registerForEvent}
              />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-16"
        >
          <div className="text-6xl mb-4">📅</div>
          <h3 className="text-xl font-semibold text-white mb-2">No events found</h3>
          <p className="text-gray-400 mb-6">
            Try adjusting your filters or search terms
          </p>
          <button
            onClick={handleClearFilters}
            className="btn-3d bg-gradient-to-r from-[#c2c391] to-[#c2c391] text-white px-6 py-3 rounded-lg hover:shadow-glow"
          >
            Clear Filters
          </button>
        </motion.div>
      )}
      </div>
    </div>
  );
};
export default Events;