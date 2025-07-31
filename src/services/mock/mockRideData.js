// =============================================================================
// MOCK RIDE DATA FOR DEVELOPMENT
// =============================================================================

export const mockRideData = {
  rides: [
    {
      id: '1',
      userId: 'user_123',
      userName: 'John Doe',
      userEmail: 'john.doe@company.com',
      pickup: 'Tech Park, Bangalore',
      drop: 'Koramangala, Bangalore',
      scheduleTime: '2024-01-15T09:30:00Z',
      bookingTime: '2024-01-14T18:45:00Z',
      status: 'completed',
      estimatedFare: 180,
      actualFare: 175,
      driver: {
        id: 'driver_001',
        name: 'Rajesh Kumar',
        phone: '+91 98765 43210',
        vehicle: 'KA-01-AB-1234',
        rating: 4.8
      },
      acceptedAt: '2024-01-14T19:00:00Z',
      completedAt: '2024-01-15T10:15:00Z',
      feedback: {
        rating: 5,
        comment: 'Excellent service!'
      }
    },
    {
      id: '2',
      userId: 'user_123',
      userName: 'John Doe',
      userEmail: 'john.doe@company.com',
      pickup: 'Home - Whitefield',
      drop: 'Office - Electronic City',
      scheduleTime: '2024-01-16T08:00:00Z',
      bookingTime: '2024-01-15T20:30:00Z',
      status: 'accepted',
      estimatedFare: 320,
      driver: {
        id: 'driver_002',
        name: 'Suresh Reddy',
        phone: '+91 98765 43211',
        vehicle: 'KA-02-CD-5678',
        rating: 4.6
      },
      acceptedAt: '2024-01-15T21:00:00Z'
    },
    {
      id: '3',
      userId: 'user_456',
      userName: 'Sarah Wilson',
      userEmail: 'sarah.wilson@company.com',
      pickup: 'Airport Terminal 1',
      drop: 'Hotel Leela Palace',
      scheduleTime: '2024-01-16T14:30:00Z',
      bookingTime: '2024-01-16T13:45:00Z',
      status: 'pending',
      estimatedFare: 450
    },
    {
      id: '4',
      userId: 'user_789',
      userName: 'Mike Johnson',
      userEmail: 'mike.johnson@company.com',
      pickup: 'Brigade Road',
      drop: 'MG Road Metro Station',
      scheduleTime: '2024-01-15T19:00:00Z',
      bookingTime: '2024-01-15T17:30:00Z',
      status: 'cancelled',
      estimatedFare: 85,
      cancelledAt: '2024-01-15T18:00:00Z',
      cancellationReason: 'User cancelled - Change of plans'
    },
    {
      id: '5',
      userId: 'user_123',
      userName: 'John Doe',
      userEmail: 'john.doe@company.com',
      pickup: 'Forum Mall',
      drop: 'Home - Whitefield',
      scheduleTime: '2024-01-14T21:30:00Z',
      bookingTime: '2024-01-14T20:45:00Z',
      status: 'completed',
      estimatedFare: 285,
      actualFare: 290,
      driver: {
        id: 'driver_003',
        name: 'Venkat Rao',
        phone: '+91 98765 43212',
        vehicle: 'KA-03-EF-9012',
        rating: 4.9
      },
      acceptedAt: '2024-01-14T21:00:00Z',
      completedAt: '2024-01-14T22:20:00Z',
      feedback: {
        rating: 4,
        comment: 'Good ride, but driver was a bit late'
      }
    },
    {
      id: '6',
      userId: 'user_456',
      userName: 'Sarah Wilson',
      userEmail: 'sarah.wilson@company.com',
      pickup: 'Cubbon Park',
      drop: 'Commercial Street',
      scheduleTime: '2024-01-17T16:00:00Z',
      bookingTime: '2024-01-17T15:30:00Z',
      status: 'pending',
      estimatedFare: 120
    },
    {
      id: '7',
      userId: 'user_789',
      userName: 'Mike Johnson',
      userEmail: 'mike.johnson@company.com',
      pickup: 'Office - Manyata Tech Park',
      drop: 'Home - Hebbal',
      scheduleTime: '2024-01-17T18:30:00Z',
      bookingTime: '2024-01-17T16:45:00Z',
      status: 'accepted',
      estimatedFare: 195,
      driver: {
        id: 'driver_004',
        name: 'Pradeep Singh',
        phone: '+91 98765 43213',
        vehicle: 'KA-04-GH-3456',
        rating: 4.7
      },
      acceptedAt: '2024-01-17T17:00:00Z'
    }
  ],

  // Ride status options
  rideStatuses: [
    { value: 'pending', label: 'Pending', color: '#F59E0B' },
    { value: 'accepted', label: 'Accepted', color: '#3B82F6' },
    { value: 'in_progress', label: 'In Progress', color: '#8B5CF6' },
    { value: 'completed', label: 'Completed', color: '#10B981' },
    { value: 'cancelled', label: 'Cancelled', color: '#EF4444' }
  ],

  // Common pickup/drop locations for suggestions
  commonLocations: [
    'Bangalore Airport (Terminal 1)',
    'Bangalore Airport (Terminal 2)',
    'Tech Park - Electronic City',
    'Manyata Tech Park',
    'Koramangala',
    'Whitefield',
    'Hebbal',
    'MG Road',
    'Brigade Road',
    'Commercial Street',
    'Forum Mall',
    'UB City Mall',
    'Cubbon Park',
    'Lalbagh Botanical Garden',
    'Bangalore Railway Station',
    'Majestic Bus Station',
    'ISKCON Temple',
    'Vidhana Soudha',
    'Bangalore Palace',
    'Bannerghatta National Park'
  ],

  // Driver pool for assignments
  availableDrivers: [
    {
      id: 'driver_001',
      name: 'Rajesh Kumar',
      phone: '+91 98765 43210',
      vehicle: 'KA-01-AB-1234',
      rating: 4.8,
      totalRides: 1250,
      isAvailable: true,
      currentLocation: 'Tech Park'
    },
    {
      id: 'driver_002',
      name: 'Suresh Reddy',
      phone: '+91 98765 43211',
      vehicle: 'KA-02-CD-5678',
      rating: 4.6,
      totalRides: 980,
      isAvailable: false,
      currentLocation: 'Whitefield'
    },
    {
      id: 'driver_003',
      name: 'Venkat Rao',
      phone: '+91 98765 43212',
      vehicle: 'KA-03-EF-9012',
      rating: 4.9,
      totalRides: 1580,
      isAvailable: true,
      currentLocation: 'Forum Mall'
    },
    {
      id: 'driver_004',
      name: 'Pradeep Singh',
      phone: '+91 98765 43213',
      vehicle: 'KA-04-GH-3456',
      rating: 4.7,
      totalRides: 1120,
      isAvailable: false,
      currentLocation: 'Manyata Tech Park'
    },
    {
      id: 'driver_005',
      name: 'Anil Sharma',
      phone: '+91 98765 43214',
      vehicle: 'KA-05-IJ-7890',
      rating: 4.5,
      totalRides: 890,
      isAvailable: true,
      currentLocation: 'Koramangala'
    }
  ]
};

