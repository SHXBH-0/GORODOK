import React from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, X } from 'lucide-react';

const FilterControls = ({ 
  searchTerm, 
  onSearchChange, 
  selectedRegion, 
  onRegionChange, 
  selectedType, 
  onTypeChange,
  eventTypes,
  onClearFilters 
}) => {
  const hasActiveFilters = selectedRegion !== 'all' || selectedType !== 'all' || searchTerm !== '';

  // As requested, here is a static list of main Indian cities famous for colleges
  const collegeCities = [
    "Bangalore",
    "Delhi",
    "Mumbai",
    "Pune",
    "Chennai",
    "Hyderabad",
    "Kolkata",
    "Indore",
    "Jaipur",
    "Kota"
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 mb-8"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-[#c2c391]" />
          <h3 className="text-lg font-semibold text-white">Filters</h3>
        </div>

        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="flex items-center space-x-1 text-gray-400 hover:text-white transition-colors duration-200"
          >
            <X className="w-4 h-4" />
            <span className="text-sm">Clear</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search events..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-[#c2c391] focus:ring-2 focus:ring-[#c2c391] transition-all duration-300"
          />
        </div>

        {/* Region Filter - UPDATED */}
        <div>
          <select
            value={selectedRegion}
            onChange={(e) => onRegionChange(e.target.value)}
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:border-[#c2c391] focus:ring-2 focus:ring-[#c2c391] transition-all duration-300"
          >
            {/* Changed "All Regions" to "All Cities" */}
            <option value="all">All Cities</option>
            {collegeCities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>
      </div>
    </motion.div>
  );
};

export default FilterControls;
