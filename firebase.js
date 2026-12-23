// ═══════════════════════════════════════════
//  firebase.js  —  Config + Auth helpers
//  Glimpses of the Past
// ═══════════════════════════════════════════

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    signOut,
    onAuthStateChanged,
    updateProfile,
    GoogleAuthProvider
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// ── PASTE YOUR FIREBASE CONFIG HERE ──────────────────────────
const firebaseConfig = {
  apiKey: "AIzaSyAY-0o_-FSwi9q0hnTyMGLrFN7w_twFzck",
  authDomain: "historicalarchive-b972d.firebaseapp.com",
  projectId: "historicalarchive-b972d",
  storageBucket: "historicalarchive-b972d.firebasestorage.app",
  messagingSenderId: "366718809163",
  appId: "1:366718809163:web:33f04024cf8f18b7da09ce",
  measurementId: "G-2355KX044W"
};
// ─────────────────────────────────────────────────────────────

const app      = initializeApp(firebaseConfig);
const auth     = getAuth(app);
const provider = new GoogleAuthProvider();

// ── Friendly error messages ──
function friendlyError(code) {
    const map = {
        "auth/user-not-found":     "No account found with this email.",
        "auth/wrong-password":     "Incorrect password.",
        "auth/invalid-email":      "Invalid email address.",
        "auth/email-already-in-use": "An account with this email already exists.",
        "auth/weak-password":      "Password must be at least 6 characters.",
        "auth/too-many-requests":  "Too many attempts. Please try again later.",
        "auth/popup-closed-by-user": "Sign-in popup was closed.",
        "auth/network-request-failed": "Network error. Check your connection."
    };
    return map[code] || "Something went wrong. Please try again.";
}

// ── Sign up with email ──
export async function signUpWithEmail(name, email, password) {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: name });
    return cred.user;
}

// ── Log in with email ──
export async function loginWithEmail(email, password) {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    return cred.user;
}

// ── Google sign-in (works for both login & signup) ──
export async function loginWithGoogle() {
    const cred = await signInWithPopup(auth, provider);
    return cred.user;
}

// ── Sign out ──
export async function logOut() {
    await signOut(auth);
}

// ── Auth state observer ──
export function onAuth(callback) {
    return onAuthStateChanged(auth, callback);
}

// ── Get current user ──
export function currentUser() {
    return auth.currentUser;
}

export { friendlyError };
