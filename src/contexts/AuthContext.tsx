import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar: string;
  bits: number;
  reputation: number;
  bio?: string;
  location?: string;
  languages?: string[];
  joinedDate?: string;
  totalSales?: number;
  responseTime?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo user data
const demoUser: User = {
  id: 'user-1',
  email: 'sarah.kim@university.edu',
  name: 'Sarah Kim',
  avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
  bits: 1250,
  reputation: 4.8,
  bio: 'Computer Science major passionate about technology and sustainable living. I love finding great deals and helping fellow students get the items they need at fair prices.',
  location: 'Seoul National University',
  languages: ['English', 'Korean', 'Japanese'],
  joinedDate: '2023-09-15',
  totalSales: 32,
  responseTime: 'Usually responds within 2 hours'
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(demoUser);

  const login = async (email: string, password: string) => {
    // Simulate login
    setUser(demoUser);
  };

  const logout = () => {
    setUser(null);
  };

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updates });
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
