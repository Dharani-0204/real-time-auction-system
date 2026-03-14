
import React, { createContext, useContext, useState, useEffect } from "react";
import { User, UserRole, AuthState } from "@/types";

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// In a real app, this would come from an API
const mockUsers: User[] = [
  {
    id: "1",
    name: "John Seller",
    email: "seller@example.com",
    role: "seller",
  },
  {
    id: "2",
    name: "Jane Bidder",
    email: "bidder@example.com",
    role: "bidder",
  },
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: true,
  });

  useEffect(() => {
    // Check for existing token in localStorage
    const token = localStorage.getItem("auction_token");
    const userData = localStorage.getItem("auction_user");
    
    if (token && userData) {
      try {
        const user = JSON.parse(userData) as User;
        setAuthState({
          user,
          token,
          isAuthenticated: true,
          isLoading: false,
        });
      } catch (error) {
        console.error("Error parsing user data:", error);
        setAuthState({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
        });
      }
    } else {
      setAuthState((prev) => ({ ...prev, isLoading: false }));
    }
  }, []);

  const login = async (email: string, password: string) => {
    // In a real app, this would be an API call
    const user = mockUsers.find((u) => u.email === email);
    
    if (!user) {
      throw new Error("Invalid credentials");
    }
    
    // Simulate token generation
    const token = `mock-jwt-token-${user.id}`;
    
    // Update state and localStorage
    setAuthState({
      user,
      token,
      isAuthenticated: true,
      isLoading: false,
    });
    
    localStorage.setItem("auction_token", token);
    localStorage.setItem("auction_user", JSON.stringify(user));
  };

  const register = async (name: string, email: string, password: string, role: UserRole) => {
    // In a real app, this would be an API call
    if (mockUsers.some((u) => u.email === email)) {
      throw new Error("Email already in use");
    }
    
    const newUser: User = {
      id: `${mockUsers.length + 1}`,
      name,
      email,
      role,
    };
    
    // Simulate token generation
    const token = `mock-jwt-token-${newUser.id}`;
    
    // Update state and localStorage
    setAuthState({
      user: newUser,
      token,
      isAuthenticated: true,
      isLoading: false,
    });
    
    localStorage.setItem("auction_token", token);
    localStorage.setItem("auction_user", JSON.stringify(newUser));
  };

  const logout = () => {
    // Clear state and localStorage
    setAuthState({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
    });
    
    localStorage.removeItem("auction_token");
    localStorage.removeItem("auction_user");
  };

  return (
    <AuthContext.Provider
      value={{
        ...authState,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
