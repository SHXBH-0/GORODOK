import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
   apiKey: "AIzaSyDLiiCp-vV7L3fkxyKVcfE4KTQax8kY0bw",
  authDomain: "gorodok-e5b82.firebaseapp.com",
  projectId: "gorodok-e5b82",
  storageBucket: "gorodok-e5b82.firebasestorage.app",
  messagingSenderId: "1003799178548",
  appId: "1:1003799178548:web:b4877fe4d912a2ba964961",
  measurementId: "G-YCDJM457ML"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
