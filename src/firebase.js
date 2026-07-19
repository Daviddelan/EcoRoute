// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // Import Firestore
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAiqFpqYN70Tg2MfJouoS7NLTLA83y0VeM",
  authDomain: "cloudc-e9a08.firebaseapp.com",
  projectId: "cloudc-e9a08",
  storageBucket: "cloudc-e9a08.firebasestorage.app",
  messagingSenderId: "772548153151",
  appId: "1:772548153151:web:bcd145aa24a23e1058cd8a",
  measurementId: "G-HFZ4JG5MM3",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app); // Initialize Firestore
const auth = getAuth(app);
const analytics = getAnalytics(app);

export default db; // Default export for Firestore
export { auth, analytics }; 
