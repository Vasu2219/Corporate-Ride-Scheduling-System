/**
 * Navigation utility functions for role-based routing
 */

/**
 * Get the appropriate dashboard route based on user role
 * @param {Object} user - User object with role property
 * @returns {string} - Route path
 */
export const getDashboardRoute = (user) => {
  if (!user) return '/login';
  
  const userRole = user.role?.toLowerCase();
  
  switch (userRole) {
    case 'admin':
      return '/admin';
    case 'employee':
    case 'user':
    default:
      return '/dashboard';
  }
};

/**
 * Navigate to appropriate dashboard based on user role
 * @param {Function} navigate - React Router navigate function
 * @param {Object} user - User object with role property
 */
export const navigateToDashboard = (navigate, user) => {
  const route = getDashboardRoute(user);
  navigate(route, { replace: true });
};

export default {
  getDashboardRoute,
  navigateToDashboard
};
