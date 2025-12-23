

import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore";

const firebaseConfig ={

    apiKey: "AIzaSyCE9bN0N9T8bGu3iNbs7eJFgQwImhgQjHU",
  authDomain: "customerinquerymanager.firebaseapp.com",
  projectId: "customerinquerymanager",
  storageBucket: "customerinquerymanager.firebasestorage.app",
  messagingSenderId: "602468362108",
  appId: "1:602468362108:web:0a8d058d529bfea299e6f9",
  measurementId: "G-FDJ1Y49K9K"
  
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)