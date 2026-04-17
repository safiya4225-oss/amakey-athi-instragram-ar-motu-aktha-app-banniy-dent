"use client";

import { createContext, useContext, useState, ReactNode } from "react";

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
  callPermission: "everyone" | "followers" | "nobody";
  videoVisibility: "public" | "private";
  allowDownload: boolean;
}

export interface PaymentMethod {
  id: string;
  type: "binance" | "visa" | "mastercard" | "debit_card";
  label: string;
  last4?: string;
  isDefault: boolean;
}

export interface Conversation {
  id: string;
  participant: User;
  lastMessage: string;
  lastMessageTime: Date;
  unread: number;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: Date;
  read: boolean;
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
  followUser: (targetUserId: string) => void;
  unfollowUser: (targetUserId: string) => void;
  isFollowing: (targetUserId: string) => boolean;
  conversations: Conversation[];
  sendMessage: (receiverId: string, content: string) => void;
  unreadCount: number;
  MOCK_USERS: User[];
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
        callPermission: "everyone",
        videoVisibility: "public",
        allowDownload: true,
      };

  const persistFollows = (follows: Set<string>) => {
    setFollowedUsers(follows);
    localStorage.setItem("instaclone_follows", JSON.stringify(Array.from(follows)));
  };

  const persistConversations = (convs: Conversation[]) => {
    setConversations(convs);
    localStorage.setItem("instaclone_conversations", JSON.stringify(convs));
  };

  const persistMessages = (msgs: Message[]) => {
    setMessages(msgs);
    localStorage.setItem("instaclone_messages", JSON.stringify(msgs));
  };

  const login = async (email: string, _password: string): Promise<boolean> => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));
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
    const googleId = `google_${Date.now()}`;
    const email = `user${Date.now()}@gmail.com`;
    persistUser({
      ...BASE_USER,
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
    const facebookId = `fb_${Date.now()}`;
    const email = `user${Date.now()}@facebook.com`;
    persistUser({
      ...BASE_USER,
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

  const followUser = (targetUserId: string) => {
    if (!user) return;
    const newFollows = new Set(followedUsers);
    if (!newFollows.has(targetUserId)) {
      newFollows.add(targetUserId);
      persistFollows(newFollows);

      // Update user's following count
      const updatedUser = { ...user, following: user.following + 1 };
      persistUser(updatedUser);

      // In a real app, this would also update the target user's follower count on the server
      // For demo purposes, we'll update the MOCK_USERS array
      const userIndex = MOCK_USERS.findIndex(u => u.id.toString() === targetUserId);
      if (userIndex >= 0) {
        MOCK_USERS[userIndex] = { ...MOCK_USERS[userIndex], followers: MOCK_USERS[userIndex].followers + 1 };
      }
    }
  };

  const unfollowUser = (targetUserId: string) => {
    if (!user) return;
    const newFollows = new Set(followedUsers);
    if (newFollows.has(targetUserId)) {
      newFollows.delete(targetUserId);
      persistFollows(newFollows);

      // Update user's following count
      const updatedUser = { ...user, following: Math.max(0, user.following - 1) };
      persistUser(updatedUser);

      // In a real app, this would also update the target user's follower count on the server
      // For demo purposes, we'll update the MOCK_USERS array
      const userIndex = MOCK_USERS.findIndex(u => u.id.toString() === targetUserId);
      if (userIndex >= 0) {
        MOCK_USERS[userIndex] = { ...MOCK_USERS[userIndex], followers: Math.max(0, MOCK_USERS[userIndex].followers - 1) };
      }
    }
  };

  const isFollowing = (targetUserId: string) => {
    return followedUsers.has(targetUserId);
  };

  const sendMessage = (receiverId: string, content: string) => {
    if (!user) return;
    const newMsg: Message = {
      id: `msg_${Date.now()}`,
      senderId: user.id,
      receiverId,
      content,
      timestamp: new Date(),
      read: false,
    };
    const updatedMsgs = [...messages, newMsg];
    persistMessages(updatedMsgs);

    const existingConvoIdx = conversations.findIndex((c) => c.participant.id === receiverId);
    let updatedConvos: Conversation[];
    if (existingConvoIdx >= 0) {
      updatedConvos = [...conversations];
      updatedConvos[existingConvoIdx] = {
        ...updatedConvos[existingConvoIdx],
        lastMessage: content,
        lastMessageTime: new Date(),
        unread: updatedConvos[existingConvoIdx].unread + 1,
      };
    } else {
      const receiver = MOCK_USERS.find((u) => u.id === receiverId) || {
        id: receiverId,
        username: receiverId,
        displayName: receiverId,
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
  callPermission: "everyone",
  videoVisibility: "public",
  allowDownload: true,
      };
      updatedConvos = [
        {
          id: `conv_${Date.now()}`,
          participant: receiver,
          lastMessage: content,
          lastMessageTime: new Date(),
          unread: 1,
        },
        ...conversations,
      ];
    }
    persistConversations(updatedConvos);
  };

  const unreadCount = conversations.reduce((acc, c) => acc + c.unread, 0);

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      login,
      register,
      loginWithGoogle,
      loginWithFacebook,
      logout,
      updateProfile,
      followUser,
      unfollowUser,
      isFollowing,
      conversations,
      sendMessage,
      unreadCount,
      MOCK_USERS,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
