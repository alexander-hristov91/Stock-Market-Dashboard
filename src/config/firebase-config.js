
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyDtPgEsegTOqz_Aa6bHOyqI1OzgHkjgvCc",
  authDomain: "stock-market-dashboard-c3252.firebaseapp.com",
  projectId: "stock-market-dashboard-c3252",
  storageBucket: "stock-market-dashboard-c3252.firebasestorage.app",
  messagingSenderId: "496147316546",
  appId: "1:496147316546:web:3b42ea913d6780cc9b12db",
  databaseURL: "https://stock-market-dashboard-c3252-default-rtdb.europe-west1.firebasedatabase.app/",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getDatabase(app);