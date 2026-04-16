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
};

// Mock users for reels/explore and profiles
export let MOCK_USERS: User[] = [
  {
    id: "alice_92",
    username: "alice_92",
    displayName: "Alice",
    email: "alice@example.com",
    avatar: null,
    coverPhoto: null,
    bio: "Travel enthusiast 🌍 Photography | Travel",
    dateOfBirth: "1995-03-15",
    followers: 12500,
    following: 340,
    posts: 42,
    verified: true,
    isMonetized: true,
    paymentMethods: [],
  },
  {
    id: "bob_dev",
    username: "bob_dev",
    displayName: "Bob Developer",
    email: "bob@example.com",
    avatar: null,
    coverPhoto: null,
    bio: "Full-stack dev | Open source lover",
    dateOfBirth: "1992-07-22",
    followers: 8900,
    following: 210,
    posts: 28,
    verified: false,
    isMonetized: true,
    paymentMethods: [],
  },
  {
    id: "carol_art",
    username: "carol_art",
    displayName: "Carol Art",
    email: "carol@example.com",
    avatar: null,
    coverPhoto: null,
    bio: "Digital artist | Commissions open",
    dateOfBirth: "1998-11-05",
    followers: 25000,
    following: 180,
    posts: 63,
    verified: true,
    isMonetized: true,
    paymentMethods: [],
  },
  {
    id: "dave_photo",
    username: "dave_photo",
    displayName: "Dave Photography",
    email: "dave@example.com",
    avatar: null,
    coverPhoto: null,
    bio: "Capturing moments 📸",
    dateOfBirth: "1990-01-20",
    followers: 45200,
    following: 567,
    posts: 156,
    verified: true,
    isMonetized: true,
    paymentMethods: [],
  },
];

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
  const [followedUsers, setFollowedUsers] = useState<Set<string>>(() => {
    if (typeof window === "undefined") return new Set();
    try {
      const stored = localStorage.getItem("instaclone_follows");
      return stored ? new Set(JSON.parse(stored)) : new Set();
    } catch {
      return new Set();
    }
  });
  const [conversations, setConversations] = useState<Conversation[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const stored = localStorage.getItem("instaclone_conversations");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });
  const [messages, setMessages] = useState<Message[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const stored = localStorage.getItem("instaclone_messages");
      return stored ? JSON.parse(stored).map((m: any) => ({ ...m, timestamp: new Date(m.timestamp) })) : [];
    } catch {
      return [];
    }
  });

  const persistUser = (u: User) => {
    setUser(u);
    localStorage.setItem("instaclone_user", JSON.stringify(u));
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
