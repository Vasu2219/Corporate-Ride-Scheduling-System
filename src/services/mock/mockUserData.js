// =============================================================================
// MOCK USER DATA FOR DEVELOPMENT
// =============================================================================

export const mockUserData = {
  // Sample users for testing
  users: [
    {
      id: 'user_123',
      email: 'john.doe@company.com',
      firstName: 'John',
      lastName: 'Doe',
      phone: '+91 98765 43210',
      role: 'user',
      department: 'Engineering',
      employeeId: 'EMP001',
      profilePicture: null,
      isActive: true,
      joinedDate: '2023-06-15T00:00:00Z',
      lastLogin: '2024-01-16T14:30:00Z',
      preferences: {
        notifications: {
          email: true,
          sms: true,
          push: true
        },
        defaultPickup: 'Whitefield Tech Park',
        defaultDrop: 'Home - Whitefield',
        paymentMethod: 'wallet'
      },
      rideHistory: {
        totalRides: 45,
        completedRides: 42,
        cancelledRides: 3,
        totalSpent: 12450,
        averageRating: 4.8,
        favoriteDriver: 'driver_003'
      }
    },
    {
      id: 'admin_001',
      email: 'admin@company.com',
      firstName: 'Admin',
      lastName: 'User',
      phone: '+91 98765 43200',
      role: 'admin',
      department: 'Operations',
      employeeId: 'ADM001',
      profilePicture: null,
      isActive: true,
      joinedDate: '2023-01-10T00:00:00Z',
      lastLogin: '2024-01-16T15:45:00Z',
      permissions: [
        'view_all_rides',
        'approve_rides',
        'manage_drivers',
        'view_analytics',
        'manage_users',
        'system_settings'
      ]
    },
    {
      id: 'user_456',
      email: 'sarah.wilson@company.com',
      firstName: 'Sarah',
      lastName: 'Wilson',
      phone: '+91 98765 43211',
      role: 'user',
      department: 'Marketing',
      employeeId: 'EMP002',
      profilePicture: null,
      isActive: true,
      joinedDate: '2023-08-22T00:00:00Z',
      lastLogin: '2024-01-16T12:15:00Z',
      preferences: {
        notifications: {
          email: true,
          sms: false,
          push: true
        },
        defaultPickup: 'Koramangala Office',
        defaultDrop: 'MG Road',
        paymentMethod: 'card'
      },
      rideHistory: {
        totalRides: 38,
        completedRides: 36,
        cancelledRides: 2,
        totalSpent: 10230,
        averageRating: 4.9,
        favoriteDriver: 'driver_001'
      }
    },
    {
      id: 'user_789',
      email: 'mike.johnson@company.com',
      firstName: 'Mike',
      lastName: 'Johnson',
      phone: '+91 98765 43212',
      role: 'user',
      department: 'Sales',
      employeeId: 'EMP003',
      profilePicture: null,
      isActive: true,
      joinedDate: '2023-09-10T00:00:00Z',
      lastLogin: '2024-01-15T18:20:00Z',
      preferences: {
        notifications: {
          email: false,
          sms: true,
          push: true
        },
        defaultPickup: 'Manyata Tech Park',
        defaultDrop: 'Hebbal',
        paymentMethod: 'upi'
      },
      rideHistory: {
        totalRides: 32,
        completedRides: 29,
        cancelledRides: 3,
        totalSpent: 8940,
        averageRating: 4.6,
        favoriteDriver: 'driver_004'
      }
    }
  ],

  // Authentication data
  authData: {
    // Valid login credentials for testing
    credentials: [
      {
        email: 'john.doe@company.com',
        password: 'password123',
        userId: 'user_123',
        role: 'user'
      },
      {
        email: 'admin@company.com',
        password: 'admin123',
        userId: 'admin_001',
        role: 'admin'
      },
      {
        email: 'sarah.wilson@company.com',
        password: 'password123',
        userId: 'user_456',
        role: 'user'
      },
      {
        email: 'mike.johnson@company.com',
        password: 'password123',
        userId: 'user_789',
        role: 'user'
      }
    ],

    // Mock JWT tokens
    tokens: {
      accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
      refreshToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.REFRESH_TOKEN',
      expiresIn: 3600
    }
  },

  // User session data
  sessions: [
    {
      userId: 'user_123',
      sessionId: 'session_001',
      deviceInfo: 'Chrome/120.0 - Windows 10',
      ipAddress: '192.168.1.100',
      loginTime: '2024-01-16T14:30:00Z',
      lastActivity: '2024-01-16T15:45:00Z',
      isActive: true
    }
  ],

  // Department list
  departments: [
    'Engineering',
    'Marketing',
    'Sales',
    'Operations',
    'HR',
    'Finance',
    'Legal',
    'Customer Support'
  ],

  // User roles and permissions
  roles: {
    user: {
      name: 'Employee',
      permissions: [
        'book_ride',
        'view_own_rides',
        'cancel_ride',
        'rate_driver',
        'update_profile'
      ]
    },
    admin: {
      name: 'Administrator',
      permissions: [
        'view_all_rides',
        'approve_rides',
        'manage_drivers',
        'view_analytics',
        'manage_users',
        'system_settings',
        'export_data',
        'send_notifications'
      ]
    },
    manager: {
      name: 'Manager',
      permissions: [
        'view_team_rides',
        'approve_team_rides',
        'view_team_analytics',
        'manage_team_users'
      ]
    }
  }
};

