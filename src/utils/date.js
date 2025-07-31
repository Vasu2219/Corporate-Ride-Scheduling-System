/**
 * Date and time utility functions
 */

export const dateUtils = {
  /**
   * Format date for display
   */
  formatDate: (date, options = {}) => {
    const defaultOptions = {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    };
    return new Date(date).toLocaleDateString('en-US', { ...defaultOptions, ...options });
  },

  /**
   * Format time for display
   */
  formatTime: (date, options = {}) => {
    const defaultOptions = {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    };
    return new Date(date).toLocaleTimeString('en-US', { ...defaultOptions, ...options });
  },

  /**
   * Format date and time for display
   */
  formatDateTime: (date) => {
    const dateObj = new Date(date);
    return {
      date: dateUtils.formatDate(dateObj),
      time: dateUtils.formatTime(dateObj),
      full: dateObj.toLocaleString('en-US'),
    };
  },

  /**
   * Check if date is in the future
   */
  isFuture: (date) => {
    return new Date(date) > new Date();
  },

  /**
   * Check if date is in the past
   */
  isPast: (date) => {
    return new Date(date) < new Date();
  },

  /**
   * Get time difference in minutes
   */
  getMinutesDifference: (date1, date2 = new Date()) => {
    const diff = new Date(date1) - new Date(date2);
    return Math.floor(diff / (1000 * 60));
  },

  /**
   * Check if booking is within minimum advance time
   */
  isValidBookingTime: (dateTime, minAdvanceMinutes = 30) => {
    const minutesDiff = dateUtils.getMinutesDifference(dateTime);
    return minutesDiff >= minAdvanceMinutes;
  },

  /**
   * Get relative time string (e.g., "2 hours ago", "in 30 minutes")
   */
  getRelativeTime: (date) => {
    const now = new Date();
    const targetDate = new Date(date);
    const diffInSeconds = Math.floor((targetDate - now) / 1000);
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    const diffInHours = Math.floor(diffInMinutes / 60);
    const diffInDays = Math.floor(diffInHours / 24);

    if (Math.abs(diffInDays) >= 1) {
      return diffInDays > 0 ? `in ${diffInDays} day${diffInDays > 1 ? 's' : ''}` : `${Math.abs(diffInDays)} day${Math.abs(diffInDays) > 1 ? 's' : ''} ago`;
    } else if (Math.abs(diffInHours) >= 1) {
      return diffInHours > 0 ? `in ${diffInHours} hour${diffInHours > 1 ? 's' : ''}` : `${Math.abs(diffInHours)} hour${Math.abs(diffInHours) > 1 ? 's' : ''} ago`;
    } else if (Math.abs(diffInMinutes) >= 1) {
      return diffInMinutes > 0 ? `in ${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''}` : `${Math.abs(diffInMinutes)} minute${Math.abs(diffInMinutes) > 1 ? 's' : ''} ago`;
    } else {
      return 'now';
    }
  },
};

export default dateUtils;
