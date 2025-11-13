import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PixelBlast from './Particles/Particles';
import { ArrowRight, Code, Globe, Users, Trophy } from 'lucide-react';
import Particles from './Particles/Particles';

const Home = () => {
  const features = [
    {
      icon: Globe,
      title: "Global Events",
      description: "Hackathons and tech events from around the world"
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Connect with fellow developers and innovators"
    },
    {
      icon: Trophy,
      title: "Track Progress",
      description: "Monitor your hackathon journey and achievements"
    }
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[#000000] to-[#000000]">
      {/* Rest of the code remains the same */}
      <Particles
        color="#FFFFFF"
        pixelSize={3}
        patternScale={2}
        patternDensity={1}
        variant="circle"
        edgeFade={0.5}
        transparent={true}
        className="fixed inset-0 w-full h-full pointer-events-none z-0"
        style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh' }}
      />

      {/* Optional floating shapes - can keep or remove */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-beige rounded-full blur-xl floating"></div>
        <div className="absolute top-40 right-20 w-48 h-48 bg-beige rounded-full blur-xl floating" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-40 left-1/4 w-24 h-24 bg-clean-white/10 rounded-full blur-xl floating" style={{animationDelay: '4s'}}></div>
      </div>

      <nav className="relative z-20 p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-beige rounded-lg flex items-center justify-center">
            <Code className="w-6 h-6 text-gray-500" />
          </div>
          <span className="text-2xl font-bold gradient-text bg-gradient-to-r from-beige to-beige bg-clip-text text-transparent">GORODOK</span>
            </div>
            <Link 
          to="/login"
          className="btn-3d bg-gradient-to-r from-beige  text-white px-6 py-3 rounded-lg hover:shadow-glow"
            >
          Get Started
            </Link>
          </div>
        </nav>

        <div className="relative z-20 max-w-7xl mx-auto px-6 py-20">
          <div className="text-center">
            <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold text-gray-600 mb-6"
            >
          Track Your{' '}
          <span className="gradient-text bg-gradient-to-r from-beige to-beige bg-clip-text text-transparent">
            Hackathon
          </span>
          <br />
          Journey
            </motion.h1>

            <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto"
            >
          Discover amazing hackathons, track your progress, and connect with the global developer community.
          Experience the future of event management.
            </motion.p>

            <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
          <Link 
            to="/login"
            className="btn-3d bg-gradient-to-r from-#c2c391  text-white px-8 py-4 rounded-xl text-lg font-semibold flex items-center space-x-2 hover:shadow-glow-lg"
          >
            <span>Start Exploring</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
            </motion.div>
          </div>

          {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-1 gap-8 mt-20"
        >
          <div className="text-center">
            <div className="text-4xl font-bold gradient-text bg-gradient-to-r from-#c2c391  bg-clip-text text-transparent mb-2">10+</div>
            <div className="text-gray-600">Active Hackathons</div>
          </div>
          
        </motion.div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-600 mb-4">
            Why Choose <span className="gradient-text bg-gradient-to-r from-beige to-beige bg-clip-text text-transparent">GORODOK</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience the most advanced hackathon tracking platform.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 + index * 0.1 }}
                className="glass-card p-6 hover:shadow-glow transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-#c2c391 rounded-lg flex items-center justify-center mb-4">
                  <IconComponent className="w-6 h-6 text-gray-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-600 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="relative z-20 max-w-4xl mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="glass-card p-12"
        >
          <h2 className="text-3xl font-bold text-gray-600 mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of developers tracking their hackathon adventures with style.
          </p>
          <Link 
            to="/login"
            className="btn-3d bg-gradient-to-r from-#c2c391  text-white px-8 py-4 rounded-xl text-lg font-semibold inline-flex items-center space-x-2 hover:shadow-glow-lg"
          >
            <span>Get Started Now</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
