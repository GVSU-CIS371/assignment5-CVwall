import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB65Gsq1O8bYCAOrRGzcCC1Fvo9AegJvhU",
  authDomain: "beverageshop-4e5f8.firebaseapp.com",
  projectId: "beverageshop-4e5f8",
  storageBucket: "beverageshop-4e5f8.firebasestorage.app",
  messagingSenderId: "305579315343",
  appId: "1:305579315343:web:71b36f2ea0b62f0ea320fa"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { auth };
export default db;
