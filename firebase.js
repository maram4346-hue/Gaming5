// firebase.js
// استخدم كـ <script type="module" src="firebase.js"></script> ثم importe في بقية السكربتات
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";


const firebaseConfig = {
  apiKey: "AIzaSyCjs53dKdTT3DFIxBzXXnf60ADsh5YnVIU",
  authDomain: "gamingweb-d78bf.firebaseapp.com",
  projectId: "gamingweb-d78bf",
  storageBucket: "gamingweb-d78bf.firebasestorage.app",
  messagingSenderId: "781449237158",
  appId: "1:781449237158:web:504bb2c82049ab25929a67",
  measurementId: "G-B3CG9B8H1F"
};





// Initialize
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);
const auth = getAuth(app);

// Export for other modules
export { app, db, storage, auth };