import React, { createContext, useContext, useEffect, useState } from 'react';

export type Role = 'user' | 'admin' | null;

export interface User {
  id: string;
  name: string;
  email: string;
  company?: string;
  phone?: string;
  role: Role;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  role: Role;
  isLoggedIn: boolean;
  login: (userData: User, token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [role, setRole] = useState<Role>(null);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Restore session from localStorage on mount
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');
    const storedRole = localStorage.getItem('role') as Role;

    if (storedUser && storedToken && storedRole) {
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
      setRole(storedRole);
      setIsLoggedIn(true);
    }
    // Initialize mock admin if not present
    const mockUsers = localStorage.getItem('mockUsers');
    if (!mockUsers) {
      const defaultAdmin = {
        id: 'admin-1',
        name: 'Admin',
        email: 'admin@email.com',
        password: 'Admin@123',
        role: 'admin' as Role,
      };
      localStorage.setItem('mockUsers', JSON.stringify([defaultAdmin]));
    }
    setLoading(false);
  }, []);

  const login = (userData: User, jwtToken: string) => {
    setUser(userData);
    setToken(jwtToken);
    setRole(userData.role);
    setIsLoggedIn(true);

    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', jwtToken);
    localStorage.setItem('role', userData.role || '');
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setRole(null);
    setIsLoggedIn(false);

    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.removeItem('role');
  };

  if (loading) {
    return null; // or a loading spinner
  }

  return (
    <AuthContext.Provider value={{ user, token, role, isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
