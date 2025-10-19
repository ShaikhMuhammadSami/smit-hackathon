import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyDyVTBXlfdCgxXPG9VJcocyIuflYulOTJU",
  authDomain: "login-signup-da4b5.firebaseapp.com",
  projectId: "login-signup-da4b5",
  storageBucket: "login-signup-da4b5.firebasestorage.app",
  messagingSenderId: "669709136454",
  appId: "1:669709136454:web:ff3cfedc03e526f8c51047",
  measurementId: "G-YE6PR28KWD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;