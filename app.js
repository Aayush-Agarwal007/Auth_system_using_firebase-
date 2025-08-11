// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } 
  from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";

// Your Firebase config (replace with your actual keys)
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBQTjNmflBFN3Bx5XWWPmYSNN6OxZ9x_yo",
  authDomain: "school-system-788a1.firebaseapp.com",
  projectId: "school-system-788a1",
  storageBucket: "school-system-788a1.firebasestorage.app",
  messagingSenderId: "888983672769",
  appId: "1:888983672769:web:b5280164389e198cc18140",
  measurementId: "G-TZ951QLV31"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Show/hide forms
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const showSignup = document.getElementById("show-signup");
const showLogin = document.getElementById("show-login");
const userSection = document.getElementById("user");
const welcome = document.getElementById("welcome");
const logoutBtn = document.getElementById("logout");

// Switch to signup form
showSignup.addEventListener("click", (e) => {
  e.preventDefault();
  loginForm.classList.add("hidden");
  signupForm.classList.remove("hidden");
});

// Switch to login form
showLogin.addEventListener("click", (e) => {
  e.preventDefault();
  signupForm.classList.add("hidden");
  loginForm.classList.remove("hidden");
});

// Sign up user
signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("signup-email").value;
  const password = document.getElementById("signup-password").value;
  const errorDiv = document.getElementById("signup-error");

  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      const user = userCredential.user;
      welcome.textContent = `Welcome, ${user.email}`;
      signupForm.classList.add("hidden");
      userSection.classList.remove("hidden");
    })
    .catch((error) => {
      errorDiv.textContent = error.message;
    });
});

// Login user
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;
  const errorDiv = document.getElementById("login-error");

  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      const user = userCredential.user;
      welcome.textContent = `Welcome, ${user.email}`;
      loginForm.classList.add("hidden");
      userSection.classList.remove("hidden");
    })
    .catch((error) => {
      errorDiv.textContent = error.message;
    });
});

// Logout user
logoutBtn.addEventListener("click", () => {
  signOut(auth).then(() => {
    userSection.classList.add("hidden");
    loginForm.classList.remove("hidden");
  });
});
