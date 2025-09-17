import React, { createContext, useState, useEffect } from "react";
import { loginUser, forgotPassword as apiForgotPassword, deleteAccount as apiDeleteAccount } from "../api/authApi";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email, password) => {
    try {
      const res = await loginUser({ email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setUser(res.data.user);
    } catch (err) {
      throw new Error(err.response?.data?.error || "Login failed");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  // ✅ Forgot Password
  const forgotPassword = async (email) => {
    try {
      const res = await apiForgotPassword(email);
      return res.data.message; // e.g., "User verified. Proceed to reset password."
    } catch (err) {
      throw new Error(err.response?.data?.error || "Forgot password failed");
    }
  };

  // ✅ Delete Account
  const deleteAccount = async (email) => {
    try {
      const res = await apiDeleteAccount(email);
      // Remove local storage if current user deletes account
      if (user?.email === email) {
        logout();
      }
      return res.data.message; // e.g., "Account deleted successfully"
    } catch (err) {
      throw new Error(err.response?.data?.error || "Delete account failed");
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, forgotPassword, deleteAccount }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
