import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD730Nh-aGMjMzNqvUME12rwoN4Ro9upE0",
  authDomain: "remote-screen-locker.firebaseapp.com",
  projectId: "remote-screen-locker",
  storageBucket: "remote-screen-locker.firebasestorage.app",
  messagingSenderId: "447344951937",
  appId: "1:447344951937:web:fbfaf2ad973e918d7a8380",
  measurementId: "G-35HQZ1VCZ9"
};
export const app = initializeApp(firebaseConfig);
// ✅ IMPORTANT EXPORTS
export const auth = getAuth(app);
export default app;
export const db = getFirestore(app);