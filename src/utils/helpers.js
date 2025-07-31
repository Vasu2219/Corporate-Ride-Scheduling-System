/**
 * General utility functions
 */

export const formatters = {
  /**
   * Capitalize first letter of each word
   */
  capitalizeWords: (str) => {
    return str.replace(/\w\S*/g, (txt) =>
      txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
    );
  },

  /**
   * Format status for display
   */
  formatStatus: (status) => {
    if (!status) return 'Pending';
    return formatters.capitalizeWords(status.replace(/[_-]/g, ' '));
  },

  /**
   * Truncate text with ellipsis
   */
  truncateText: (text, maxLength = 50) => {
    if (!text || text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  },

  /**
   * Format currency
   */
  formatCurrency: (amount, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
    }).format(amount);
  },

  /**
   * Format distance
   */
  formatDistance: (distance, unit = 'km') => {
    return `${distance} ${unit}`;
  },
};

export const constants = {
  RIDE_STATUS: {
    PENDING: 'pending',
    APPROVED: 'approved',
    REJECTED: 'rejected',
    CANCELLED: 'cancelled',
    COMPLETED: 'completed',
  },
  
  USER_ROLES: {
    USER: 'USER',
    ADMIN: 'ADMIN',
  },

  API_ENDPOINTS: {
    LOGIN: '/user/login',
    USER_RIDES: '/ride/user',
    BOOK_RIDE: '/ride/book',
    DELETE_RIDE: '/ride',
    ADMIN_RIDES: '/admin/rides',
    APPROVE_RIDE: '/admin/ride',
    REJECT_RIDE: '/admin/ride',
    ANALYTICS: '/admin/analytics',
  },

  STORAGE_KEYS: {
    TOKEN: 'token',
    USER: 'user',
    REFRESH_TOKEN: 'refreshToken',
  },

  ROUTE_PATHS: {
    LOGIN: '/login',
    DASHBOARD: '/dashboard',
    BOOK_RIDE: '/book-ride',
    ADMIN: '/admin',
  },
};

// Export individual constants for convenience
export const { RIDE_STATUS, USER_ROLES, API_ENDPOINTS, STORAGE_KEYS, ROUTE_PATHS } = constants;

export const helpers = {
  /**
   * Debounce function calls
   */
  debounce: (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  /**
   * Generate unique ID
   */
  generateId: () => {
    return Math.random().toString(36).substr(2, 9);
  },

  /**
   * Deep clone object
   */
  deepClone: (obj) => {
    return JSON.parse(JSON.stringify(obj));
  },

  /**
   * Check if object is empty
   */
  isEmpty: (obj) => {
    return Object.keys(obj).length === 0;
  },

  /**
   * Get initials from name
   */
  getInitials: (name) => {
    if (!name) return '';
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .substring(0, 2);
  },

  /**
   * Generate random color
   */
  getRandomColor: () => {
    const colors = [
      '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', 
      '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  },
};

export default {
  formatters,
  constants,
  helpers,
};
