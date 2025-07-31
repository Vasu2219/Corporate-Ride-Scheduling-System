/**
 * Authentication utility functions
 */

export const AUTH_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  REFRESH_TOKEN: 'refreshToken',
};

export const authUtils = {
  /**
   * Store authentication data in localStorage
   */
  setAuthData: (token, user, refreshToken = null) => {
    localStorage.setItem(AUTH_KEYS.TOKEN, token);
    localStorage.setItem(AUTH_KEYS.USER, JSON.stringify(user));
    if (refreshToken) {
      localStorage.setItem(AUTH_KEYS.REFRESH_TOKEN, refreshToken);
    }
  },

  /**
   * Get stored authentication token
   */
  getToken: () => {
    return localStorage.getItem(AUTH_KEYS.TOKEN);
  },

  /**
   * Get stored user data
   */
  getUser: () => {
    const user = localStorage.getItem(AUTH_KEYS.USER);
    return user ? JSON.parse(user) : null;
  },

  /**
   * Get stored refresh token
   */
  getRefreshToken: () => {
    return localStorage.getItem(AUTH_KEYS.REFRESH_TOKEN);
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated: () => {
    const token = authUtils.getToken();
    const user = authUtils.getUser();
    return !!(token && user);
  },

  /**
   * Check if user has admin role
   */
  isAdmin: () => {
    const user = authUtils.getUser();
    return user?.role === 'admin' || user?.role === 'ADMIN';
  },

  /**
   * Clear all authentication data
   */
  clearAuth: () => {
    localStorage.removeItem(AUTH_KEYS.TOKEN);
    localStorage.removeItem(AUTH_KEYS.USER);
    localStorage.removeItem(AUTH_KEYS.REFRESH_TOKEN);
  },

  /**
   * Check if token is expired (basic check)
   */
  isTokenExpired: (token = null) => {
    const authToken = token || authUtils.getToken();
    if (!authToken) return true;

    try {
      const payload = JSON.parse(atob(authToken.split('.')[1]));
      const currentTime = Date.now() / 1000;
      return payload.exp < currentTime;
    } catch (error) {
      console.error('Error checking token expiration:', error);
      return true;
    }
  },

  /**
   * Get user permissions/roles
   */
  getUserPermissions: () => {
    const user = authUtils.getUser();
    const isAdmin = user?.role === 'admin' || user?.role === 'ADMIN';
    return {
      canBookRides: !!user,
      canViewDashboard: !!user,
      canAccessAdmin: isAdmin,
      canApproveRides: isAdmin,
      canViewAnalytics: isAdmin,
    };
  },
};

export default authUtils;