// User helper functions
export const userHelpers = {
  /**
   * Find user by email
   */
  findUserByEmail: (email) => {
    return mockUserData.users.find(user => user.email === email);
  },

  /**
   * Find user by ID
   */
  findUserById: (userId) => {
    return mockUserData.users.find(user => user.id === userId);
  },

  /**
   * Validate login credentials
   */
  validateCredentials: (email, password) => {
    const credentials = mockUserData.authData.credentials.find(
      cred => cred.email === email && cred.password === password
    );
    
    if (credentials) {
      const user = userHelpers.findUserById(credentials.userId);
      return {
        success: true,
        user,
        tokens: mockUserData.authData.tokens
      };
    }
    
    return {
      success: false,
      message: 'Invalid email or password'
    };
  },

  /**
   * Check if user has permission
   */
  hasPermission: (user, permission) => {
    const role = mockUserData.roles[user.role];
    return role && role.permissions.includes(permission);
  },

  /**
   * Get user's full name
   */
  getFullName: (user) => {
    return `${user.firstName} ${user.lastName}`;
  },

  /**
   * Generate new user ID
   */
  generateUserId: () => {
    return `user_${Date.now()}`;
  },

  /**
   * Create new user
   */
  createUser: (userData) => {
    const newUser = {
      id: userHelpers.generateUserId(),
      ...userData,
      isActive: true,
      joinedDate: new Date().toISOString(),
      rideHistory: {
        totalRides: 0,
        completedRides: 0,
        cancelledRides: 0,
        totalSpent: 0,
        averageRating: 0,
        favoriteDriver: null
      }
    };
    
    mockUserData.users.push(newUser);
    return newUser;
  },

  /**
   * Update user profile
   */
  updateUser: (userId, updates) => {
    const userIndex = mockUserData.users.findIndex(user => user.id === userId);
    if (userIndex !== -1) {
      mockUserData.users[userIndex] = {
        ...mockUserData.users[userIndex],
        ...updates,
        updatedAt: new Date().toISOString()
      };
      return mockUserData.users[userIndex];
    }
    return null;
  },

  /**
   * Get users by department
   */
  getUsersByDepartment: (department) => {
    return mockUserData.users.filter(user => user.department === department);
  },

  /**
   * Get active users
   */
  getActiveUsers: () => {
    return mockUserData.users.filter(user => user.isActive);
  }
};

export default mockUserData;
