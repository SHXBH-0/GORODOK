// src/contexts/AuthContext.js
import React, { useContext, useState, useEffect } from 'react';
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  sendEmailVerification,
  onAuthStateChanged,
  signOut
} from 'firebase/auth';
import { auth } from '../firebase'; // Import auth from your firebase.js

const AuthContext = React.createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // --- NEW SIGNUP FUNCTION ---
  // Now takes 'name' as an argument
  async function signup(name, email, password) {
    try {
      // 1. Create the user
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // 2. Update the profile to save the name
      await updateProfile(userCredential.user, {
        displayName: name
      });

      // 3. Send verification email (for secure login)
      await sendEmailVerification(userCredential.user);

      // Re-set current user to get updated info (like displayName)
      setCurrentUser(userCredential.user);

      return { 
        success: true, 
        message: 'Account created. Please check your email to verify.' 
      };
    } catch (error) {
      console.error("Signup error:", error);
      return { success: false, error: error.message };
    }
  }

  // --- STANDARD LOGIN FUNCTION ---
  async function login(email, password) {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      
      // Check if email is verified
      if (!userCredential.user.emailVerified) {
        return { 
          success: false, 
          error: 'Please verify your email first. Check your inbox.' 
        };
      }
      
      return { success: true };
    } catch (error) {
      console.error("Login error:", error);
      return { success: false, error: error.message };
    }
  }

  // --- LOGOUT FUNCTION ---
  function logout() {
    return signOut(auth);
  }

  // --- AUTH STATE OBSERVER ---
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    loading,
    signup,
    login,
    logout,
    // We will handle phone auth in the component
    // as it requires UI elements (reCAPTCHA)
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}