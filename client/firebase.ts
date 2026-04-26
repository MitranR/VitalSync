import { initializeApp } from 'firebase/app';
// import { getAuth } from 'firebase/auth';
// import { getFirestore } from 'firebase/firestore';

// Mock configuration - Replace with real config once we have Google Cloud project setup
const firebaseConfig = {
  apiKey: "AIzaSyDZVqUqBbYX6AMY9OtlbnfO7J_mQLVpFEo",
  authDomain: "vitalsync-84169.firebaseapp.com",
  projectId: "vitalsync-84169",
  storageBucket: "vitalsync-84169.firebasestorage.app",
  messagingSenderId: "633787600185",
  appId: "1:633787600185:web:50734189703daf437cace8",
  measurementId: "G-8EYK92TBNM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// export const auth = getAuth(app);
// export const db = getFirestore(app);

export default app;
