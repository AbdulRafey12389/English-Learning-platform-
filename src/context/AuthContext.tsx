import React, { createContext, useContext, useState, useEffect } from 'react';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  preferredLang: 'ur' | 'hi' | 'both';
  dailyGoalMinutes: number;
  streakDays: number;
  avatarUrl?: string;
  isDemoUser: boolean;
}

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  login: (email: string, password?: string) => Promise<boolean>;
  signup: (name: string, email: string, level?: UserProfile['level']) => Promise<boolean>;
  logout: () => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
}

const DEFAULT_USER: UserProfile = {
  id: 'usr_demo_101',
  name: 'Hamza Khan',
  email: 'hamza@example.com',
  level: 'Intermediate',
  preferredLang: 'ur',
  dailyGoalMinutes: 15,
  streakDays: 4,
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
  isDemoUser: true
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const stored = localStorage.getItem('tm-user');
      if (stored) {
        return JSON.parse(stored);
      }
      return DEFAULT_USER; // Default to demo session for ease of exploring all features
    } catch {
      return DEFAULT_USER;
    }
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return user !== null;
  });

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('tm-user', JSON.stringify(user));
        setIsAuthenticated(true);
      } else {
        localStorage.removeItem('tm-user');
        setIsAuthenticated(false);
      }
    } catch (e) {
      console.error('Failed to sync user storage', e);
    }
  }, [user]);

  const login = async (email: string, _password?: string): Promise<boolean> => {
    const newUser: UserProfile = {
      ...DEFAULT_USER,
      email,
      name: email.split('@')[0] || 'Learner',
      isDemoUser: true
    };
    setUser(newUser);
    return true;
  };

  const signup = async (
    name: string,
    email: string,
    level: UserProfile['level'] = 'Intermediate'
  ): Promise<boolean> => {
    const newUser: UserProfile = {
      id: 'usr_' + Date.now(),
      name,
      email,
      level,
      preferredLang: 'ur',
      dailyGoalMinutes: 15,
      streakDays: 1,
      isDemoUser: true
    };
    setUser(newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    setUser(prev => (prev ? { ...prev, ...updates } : null));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        signup,
        logout,
        updateProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
