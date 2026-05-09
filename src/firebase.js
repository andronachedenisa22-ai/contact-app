import { initializeApp } from "firebase/app";
import { getAuth, setPersistence, browserLocalPersistence } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAeC1kNt1Gx2HONFcWF0YdwvXDU3HSoC5A",
  authDomain: "contact-app-a6b64.firebaseapp.com",
  projectId: "contact-app-a6b64",
  storageBucket: "contact-app-a6b64.firebasestorage.app",
  messagingSenderId: "194021167209",
  appId: "1:194021167209:web:41316390483a6473c592f8",
  measurementId: "G-TD2S026VQ6"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

setPersistence(auth, browserLocalPersistence);

export { auth };