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
  dateOfBirth: string;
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
  register: (username: string, email: string, password: string, dateOfBirth: string) => Promise<boolean>;
  loginWithGoogle: () => Promise<void>;
  loginWithFacebook: () => Promise<void>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const BASE_USER: User = {
  id: "",
  username: "",
  displayName: "",
  email: "",
  avatar: null,
  coverPhoto: null,
  bio: "",
  dateOfBirth: "",
  followers: 0,
  following: 0,
  posts: 0,
  verified: false,
  isMonetized: false,
  paymentMethods: [],
};

const MOCK_USER: User = {
  id: "user_1",
  username: "yourhandle",
  displayName: "Your Name",
  email: "you@example.com",
  avatar: null,
  coverPhoto: null,
  bio: "Living the best life 🌟\nPhotography | Travel | Food\n📍 Mumbai, India",
  dateOfBirth: "1990-01-01",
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
    // Mock: accept any credentials - new login starts fresh
    persistUser({
      ...BASE_USER,
      id: `user_${Date.now()}`,
      username: email.split("@")[0],
      email,
      displayName: email.split("@")[0],
      dateOfBirth: "1990-01-01",
    });
    setIsLoading(false);
    return true;
  };

  const register = async (username: string, email: string, _password: string, dateOfBirth: string): Promise<boolean> => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    persistUser({
      ...BASE_USER,
      id: `user_${Date.now()}`,
      username,
      email,
      displayName: username,
      dateOfBirth,
    });
    setIsLoading(false);
    return true;
  };

  const loginWithGoogle = async () => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    // Simulate OAuth - in real app, this would come from Google OAuth response
    const googleId = `google_${Date.now()}`;
    const email = `user${Date.now()}@gmail.com`;
    persistUser({
      ...MOCK_USER,
      id: googleId,
      username: `google_user_${Date.now()}`,
      email,
      displayName: "Google User",
      bio: "",
      dateOfBirth: "1995-01-01",
    });
    setIsLoading(false);
  };

  const loginWithFacebook = async () => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    // Simulate OAuth - in real app, this would come from Facebook OAuth response
    const facebookId = `fb_${Date.now()}`;
    const email = `user${Date.now()}@facebook.com`;
    persistUser({
      ...MOCK_USER,
      id: facebookId,
      username: `fb_user_${Date.now()}`,
      email,
      displayName: "Facebook User",
      bio: "",
      dateOfBirth: "1998-01-01",
    });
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
