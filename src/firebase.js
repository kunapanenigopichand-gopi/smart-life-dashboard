import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB52JUUuryi0qu0ZncHm549W7G_eegReME",
  authDomain: "smart-life-dashboard.firebaseapp.com",
  projectId: "smart-life-dashboard",
  storageBucket: "smart-life-dashboard.firebasestorage.app",
  messagingSenderId: "710358841345",
  appId: "1:710358841345:web:47ef3521b6a86eb8106800",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
