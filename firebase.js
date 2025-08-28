import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";
import "firebase/compat/storage";

// COLAR AQUI A STRING DE CONEXÃO
const firebaseConfig = {
  apiKey: "AIzaSyBF0B5MYCUCXBahRmBVEv0smxN-7IvLP1U",
  authDomain: "info7-9d8db.firebaseapp.com",
  projectId: "info7-9d8db",
  storageBucket: "info7-9d8db.firebasestorage.app",
  messagingSenderId: "727435747162",
  appId: "1:727435747162:web:e97a06a3b153130443dd63"
};
  
  
// INICIALIZAR O FIREBASE
let app;
if (firebase.apps.length == 0) {
    app = firebase.initializeApp(firebaseConfig);
} else {
    app = firebase.app();
}

const auth = firebase.auth();
const firestore = firebase.firestore();
const storage = firebase.storage();
export { auth, firestore, storage };