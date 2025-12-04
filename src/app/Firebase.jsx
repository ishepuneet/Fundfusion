// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBHR_76DqZcuqoAOLPUnfU4k9PkJmzxWwI",
  authDomain: "fundfusion-40934.firebaseapp.com",
  projectId: "fundfusion-40934",
  storageBucket: "fundfusion-40934.firebasestorage.app",
  messagingSenderId: "816548970598",
  appId: "1:816548970598:web:a1886f62c820971a0f6da7",
  measurementId: "G-HJT7W73MQB"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

if (typeof window !== "undefined") {
  const analytics = getAnalytics(app);
}