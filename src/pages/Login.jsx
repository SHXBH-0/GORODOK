import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PixelBlast from './Particles/Particles'; // Assuming you have this file
import { Eye, EyeOff, User, Mail, Lock, Code, Phone, MessageSquare } from 'lucide-react';
import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';
import { auth } from '../firebase';
import { useAuth } from '../contexts/AuthContext';


// --- Constants ---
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
  'Others'
];


const Login = () => {
  const [loginMethod, setLoginMethod] = useState('email');
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);


  // Signup form fields
  const [signupData, setSignupData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    userType: 'College Student',
    domain: 'Engineering',
    course: COURSES[0],
    passoutYear: '2028',
    password: ''
  });


  // Login form fields
  const [formData, setFormData] = useState({ email: '', password: '' });
  
  // Phone auth fields
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');


  // General state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [recaptcha, setRecaptcha] = useState(null);


  const { login, signup } = useAuth();
  const navigate = useNavigate();


  // --- reCAPTCHA Setup ---
  useEffect(() => {
    // Check if window is defined (for server-side rendering)
    if (typeof window !== 'undefined' && !recaptcha) {
      const verifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        'size': 'invisible',
        'callback': (response) => {
          console.log('reCAPTCHA solved');
        },
      });
      setRecaptcha(verifier);
    }
  }, [recaptcha]);


  // --- Handlers ---
  const handleSignupChange = (e) => {
    const { name, value } = e.target;
    setSignupData({ ...signupData, [name]: value });
  };


  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };


  // --- Submit Logic ---


  /**
   * 1. SIGNUP SUBMIT
   */
  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');
    
    // --- Validation ---
    if (signupData.firstName.trim().length < 2) {
      setError('First name must be at least 2 characters');
      setLoading(false); return;
    }
    if (signupData.lastName.trim().length < 2) {
      setError('Last name must be at least 2 characters');
      setLoading(false); return;
    }
    if (!signupData.mobile.match(/^\d{10}$/)) {
      setError('Enter a valid 10-digit mobile number');
      setLoading(false); return;
    }
    if (signupData.password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false); return;
    }
    
    try {
      const name = signupData.firstName + ' ' + signupData.lastName;
      const { password, email, ...extraData } = signupData; // Separate auth fields


      const result = await signup(
        name,
        email,
        password,
        extraData // Pass all other data to be saved in Firestore
      );


      if (result.success) {
        setMessage(result.message || 'Account created!');
        // Delay navigation slightly to show message
        setTimeout(() => navigate('/dashboard'), 1000);
      } else {
        setError(result.error || 'Signup failed');
      }
    } catch (err) {
      setError('An unexpected error occurred. Try again.');
    } finally {
      setLoading(false);
    }
  };


  /**
   * 2. EMAIL LOGIN SUBMIT
   */
  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');


    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false); return;
    }


    try {
      const result = await login(formData.email, formData.password);
      if (result.success) {
        navigate('/dashboard');
      } else {
        setError(result.error || 'Authentication failed');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };


  /**
   * 3. PHONE LOGIN (Send OTP)
   */
  const handlePhoneSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');


    if (!recaptcha) {
      setError("reCAPTCHA not ready. Please try again.");
      setLoading(false); return;
    }
    if (!phone.match(/^\d{10}$/)) {
      setError('Enter a valid 10-digit mobile number');
      setLoading(false); return;
    }
    
    // !! IMPORTANT: Update this to your country code !!
    const formattedPhone = `+91${phone}`; 


    try {
      const result = await signInWithPhoneNumber(auth, formattedPhone, recaptcha);
      setConfirmationResult(result);
      setShowOtpInput(true);
      setMessage(`OTP sent to ${formattedPhone}`);
    } catch (err) {
      console.error("Phone auth error:", err);
      setError("Failed to send OTP. Is the number correct?");
      // Reset reCAPTCHA if it fails
      recaptcha.render().then((widgetId) => {
        auth.recaptchaVerifier.clear(widgetId);
      });
    } finally {
      setLoading(false);
    }
  };


  /**
   * 4. PHONE LOGIN (Verify OTP)
   */
  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');


    if (otp.length !== 6) {
      setError("OTP must be 6 digits.");
      setLoading(false); return;
    }


    try {
      await confirmationResult.confirm(otp);
      // User is signed in!
      navigate('/dashboard');
    } catch (err) {
      console.error("OTP verification error:", err);
      setError("Invalid OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };


  // --- UI ---
  
  const switchMode = (mode) => {
    setLoginMethod(mode);
    setError('');
    setMessage('');
    setIsSignup(false);
    setShowOtpInput(false);
    setFormData({ email: '', password: '' });
    setSignupData({
      firstName: '', lastName: '', email: '', mobile: '',
      userType: 'College Student', domain: 'Engineering',
      course: COURSES[0], passoutYear: '2028', password: ''
    });
    setPhone('');
    setOtp('');
  };


  // --- Render Functions for each form ---


  const renderSignupForm = () => (
    <form onSubmit={handleSignupSubmit} className="space-y-4">
      <div className="flex gap-2">
        <input
          type="text" name="firstName" value={signupData.firstName} onChange={handleSignupChange}
          required className="input-field w-1/2" placeholder="First Name"
        />
        <input
          type="text" name="lastName" value={signupData.lastName} onChange={handleSignupChange}
          required className="input-field w-1/2" placeholder="Last Name"
        />
      </div>
      <div className="relative">
        <Mail className="input-icon" />
        <input
          type="email" name="email" value={signupData.email} onChange={handleSignupChange}
          required className="input-field" placeholder="Email"
        />
      </div>
      <div className="relative">
        <Phone className="input-icon" />
        <input
          type="tel" name="mobile" value={signupData.mobile} onChange={handleSignupChange}
          required className="input-field" placeholder="10-digit Mobile Number"
        />
      </div>
      <div className="flex gap-2 justify-between flex-wrap">
        {USER_TYPES.map(type => (
          <label key={type} className={`text-xs sm:text-sm px-2.5 py-1 rounded-full border cursor-pointer ${signupData.userType === type ? 'bg-[#c2c391] text-white border-[#c2c391]' : 'bg-white/10 text-gray-300 border-gray-600'}`}>
            <input
              type="radio" name="userType" value={type}
              checked={signupData.userType === type} onChange={handleSignupChange}
              className="sr-only"
            />
            {type}
          </label>
        ))}
      </div>
      <div className="flex gap-2 flex-wrap">
        {DOMAINS.map(domain => (
          <label key={domain} className={`text-xs sm:text-sm px-2.5 py-1 rounded-full border cursor-pointer ${signupData.domain === domain ? 'bg-[#c2c391] text-white border-[#c2c391]' : 'bg-white/10 text-gray-300 border-gray-600'}`}>
            <input
              type="radio" name="domain" value={domain}
              checked={signupData.domain === domain} onChange={handleSignupChange}
              className="sr-only"
            />
            {domain}
          </label>
        ))}
      </div>
      <div>
        <select
          name="course" className="input-field w-full"
          value={signupData.course} onChange={handleSignupChange}
        >
          {COURSES.map(course => (
            <option value={course} key={course} className="text-black">
              {course}
            </option>
          ))}
        </select>
      </div>
      <div className="flex gap-2 justify-between flex-wrap">
        {YEARS.map(year => (
          <label key={year} className={`text-xs sm:text-sm px-2.5 py-1 rounded-full border cursor-pointer ${signupData.passoutYear === year ? 'bg-[#c2c391] text-white border-[#c2c391]' : 'bg-white/10 text-gray-300 border-gray-600'}`}>
            <input
              type="radio" name="passoutYear" value={year}
              checked={signupData.passoutYear === year} onChange={handleSignupChange}
              className="sr-only"
            />
            {year}
          </label>
        ))}
      </div>
      <div className="relative">
        <Lock className="input-icon" />
        <input
          type={showPassword ? 'text' : 'password'} name="password"
          value={signupData.password} onChange={handleSignupChange}
          required className="input-field pr-12" placeholder="Password (min 6 chars)"
        />
        <button
          type="button" onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#c2c391]"
        >
          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
        </button>
      </div>
      <motion.button
        whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
        type="submit" disabled={loading}
        className="w-full px-4 py-2 rounded-lg font-semibold bg-[#c2c391] text-white hover:bg-[#c2c391] transition-colors disabled:opacity-50"
      >
        {loading ? 'Please wait...' : 'Create Account'}
      </motion.button>
    </form>
  );


  const renderEmailForm = () => (
    <form onSubmit={handleEmailSubmit} className="space-y-4">
      <div className="relative">
        <Mail className="input-icon" />
        <input
          type="email" name="email" value={formData.email} onChange={handleInputChange}
          required className="input-field" placeholder="Enter your email"
        />
      </div>
      <div className="relative">
        <Lock className="input-icon" />
        <input
          type={showPassword ? 'text' : 'password'} name="password"
          value={formData.password} onChange={handleInputChange}
          required className="input-field pr-12" placeholder="Enter your password"
        />
        <button
          type="button" onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#c2c391]"
        >
          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
        </button>
      </div>
      <motion.button
        whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
        type="submit" disabled={loading}
        className="w-full px-4 py-2 rounded-lg font-semibold bg-[#c2c391] text-white hover:bg-[#c2c391] transition-colors disabled:opacity-50"
      >
        {loading ? 'Signing In...' : 'Sign In'}
      </motion.button>
    </form>
  );
  
  const renderPhoneForm = () => (
    <>
      {!showOtpInput ? (
        <form onSubmit={handlePhoneSubmit} className="space-y-4">
          <div className="relative">
            <Phone className="input-icon" />
            <input
              type="tel" name="phone" value={phone} onChange={(e) => setPhone(e.target.value)}
              required className="input-field" placeholder="Enter 10-digit phone number"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            type="submit" disabled={loading}
            className="w-full px-4 py-2 rounded-lg font-semibold bg-[#c2c391] text-white hover:bg-[#c2c391] transition-colors disabled:opacity-50"
          >
            {loading ? 'Sending OTP...' : 'Send OTP'}
          </motion.button>
        </form>
      ) : (
        <form onSubmit={handleOtpSubmit} className="space-y-4">
          <div className="relative">
            <MessageSquare className="input-icon" />
            <input
              type="number" name="otp" value={otp} onChange={(e) => setOtp(e.target.value)}
              required className="input-field" placeholder="Enter 6-digit OTP"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            type="submit" disabled={loading}
            className="w-full px-4 py-2 rounded-lg font-semibold bg-[#c2c391] text-white hover:bg-[#c2c391] transition-colors disabled:opacity-50"
          >
            {loading ? 'Verifying...' : 'Verify OTP & Sign In'}
          </motion.button>
        </form>
      )}
    </>
  );


  // --- Main Return ---
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[#000000] to-[#000000] flex items-center justify-center px-4 py-12">
      {/* Backgrounds */}
      <PixelBlast
        color="#000000" pixelSize={3} patternScale={2} patternDensity={1}
        variant="circle" edgeFade={0.5} transparent={true}
        className="fixed inset-0 w-full h-full pointer-events-none z-0"
        style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh' }}
      />
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#c2c391]/20 rounded-full blur-3xl floating"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-[#c2c391]/10 rounded-full blur-3xl floating" style={{animationDelay: '2s'}}></div>
      </div>
      
      {/* Invisible reCAPTCHA container */}
      <div id="recaptcha-container" className="fixed bottom-0 left-0"></div>


      {/* Form & Brand */}
      <div className="relative z-20 w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2">
            <div className="w-12 h-12 bg-gradient-to-r from-[#c2c391] to-[#c2c391] rounded-xl flex items-center justify-center">
              <Code className="w-7 h-7 text-white" />
            </div>
            <span className="text-2xl font-bold text-[#c2c391]">GORODOK</span>
          </Link>
        </div>


        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 sm:p-8"
        >
          {!showOtpInput && (
            <div className="flex w-full bg-white/5 rounded-lg p-1 mb-6">
              <button
                onClick={() => switchMode('email')}
                className={`w-1/2 py-2 rounded-md text-sm font-medium ${loginMethod === 'email' ? 'bg-[#c2c391] text-white' : 'text-gray-400 hover:text-[#c2c391]'} transition-all`}
              >
                Email
              </button>
              <button
                onClick={() => switchMode('phone')}
                className={`w-1/2 py-2 rounded-md text-sm font-medium ${loginMethod === 'phone' ? 'bg-[#c2c391] text-white' : 'text-gray-400 hover:text-[#c2c391]'} transition-all`}
              >
                Phone
              </button>
            </div>
          )}


          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-[#c2c391] mb-2">
              {isSignup
                ? 'Sign Up as Candidate'
                : loginMethod === 'phone'
                ? showOtpInput
                  ? 'Enter Your Code'
                  : 'Sign In With Phone'
                : 'HELLO FOLKS !'}
            </h2>
            <p className="text-gray-400">
              {isSignup
                ? 'Join the hackathon community'
                : loginMethod === 'phone'
                ? showOtpInput
                  ? `We sent a code to +91${phone}` // Assuming +91
                  : 'We will send you a one-time password'
                : 'Sign in to your account'}
            </p>
          </div>


          {error && <div className="error-box">{error}</div>}
          {message && <div className="message-box">{message}</div>}


          {isSignup
            ? renderSignupForm()
            : loginMethod === 'email'
            ? renderEmailForm()
            : renderPhoneForm()
          }


          {!showOtpInput && (
            <div className="mt-6 text-center">
              <p className="text-gray-400">
                {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
                <button
                  onClick={() => { setIsSignup(!isSignup); setError(''); setMessage(''); }}
                  className="font-semibold text-[#c2c391] hover:text-[#c2c391]/80 transition-colors"
                >
                  {isSignup ? 'Sign In' : 'Sign Up'}
                </button>
              </p>
            </div>
          )}


          {showOtpInput && (
            <div className="mt-6 text-center">
              <button
                onClick={() => { setShowOtpInput(false); setError(''); setMessage(''); setOtp(''); }}
                className="auth-toggle-btn text-[#c2c391] hover:text-[#c2c391]/80 transition-colors"
              >
                &larr; Back to phone number
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};


export default Login;
