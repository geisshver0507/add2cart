import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'student' | 'admin';
  bits: number;
  reputation: number;
  joinedDate: string;
  location: string;
  bio?: string;
  verified: boolean;
  responseTime: string;
  languages: string[];
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo user data
const demoUser: User = {
  id: 'current-user',
  name: 'Alex Johnson',
  email: 'alex.johnson@university.edu',
  avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
  role: 'student',
  bits: 1250,
  reputation: 4.8,
  joinedDate: '2023-09-15',
  location: 'Campus Dorms',
  bio: 'Computer Science major, love tech gadgets and books. Always looking for good deals!',
  verified: true,
  responseTime: 'Usually responds within 2 hours',
  languages: ['English', 'Spanish', 'French']
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Demo login - accept any email/password
    if (email && password) {
      setUser(demoUser);
      return true;
    }
    return false;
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
