// src/services/firebase.ts
// import { initializeApp } from 'firebase/app'
// import { getAuth } from 'firebase/auth'
// import { getFirestore } from 'firebase/firestore'
// import { getStorage } from 'firebase/storage'

// const firebaseConfig = { /* your keys */ }

// const app = initializeApp(firebaseConfig)

// export const auth = getAuth(app)
// export const db = getFirestore(app)
// export const storage = getStorage(app)


// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBDEIWJSBoYin__lI7SgFpjBcGOonfo9v0",
  authDomain: "chatapp-a814a.firebaseapp.com",
  projectId: "chatapp-a814a",
  storageBucket: "chatapp-a814a.firebasestorage.app",
  messagingSenderId: "332589954229",
  appId: "1:332589954229:web:0d611a5bc21b9f23483afc",
  measurementId: "G-C8ZQCN4HJZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);