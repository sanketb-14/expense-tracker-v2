import {
  createUserWithEmailAndPassword,
  auth,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
} from "./firebase";

export async function signup(formData) {
    const {email , password} = formData
  if (!email || !email) {
    throw new Error("Email and password are required.");
  }
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );
  return userCredential.user;
}

export async function login(formData) {
  const {email , password} = formData
  if (!email || !password) {
    throw new Error("Email and password are required.");
  }
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential.user;
}

export async function sendResetPasswordEmail(email) {
  if (!email) {
    throw new Error("Email is required.");
  }
  await sendPasswordResetEmail(auth, email);
}

export async function logout() {
  await signOut(auth);
}

export function getCurrentUser() {
  return auth.currentUser;
}