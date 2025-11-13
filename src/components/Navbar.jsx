import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Code, 
  Calendar, 
  Clock, 
  User, 
  LogOut,
  Menu,
  X,
  Settings
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const navigation = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Hackathons', path: '/hackathons', icon: Code },
    { name: 'Events', path: '/events', icon: Calendar },
    { name: 'Upcoming', path: '/upcoming', icon: Clock },
    { name: 'My Events', path: '/my-events', icon: User },
    { name: 'Profile', path: '/profile', icon: User },
    { name: 'Pro Membership', path: '/pro-membership', icon: User },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card backdrop-blur-md bg-[#000000] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-[#c2c391] to-[#c2c391] rounded-lg flex items-center justify-center">
              <Code className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-[#c2c391]">GORODOK</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => {
              const IconComponent = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-[#c2c391]/20 text-[#c2c391] shadow-glow'
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <IconComponent className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.name}</span>
                </Link>
              );
            })}
          </div>

          {/* User Profile Dropdown - Desktop */}
          {user && (
            <div className="hidden md:block">
              <div 
                className="relative"
                onMouseEnter={() => setProfileOpen(true)}
                onMouseLeave={() => setProfileOpen(false)}
              >
                {/* Profile Button */}
                <button
                  className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-white/10 transition-all duration-200 focus:outline-none"
                >
                  <div className="w-9 h-9 rounded-full bg-[#c2c391] flex items-center justify-center font-bold text-[#26260d] text-lg border-2 border-[#c2c391]">
                    {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                  <span className="text-sm text-gray-300 font-medium">{user?.name}</span>
                </button>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-2 w-72 bg-[#12121a] rounded-lg border border-[#c2c391]/20 shadow-xl shadow-black/50 overflow-hidden"
                    >
                      {/* User Info Header */}
                      <div className="bg-gradient-to-r from-[#c2c391]/20 to-transparent p-4 border-b border-[#c2c391]/20">
                        <div className="flex items-center mb-2">
                          <div className="w-12 h-12 rounded-full bg-[#c2c391] flex items-center justify-center font-bold text-[#26260d] text-xl mr-3 shadow-lg">
                            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                          </div>
                          <div className="flex-1">
                            <div className="font-semibold text-[#c2c391] text-lg">{user?.name}</div>
                            <div className="text-xs text-gray-400 truncate">{user?.email}</div>
                          </div>
                        </div>
                      </div>

                      {/* User Details */}
                      <div className="p-4 space-y-2 text-sm">
                        <div className="flex justify-between py-1">
                          <span className="text-gray-400">Mobile:</span>
                          <span className="text-gray-200 font-medium">{user?.mobile}</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span className="text-gray-400">Type:</span>
                          <span className="text-gray-200 font-medium capitalize">{user?.userType}</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span className="text-gray-400">Domain:</span>
                          <span className="text-gray-200 font-medium">{user?.domain}</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span className="text-gray-400">Course:</span>
                          <span className="text-gray-200 font-medium">{user?.course}</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span className="text-gray-400">Passout Year:</span>
                          <span className="text-gray-200 font-medium">{user?.passoutYear}</span>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="p-3 bg-[#0a0a0f] border-t border-[#c2c391]/20 space-y-2">
                        <button
                          className="w-full flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#c2c391] text-[#25250d] font-semibold hover:bg-[#a8aa7d] transition-all duration-200 shadow-md"
                          onClick={() => {
                            setProfileOpen(false);
                            navigate('/profile');
                          }}
                        >
                          <Settings className="w-4 h-4 mr-2" />
                          Edit Profile
                        </button>
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center justify-center px-4 py-2.5 rounded-lg bg-red-500/10 text-red-400 font-semibold hover:bg-red-500/20 transition-all duration-200 border border-red-500/20"
                        >
                          <LogOut className="w-4 h-4 mr-2" />
                          Logout
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          )}

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-400 hover:text-white transition-colors duration-200"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-[#000000] backdrop-blur-md border-t border-white/10"
        >
          <div className="px-4 py-2 space-y-1">
            {navigation.map((item) => {
              const IconComponent = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center space-x-3 px-3 py-3 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-[#c2c391]/20 text-[#c2c391]'
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <IconComponent className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              );
            })}

            {/* Mobile Profile Section */}
            {user && (
              <div className="pt-4 mt-2 border-t border-white/10">
                <div className="bg-[#c2c391]/10 rounded-lg p-4 mb-3">
                  <div className="flex items-center mb-3">
                    <div className="w-10 h-10 rounded-full bg-[#c2c391] text-[#25250d] font-bold flex items-center justify-center text-lg">
                      {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                    <div className="ml-3">
                      <div className="font-semibold text-[#c2c391]">{user?.name}</div>
                      <div className="text-xs text-gray-400">{user?.email}</div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-400 space-y-1">
                    <div><span className="text-[#c2c391]">Mobile:</span> {user?.mobile}</div>
                    <div><span className="text-[#c2c391]">Domain:</span> {user?.domain}</div>
                    <div><span className="text-[#c2c391]">Course:</span> {user?.course}</div>
                  </div>
                </div>
                <button
                  className="w-full flex items-center justify-center px-3 py-2.5 mb-2 rounded-lg bg-[#c2c391] text-[#25250d] font-semibold hover:bg-[#a8aa7d] transition"
                  onClick={() => {
                    setIsOpen(false);
                    navigate('/profile');
                  }}
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Edit Profile
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center px-3 py-2.5 rounded-lg bg-red-500/10 text-red-400 font-semibold hover:bg-red-500/20 transition border border-red-500/20"
                >
                  <LogOut className="w-5 h-5 mr-2" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
