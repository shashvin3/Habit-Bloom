import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";      
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDo66sDDupnplLDlDmixzXHqIsR12AEc9U",
  authDomain: "habitbloom-2302c.firebaseapp.com",
  projectId: "habitbloom-2302c",
  storageBucket: "habitbloom-2302c.firebasestorage.app",
  messagingSenderId: "396613430751",
  appId: "1:396613430751:web:aa9fba83091ee1f346286a"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app); 
export const db = getFirestore(app);