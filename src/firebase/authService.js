import { updateProfile , sendEmailVerification, getAuth } from "firebase/auth";
import {
  createUserWithEmailAndPassword,
  auth,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
} from "./firebase";

export async function signup(formData) {
  const { email, password } = formData;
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
  const { email, password } = formData;
  if (!email || !password) {
    throw new Error("Email and password are required.");
  }
  const userCredential = await signInWithEmailAndPassword(
    auth,
    email,
    password
  );


  
  return userCredential.user;
}

export async function sendResetPasswordEmail(email) {
 try {
   if (!email) {
    throw new Error("Email is required.");
  }
  await sendPasswordResetEmail(auth, email);
  
 } catch (error) {
  console.log(error);
  
  throw error
  
 }
}

export async function logout() {
  await signOut(auth);
}

export function getCurrentUser() {
  return auth.currentUser;
}

export async function updateUserProfile({ displayName, photoURL }) {
 
  
  const user = auth.currentUser;
  console.log(auth);
  


  if (!user) {
    throw new Error("No authenticated user to update.");
  }

  const updateData = {};
  if (displayName !== undefined) updateData.displayName = displayName;
  if (photoURL !== undefined) updateData.photoURL = photoURL || "https://static.vecteezy.com/system/resources/thumbnails/009/292/244/small_2x/default-avatar-icon-of-social-media-user-vector.jpg";

  await updateProfile(user, updateData);
  await user.reload();
  return auth.currentUser;
}


export async function sendVerificationEmail(){
  const user = auth.currentUser
    if (!user) throw new Error("No authenticated user to send verification to.");

    return await sendEmailVerification(user);

 
}

export async function forgetPassword(email){
  const auth = getAuth()
  if(!auth){
    throw new Error("User not found pls register")
  }
  sendPasswordResetEmail(auth ,email)






}