import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  university: string;
  bits: number;
  rating: number;
  totalSales: number;
  joinedDate: Date;
  role: 'admin' | 'user';
  bio?: string;
  location?: string;
  languages?: string[];
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  loginWithDemo: (accountId: string) => Promise<void>;
  logout: () => void;
  register: (userData: Omit<User, 'id' | 'bits' | 'rating' | 'totalSales' | 'joinedDate' | 'role'>) => Promise<void>;
  updateUser: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo accounts data
const demoUsers: Record<string, User> = {
  admin1: {
    id: 'admin1',
    name: 'Admin Demo',
    email: 'admin@add2cart.com',
    avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    university: 'Add2Cart Platform',
    bits: 5000,
    rating: 5.0,
    totalSales: 0,
    joinedDate: new Date('2023-01-01'),
    role: 'admin',
    bio: 'Platform administrator managing listings and user reports.',
    location: 'Seoul, South Korea',
    languages: ['Korean', 'English']
  },
  user1: {
    id: 'user1',
    name: 'Alex Rivera',
    email: 'alex.rivera@snu.ac.kr',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    university: 'Seoul National University',
    bits: 1250,
    rating: 4.8,
    totalSales: 23,
    joinedDate: new Date('2023-09-15'),
    role: 'user',
    bio: 'Computer Science student selling electronics and textbooks. Always responsive and reliable!',
    location: 'Gwanak-gu, Seoul',
    languages: ['English', 'Korean', 'Spanish']
  },
  user2: {
    id: 'user2',
    name: 'Sarah Chen',
    email: 'sarah.chen@yonsei.ac.kr',
    avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    university: 'Yonsei University',
    bits: 890,
    rating: 4.9,
    totalSales: 15,
    joinedDate: new Date('2023-10-20'),
    role: 'user',
    bio: 'Business major with a passion for sustainable living. Selling quality furniture and home goods.',
    location: 'Seodaemun-gu, Seoul',
    languages: ['English', 'Korean', 'Mandarin']
  },
  user3: {
    id: 'user3',
    name: 'Mike Johnson',
    email: 'mike.johnson@korea.ac.kr',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    university: 'Korea University',
    bits: 650,
    rating: 4.6,
    totalSales: 8,
    joinedDate: new Date('2023-12-01'),
    role: 'user',
    bio: 'Gaming enthusiast and engineering student. Selling gaming gear and tech accessories.',
    location: 'Seongbuk-gu, Seoul',
    languages: ['English', 'Korean']
  }
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(demoUsers.user1); // Default to user1 for demo

  const login = async (email: string, password: string) => {
    // Mock login - in real app, this would make an API call
    if (email && password) {
      // Find user by email for demo purposes
      const foundUser = Object.values(demoUsers).find(u => u.email === email);
      if (foundUser) {
        setUser(foundUser);
      } else {
        setUser(demoUsers.user1); // Default fallback
      }
    } else {
      throw new Error('Invalid credentials');
    }
  };

  const loginWithDemo = async (accountId: string) => {
    const demoUser = demoUsers[accountId];
    if (demoUser) {
      setUser(demoUser);
    } else {
      throw new Error('Demo account not found');
    }
  };

  const logout = () => {
    setUser(null);
  };

  const register = async (userData: Omit<User, 'id' | 'bits' | 'rating' | 'totalSales' | 'joinedDate' | 'role'>) => {
    // Mock registration - in real app, this would make an API call
    const newUser: User = {
      ...userData,
      id: Date.now().toString(),
      bits: 100, // Starting bits
      rating: 5.0,
      totalSales: 0,
      joinedDate: new Date(),
      role: 'user'
    };
    setUser(newUser);
  };

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updates });
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      loginWithDemo,
      logout,
      register,
      updateUser
    }}>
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
