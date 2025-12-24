// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCbauLu_caFsgSOs5Cr_w3PEY1YTM1LnPk",
  authDomain: "chat-b08f3.firebaseapp.com",
  projectId: "chat-b08f3",
  storageBucket: "chat-b08f3.firebasestorage.app",
  messagingSenderId: "97488770248",
  appId: "1:97488770248:web:83de0d767f419c4f3981fd",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// auth servisinin referansını al

export const auth = getAuth(app);

// google sağlayıcısının kurulumu

export const provider = new GoogleAuthProvider();

// firestore servisinin kurulumu

export const db = getFirestore(app);
