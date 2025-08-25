import {initializeApp} from "firebase/app";
import {getAuth} from "firebase/auth";

const firebaseConfig = {  
  apiKey: "AIzaSyA9UcW2PobZiNuf_g5N_XynS8VrvIrO8oQ",
    authDomain: "eshop-4d11f.firebaseapp.com",
    projectId: "eshop-4d11f",
    storageBucket: "eshop-4d11f.appspot.com",
    messagingSenderId: "1032844075826",
    appId: "1:1032844075826:web:511678375656f27507ed2b",
    measurementId: "G-4WH638Z7XY"
  };

  const firebaseApp = initializeApp(firebaseConfig);

  const auth = getAuth(firebaseApp);

  export default auth;