const firebaseConfig = {
    apiKey: "AIzaSyBzevKPM8jsK9zrESDScpihoQsHnSz_Egg",
    authDomain: "joe-microtask.firebaseapp.com",
    databaseURL: "https://joe-microtask-default-rtdb.firebaseio.com",
    projectId: "joe-microtask",
    storageBucket: "joe-microtask.firebasestorage.app",
    messagingSenderId: "163348733658",
    appId: "1:163348733658:web:174d0795e5f7dd07a00fe3",
    measurementId: "G-FKNBRRT404"
  };

npm install firebase-admin

const admin = require("firebase-admin");

const serviceAccount = require("./firebase-key.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();