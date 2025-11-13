import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import PixelBlast from './Particles/Particles'; 

const USER_TYPES = ['School Student', 'College Student', 'Fresher', 'Professional'];
const DOMAINS = ['Management', 'Engineering', 'Arts & Science', 'Medicine', 'Law'];
const YEARS = ['2026', '2027', '2028', '2029', '2030', '2031'];
const COURSES = [
  'B.Tech/Bachelor of Technology',
  'B.Sc/Bachelor of Science',
  'B.A/Bachelor of Arts',
  'B.Com/Bachelor of Commerce',
  'MBA/Master of Business Administration',
  'M.Tech/Master of Technology',
  'Others',
];

const Profile = () => {
  const { user, updateProfile, logout } = useAuth(); // Added logout
  const [editOpen, setEditOpen] = useState(false);

  const initialProfile = {
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ')[1] || '',
    email: user?.email || '',
    mobile: user?.mobile || '',
    userType: user?.userType || 'College Student',
    domain: user?.domain || 'Engineering',
    course: user?.course || COURSES[0],
    passoutYear: user?.passoutYear || '2028',
  };
  const [profileData, setProfileData] = useState(initialProfile);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const openEditor = () => {
    setProfileData({
      firstName: user?.name?.split(' ')[0] || '',
      lastName: user?.name?.split(' ')[1] || '',
      email: user?.email || '',
      mobile: user?.mobile || '',
      userType: user?.userType || 'College Student',
      domain: user?.domain || 'Engineering',
      course: user?.course || COURSES[0],
      passoutYear: user?.passoutYear || '2028',
    });
    setError('');
    setMessage('');
    setEditOpen(true);
  };

  const validate = (data) => {
    if (data.firstName.trim().length < 2) return 'First name must be at least 2 characters';
    if (data.lastName.trim().length < 2) return 'Last name must be at least 2 characters';
    if (!data.mobile.match(/^\d{10}$/)) return 'Enter a valid 10-digit mobile number';
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData((d) => ({ ...d, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    const errMsg = validate(profileData);
    if (errMsg) {
      setError(errMsg);
      return;
    }
    setLoading(true);
    try {
      await updateProfile({
        name: profileData.firstName + ' ' + profileData.lastName,
        mobile: profileData.mobile,
        userType: profileData.userType,
        domain: profileData.domain,
        course: profileData.course,
        passoutYear: profileData.passoutYear,
      });
      setMessage('Profile updated successfully!');
      setEditOpen(false);
    } catch (err) {
      setError('Could not update profile. Try again.');
    } finally {
      setLoading(false);
    }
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
      {/* Accent shapes */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#c2c391]/20 rounded-full blur-xl floating"></div>
        <div className="absolute top-40 right-20 w-48 h-48 bg-[#c2c391]/20 rounded-full blur-xl floating" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-40 left-1/4 w-24 h-24 bg-white/10 rounded-full blur-xl floating" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Profile Card */}
      <div className="relative z-20 max-w-xl mx-auto py-20 px-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card w-full max-w-lg mx-auto p-8 rounded-lg shadow-lg flex flex-col items-center"
        >
          <div className="w-36 h-16 rounded-full bg-gradient-to-r from-[#c2c391]/70 to-[#c2c391]/70 flex items-center justify-center font-bold text-[#26260d] text-2xl mb-3 shadow">
            {user?.name?.charAt(0)?.toUpperCase() || 'PROFILE'}
          </div>
          <h2 className="text-2xl font-bold text-[#c2c391] mb-1">{user?.name}</h2>
          <div className="text-[#c2c391] text-sm mb-4">{user?.email}</div>
          <div className="w-full space-y-3 text-[#c2c391] text-[15px]">
            <div className="flex justify-between">
              <span className="text-gray-400">Mobile:</span>
              <span className="font-medium">{user?.mobile || '-'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">User Type:</span>
              <span>{user?.userType || '-'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Domain:</span>
              <span>{user?.domain || '-'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Course:</span>
              <span>{user?.course || '-'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Passout Year:</span>
              <span>{user?.passoutYear || '-'}</span>
            </div>
          </div>
          
          <button
            onClick={openEditor}
            className="mt-2 w-full px-4 py-2 rounded-lg font-semibold bg-gradient-to-r from-[#c2c391] to-[#e5e4b7] text-[#20200b] hover:bg-[#a8aa7d] transition-colors"
          >
            Edit Profile
          </button>
          {/* Logout Button */}
          <button
            onClick={logout}
            className="mt-6 mb-2 w-full px-4 py-2 rounded-lg font-semibold bg-gradient-to-r from-red-300 to-red-400 text-[#20200b] hover:bg-red-500 transition-colors"
          >
            Logout
          </button>
          {message && <div className="message-box mt-3 text-[#c2c391]">{message}</div>}
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
