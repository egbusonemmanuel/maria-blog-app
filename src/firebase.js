// firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAGi1ashXAOja5O6hIiw4O5lI_HR4aIzs0",
  authDomain: "maria-ai-5959d.firebaseapp.com",
  projectId: "maria-ai-5959d",
  storageBucket: "maria-ai-5959d.appspot.com",
  messagingSenderId: "205660713901",
  appId: "1:205660713901:web:846ff7f86e28d697486724"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Export Firestore
export const db = getFirestore(app);
