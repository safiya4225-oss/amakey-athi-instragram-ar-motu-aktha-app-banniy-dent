"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface User {
  id: string;
  username: string;
  displayName: string;
  email: string;
  avatar: string | null;
  coverPhoto: string | null;
  bio: string;
  followers: number;
  following: number;
  posts: number;
  verified: boolean;
  isMonetized: boolean;
  paymentMethods: PaymentMethod[];
}

export interface PaymentMethod {
  id: string;
  type: "binance" | "visa" | "mastercard" | "debit_card";
  label: string;
  last4?: string;
  isDefault: boolean;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (username: string, email: string, password: string) => Promise<boolean>;
  loginWithGoogle: () => Promise<void>;
  loginWithFacebook: () => Promise<void>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const MOCK_USER: User = {
  id: "user_1",
  username: "yourhandle",
  displayName: "Your Name",
  email: "you@example.com",
  avatar: null,
  coverPhoto: null,
  bio: "Living the best life 🌟\nPhotography | Travel | Food\n📍 Mumbai, India",
  followers: 1234,
  following: 567,
  posts: 9,
  verified: false,
  isMonetized: false,
  paymentMethods: [],
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const stored = localStorage.getItem("instaclone_user");
      return stored ? (JSON.parse(stored) as User) : null;
    } catch {
      return null;
    }
  });
  const [isLoading, setIsLoading] = useState(false);

  const persistUser = (u: User) => {
    setUser(u);
    localStorage.setItem("instaclone_user", JSON.stringify(u));
  };

  const login = async (email: string, _password: string): Promise<boolean> => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    // Mock: accept any credentials
    persistUser({ ...MOCK_USER, email, username: email.split("@")[0] });
    setIsLoading(false);
    return true;
  };

  const register = async (username: string, email: string, _password: string): Promise<boolean> => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    persistUser({ ...MOCK_USER, username, email, displayName: username });
    setIsLoading(false);
    return true;
  };

  const loginWithGoogle = async () => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    persistUser({ ...MOCK_USER, username: "google_user", email: "user@gmail.com", displayName: "Google User" });
    setIsLoading(false);
  };

  const loginWithFacebook = async () => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    persistUser({ ...MOCK_USER, username: "fb_user", email: "user@facebook.com", displayName: "Facebook User" });
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("instaclone_user");
  };

  const updateProfile = (updates: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    persistUser(updated);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, loginWithGoogle, loginWithFacebook, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
