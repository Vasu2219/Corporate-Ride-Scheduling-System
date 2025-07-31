// =============================================================================
// MOCK DATA EXPORTS - CENTRALIZED ACCESS TO ALL MOCK DATA
// =============================================================================

// Import all mock data modules
import mockRideData, { mockHelpers as rideHelpers } from './mockRideData';
import mockAnalyticsData, { analyticsHelpers } from './mockAnalyticsData';
import mockUserData, { userHelpers } from './mockUserData';

// Export all mock data and helpers
export {
  // Ride-related data and helpers
  mockRideData,
  rideHelpers,
  
  // Analytics data and helpers
  mockAnalyticsData,
  analyticsHelpers,
  
  // User data and helpers
  mockUserData,
  userHelpers
};

// Combined mock data object for easy access
export const mockData = {
  rides: mockRideData,
  analytics: mockAnalyticsData,
  users: mockUserData
};

// Combined helpers object
export const mockHelpers = {
  rides: rideHelpers,
  analytics: analyticsHelpers,
  users: userHelpers
};

// Default export for convenience
export default {
  data: mockData,
  helpers: mockHelpers
};
