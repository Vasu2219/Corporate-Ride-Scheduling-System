import { useState, useEffect } from 'react';
import { authUtils } from '../utils';
import { authService } from '../services/api';

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = () => {
      const currentUser = authUtils.getUser();
      const authenticated = authUtils.isAuthenticated();
      
      setUser(currentUser);
      setIsAuthenticated(authenticated);
      setIsLoading(false);
    };

    checkAuth();

    // Listen for storage changes (for multi-tab sync)
    const handleStorageChange = (e) => {
      if (e.key === 'token' || e.key === 'user') {
        checkAuth();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const login = async (email, password) => {
    try {
      const result = await authService.login(email, password);
      setUser(result.user);
      setIsAuthenticated(true);
      return result;
    } catch (error) {
      throw error;
    }
  };

  const signup = async (userData) => {
    try {
      const result = await authService.signup(userData);
      return result;
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    authUtils.clearAuth();
    setUser(null);
    setIsAuthenticated(false);
  };

  const updateUser = (userData) => {
    authUtils.setAuthData(authUtils.getToken(), userData);
    setUser(userData);
  };

  return {
    user,
    isAuthenticated,
    isLoading,
    isAdmin: authUtils.isAdmin(),
    permissions: authUtils.getUserPermissions(),
    login,
    signup,
    logout,
    updateUser,
  };
};

export default useAuth;
