// Firebase Web App config: Firebase Console > Project settings > Your apps > Web app.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAVCvR2bLc8EKkIb_BEWG2xe4wsVzrau1o",
  authDomain: "faridpur-tuition-zone.firebaseapp.com",
  projectId: "faridpur-tuition-zone",
  storageBucket: "faridpur-tuition-zone.firebasestorage.app",
  messagingSenderId: "768530169966",
  appId: "1:768530169966:web:3b5e644f50916cc854667f",
  measurementId: "G-PMZZ81MWPF"
};

export const configured = !Object.values(firebaseConfig).some(v => v.startsWith("PASTE_"));
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
