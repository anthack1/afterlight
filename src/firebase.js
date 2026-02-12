import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyA0lxdRsYsHgIKsu3lsZdEPYk0uyns1cLM",
    authDomain: "afterlight-cc3b9.firebaseapp.com",
    projectId: "afterlight-cc3b9",
    storageBucket: "afterlight-cc3b9.firebasestorage.app",
    messagingSenderId: "74016939715",
    appId: "1:74016939715:web:aae3bf6d922c121fe00c76",
    measurementId: "G-KN8QDN2ZX0"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
