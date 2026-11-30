import React, { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { AuthContext } from "./AuthContext";
import auth from "../../Firebase/firebase.config.js";
import authService from "./AuthService.js";
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const createUser = async (name, email, password, photoURL) => {
    setLoading(true);

    try {
      const result = await authService.registerUser(email, password);

      await authService.updateUserProfile(name, photoURL);

      return result;
    } finally {
      setLoading(false);
    }
  };

  const signInUser = async (email, password) => {
    setLoading(true);

    try {
      return await authService.loginUser(email, password);
    } finally {
      setLoading(false);
    }
  };

  const signInWithGoogle = async () => {
    setLoading(true);

    try {
      return await authService.loginWithGoogle();
    } finally {
      setLoading(false);
    }
  };

  const logOut = async () => {
    setLoading(true);

    try {
      return await authService.logoutUser();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const authInfo = {
    user,
    loading,
    createUser,
    signInUser,
    signInWithGoogle,
    logOut,
  };

  return (
    <AuthContext.Provider value={authInfo}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;