// Helper functions for mock data
export const mockHelpers = {
  /**
   * Get rides by user ID
   */
  getRidesByUserId: (userId) => {
    return mockRideData.rides.filter(ride => ride.userId === userId);
  },

  /**
   * Get rides by status
   */
  getRidesByStatus: (status) => {
    return mockRideData.rides.filter(ride => ride.status === status);
  },

  /**
   * Get available drivers
   */
  getAvailableDrivers: () => {
    return mockRideData.availableDrivers.filter(driver => driver.isAvailable);
  },

  /**
   * Generate a new ride ID
   */
  generateRideId: () => {
    return (mockRideData.rides.length + 1).toString();
  },

  /**
   * Add a new ride to mock data
   */
  addRide: (rideData) => {
    const newRide = {
      id: mockHelpers.generateRideId(),
      ...rideData,
      bookingTime: new Date().toISOString(),
      status: 'pending'
    };
    mockRideData.rides.push(newRide);
    return newRide;
  },

  /**
   * Update ride status
   */
  updateRideStatus: (rideId, status, additionalData = {}) => {
    const rideIndex = mockRideData.rides.findIndex(ride => ride.id === rideId);
    if (rideIndex !== -1) {
      mockRideData.rides[rideIndex] = {
        ...mockRideData.rides[rideIndex],
        status,
        ...additionalData,
        updatedAt: new Date().toISOString()
      };
      return mockRideData.rides[rideIndex];
    }
    return null;
  }
};

export default mockRideData;
