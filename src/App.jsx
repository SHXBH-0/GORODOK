import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Hackathons from './pages/Hackathons';
import Events from './pages/Events';
import Upcoming from './pages/Upcoming';
import MyEvents from './pages/MyEvents';
import ProMembership from './pages/ProMembership';
import Profile from './pages/profile';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-[#000000] to-[#000000]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/*" element={
              <ProtectedRoute>
                <Layout>
                  <Routes>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/hackathons" element={<Hackathons />} />
                    <Route path="/events" element={<Events />} />
                    <Route path="/upcoming" element={<Upcoming />} />
                    <Route path="/my-events" element={<MyEvents />} />
                    <Route path="/pro-membership" element={<ProMembership />} />
                    <Route path="/profile" element={<Profile />} />
                  </Routes>
                </Layout>
              </ProtectedRoute>
            } />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;