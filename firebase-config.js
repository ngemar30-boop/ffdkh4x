// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBnVY-3y55vWDiYDeiB4S2FWIFOjW_ZnxA",
  authDomain: "zyrex-hack.firebaseapp.com",
  databaseURL: "https://zyrex-hack-default-rtdb.firebaseio.com",
  projectId: "zyrex-hack",
  storageBucket: "zyrex-hack.firebasestorage.app",
  messagingSenderId: "472650083702",
  appId: "1:472650083702:web:557e2d837c6916d4bd5e57",
  measurementId: "G-ZH4CT7HESE"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { app, db };