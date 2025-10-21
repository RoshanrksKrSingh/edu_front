import React, { createContext, useEffect, useState } from "react";
import { fakeLogin } from "../services/authService"; // or wherever you store fakeLogin

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem("edu_user");
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      console.error("Error parsing user from localStorage:", e);
      return null;
    }
  });

  const [token, setToken] = useState(() => localStorage.getItem("edu_token") || null);

  // Restore session on mount
  useEffect(() => {
    if (token && !user) {
      try {
        const raw = localStorage.getItem("edu_user");
        if (raw) setUser(JSON.parse(raw));
      } catch (e) {
        console.error("Failed to restore user from localStorage:", e);
      }
    }
  }, [token, user]);

  // ✅ Login (mocked)
  const login = async ({ email, password }) => {
    try {
      const { user: u, token: t } = await fakeLogin({ email, password });

      localStorage.setItem("edu_token", t);
      localStorage.setItem("edu_user", JSON.stringify(u));

      setUser(u);
      setToken(t);

      return { user: u, token: t };
    } catch (err) {
      console.error("Login failed:", err);
      throw err;
    }
  };

  // ✅ Logout
  const logout = () => {
    localStorage.removeItem("edu_token");
    localStorage.removeItem("edu_user");
    setUser(null);
    setToken(null);
  };

  // ✅ Check if logged in
  const isAuthenticated = () => !!token;

  // ✅ Check if user has a specific role
  const hasRole = (roles = []) => {
    return user?.role ? roles.includes(user.role) : false;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        isAuthenticated,
        hasRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
