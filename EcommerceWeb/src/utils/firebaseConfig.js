import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAcwR5qUevoLnrOcFqB3dsxDR4OenkvfxM",
  authDomain: "swiftcart-b63ed.firebaseapp.com",
  projectId: "swiftcart-b63ed",
  storageBucket: "swiftcart-b63ed.firebasestorage.app",
  messagingSenderId: "33129882335",
  appId: "1:33129882335:web:9e614c846d7f22e309bf6a"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);