// js/firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";
// 1. NUEVO IMPORT: Autenticación
import { getAuth } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js"; 

const firebaseConfig = {
  // ... (TUS DATOS SIGUEN IGUAL AQUI, NO LOS TOQUES) ...
  apiKey: "AIzaSyA6wuGmeAZhc1ScwbiGk6NYIp1Ri-nV1c4",
  authDomain: "agendamaster-dd88c.firebaseapp.com",
  projectId: "agendamaster-dd88c",
  storageBucket: "agendamaster-dd88c.firebasestorage.app",
  messagingSenderId: "146375500986",
  appId: "1:146375500986:web:b7dcca9c9a4c392d00ce83",
  measurementId: "G-NDY6H1XRC0"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
// 2. NUEVA EXPORTACIÓN:
export const auth = getAuth(app);