import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyCT0VM5PGOWQ5xYbCfBSR_ysHmZR6rN4fo",
    authDomain: "sample-test-f5d8f.firebaseapp.com",
    projectId: "sample-test-f5d8f",
    storageBucket: "sample-test-f5d8f.firebasestorage.app",
    messagingSenderId: "216804213054",
    appId: "1:216804213054:web:5cf3d165b48ffbe2022c6f",
    measurementId: "G-XCC7R4M6BL"
};

const app = initializeApp(firebaseConfig);

// THIS IS THE LINE THE ERROR IS COMPLAINING ABOUT
export const auth = getAuth(app);

export default app;