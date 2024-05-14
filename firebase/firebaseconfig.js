// Import the functions you need from the SDKs you need

import { initializeApp } from '@react-native-firebase/app';
import auth from '@react-native-firebase/auth';

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA7qJWemRVnO8uAWRFA7JpQcIyacHDaSUs",
  authDomain: "csc2033-team23.firebaseapp.com",
  projectId: "csc2033-team23",
  storageBucket: "csc2033-team23.appspot.com",
  messagingSenderId: "795967583526",
  appId: "1:795967583526:web:742f60d2643701b2927de7"
};



if (!firebase.apps.length) {
  initializeApp(firebaseConfig);
}

export default auth;