import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { API_ENDPOINTS } from '../config/api';

// Define the possible roles for a user in the application
export type UserRole = 'farmer' | 'buyer';

// Interface defining the structure of a User object
export interface User {
  id?: string;
  email: string;
  name: string;
  role: UserRole;
  password?: string; // In a real app, never store plain text passwords
}

// Interface defining the shape of the authentication context
interface AuthContextType {
  user: User | null; // The current logged-in user or null if not logged in
  login: (email: string, password: string) => Promise<boolean>; // Function to handle user login
  signup: (user: User) => Promise<boolean>; // Function to handle user registration
  logout: () => void; // Function to handle user logout
  isAuthenticated: boolean; // Boolean flag indicating if a user is currently authenticated
}

// Create the AuthContext with undefined initial value
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// AuthProvider component to wrap the application and provide authentication state
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  // Effect to check for an existing session in local storage on component mount
  useEffect(() => {
    const storedSession = localStorage.getItem('village_pro_session');
    if (storedSession) {
      setUser(JSON.parse(storedSession));
    }
  }, []);

  // Function to handle user login
  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await fetch(API_ENDPOINTS.AUTH.LOGIN, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
        localStorage.setItem('village_pro_session', JSON.stringify(userData));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  // Function to handle user signup
  const signup = async (newUser: User): Promise<boolean> => {
    try {
      const response = await fetch(API_ENDPOINTS.AUTH.SIGNUP, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUser),
      });

      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
        localStorage.setItem('village_pro_session', JSON.stringify(userData));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Signup error:', error);
      return false;
    }
  };

  // Function to handle logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem('village_pro_session'); // Clear session from local storage
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to easily access the AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
