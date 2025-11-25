// src/context/AuthContext.jsx   ← Faqat shu faylni shunday qiling!

import React, { createContext, useContext, useState, useEffect } from "react";

// 1. Context yaratamiz
const AuthContext = createContext();

// 2. useAuth hook (faqat ichki foydalanish uchun)
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth faqat AuthProvider ichida ishlatilishi kerak");
  }
  return context;
};

// 3. AuthProvider komponenti
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("saxifa_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      localStorage.removeItem("saxifa_user");
      return null;
    }
  });

  // user o‘zgarsa → localStorage ga yozamiz
  useEffect(() => {
    if (user === null) {
      localStorage.removeItem("saxifa_user");
      localStorage.removeItem("saxifa_token");
    } else {
      localStorage.setItem("saxifa_user", JSON.stringify(user));
    }
  }, [user]);

  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);
  const updateUser = (newData) => {
    setUser(prev => prev ? { ...prev, ...newData } : null);
  };

  const value = { user, login, logout, updateUser };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// MUHIM: Faqat bitta eksport!
export default AuthProvider;   // main.jsx da default import qilish uchun
// useAuth avtomatik eksport bo‘ladi (yuqorida export const bor)