import React, { createContext, useState, useContext, useEffect } from 'react';

// Key for storing the auth token in localStorage
const TOKEN_KEY = 'eduone_jwt_token';

// Create Auth Context
const AuthContext = createContext(null);

// Auth Provider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedToken = localStorage.getItem(TOKEN_KEY);
      if (storedToken) {
        // Here you would typically decode the token to get user info and check expiration
        // For this example, we'll assume the token is valid if it exists.
        // A robust implementation would parse the JWT to extract user data.
        const storedUser = JSON.parse(atob(storedToken.split('.')[1])); // Simple decode
        setUser(storedUser);
        setToken(storedToken);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Error initializing auth:', error);
      // Clear storage if token is invalid
      localStorage.removeItem(TOKEN_KEY);
    } finally {
      setLoading(false);
    }
  }, []);

  // Login function
  const login = ({ user, token }) => {
    setUser(user);
    setToken(token);
    setIsAuthenticated(true);
    localStorage.setItem(TOKEN_KEY, token);
  };

  // Logout function
  const logout = () => {
    setUser(null);
    setToken(null);
    setIsAuthenticated(false);
    localStorage.removeItem(TOKEN_KEY);
  };

  // Register function - logs the user in immediately after signup
  const register = ({ user, token }) => {
    login({ user, token });
  };

  const value = {
    user,
    token,
    isAuthenticated,
    loading,
    login,
    logout,
    register,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use Auth Context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
