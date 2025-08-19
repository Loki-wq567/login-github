import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  updateProfile,
  signInWithPopup,  
  GoogleAuthProvider,
  GithubAuthProvider,
  FacebookAuthProvider,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// Configuración Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCRvEfq0ZQ1iHJ_SoEeH57m4hKQnSmsni4",
  authDomain: "login-senati.firebaseapp.com",
  projectId: "login-senati",
  storageBucket: "login-senati.firebasestorage.app",
  messagingSenderId: "110468655342",
  appId: "1:110468655342:web:4e37d8d4745e2457222bff",
  measurementId: "G-8V3XP81GBC"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// -------- LOGIN NORMAL --------
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = loginForm.querySelector('input[type="email"]').value;
    const password = document.getElementById("password3").value;

    signInWithEmailAndPassword(auth, email, password)
      .then(userCredential => {
        alert(`¡Bienvenido, ${userCredential.user.email}!`);
      })
      .catch(error => {
        alert("Error al iniciar sesión: " + error.message);
      });
  });
}

// -------- REGISTRO --------
const registerForm = document.querySelector("#register form");
if (registerForm) {
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = registerForm.querySelector('input[type="email"]').value;
    const password = document.getElementById("password1").value;
    const confirm = document.getElementById("password2").value;

    if (password !== confirm) {
      alert("Las contraseñas no coinciden");
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then(userCredential => {
        alert(`Usuario registrado: ${userCredential.user.email}`);
      })
      .catch(error => {
        alert("Error al registrarse: " + error.message);
      });
  });
}

// -------- GOOGLE LOGIN --------
const googleBtn = document.getElementById("googleLogin");
if (googleBtn) {
  googleBtn.addEventListener("click", () => {
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider)
      .then(result => {
        alert(`Bienvenido con Google: ${result.user.email}`);
      })
      .catch(error => {
        alert("Error con Google: " + error.message);
      });
  });
}

// -------- GITHUB LOGIN --------
const githubBtn = document.getElementById("githubLogin");
if (githubBtn) {
  githubBtn.addEventListener("click", () => {
    const provider = new GithubAuthProvider();
    signInWithPopup(auth, provider)
      .then(result => {
        alert(`Bienvenido con GitHub: ${result.user.email}`);
      })
      .catch(error => {
        alert("Error con GitHub: " + error.message);
      });
  });
}

// -------- FACEBOOK LOGIN --------
const facebookBtn = document.getElementById("facebookLogin");
if (facebookBtn) {
  facebookBtn.addEventListener("click", () => {
    const provider = new FacebookAuthProvider();
    signInWithPopup(auth, provider)
      .then(result => {
        alert(`Bienvenido con Facebook: ${result.user.email}`);
      })
      .catch(error => {
        alert("Error con Facebook: " + error.message);
      });
  });
}

// -------- LOGOUT --------
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    signOut(auth).then(() => {
      alert("Sesión cerrada");
    });
  });
}
