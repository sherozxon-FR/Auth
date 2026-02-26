


import { initializeApp } from "firebase/app";

import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyBLDT8vzbfrla7Zd5tzUa8zLCNYHc2GTlY",
    authDomain: "authamaliyot.firebaseapp.com",
    projectId: "authamaliyot",
    storageBucket: "authamaliyot.firebasestorage.app",
    messagingSenderId: "1031649519920",
    appId: "1:1031649519920:web:802119e42302d9144ac0f5"
};

const app = initializeApp(firebaseConfig);
// import db
export const db = getFirestore(app)

export const auth = getAuth()