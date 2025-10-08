import { onAuthStateChanged } from "firebase/auth";
import { createContext, useContext, useState, useEffect } from "react";
import { auth } from "../firebase/firebase";
import * as authService from "../firebase/authService.js";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authActionLoading, setAuthActionLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setIsLoading(false);
    });
    return () => unsubscribe();
  }, []);

  async function login(formData) {
    setError(null);
    setAuthActionLoading(true);
    try {
      const user = await authService.login(formData);
      return user;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setAuthActionLoading(false);
    }
  }
  async function signup(formData) {
    setError(null);
    setAuthActionLoading(true);
    try {
      const user = await authService.signup(formData);
      return user;
    } catch (err) {
      setError(err);
       console.log(err);
      throw err;
     
      
    } finally {
      setAuthActionLoading(false);
    }
  }

  async function logout() {
    setError(null);
    try {
      await authService.logout();
    } catch (err) {
      setError(err);
      throw err;
    }
  }
  const value = {
    currentUser,
    isLoading,
    authActionLoading,
    error,
    login,
    signup,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  return context;
}
