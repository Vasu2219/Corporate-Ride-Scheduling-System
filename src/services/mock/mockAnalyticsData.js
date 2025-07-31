// =============================================================================
// MOCK ANALYTICS DATA FOR DEVELOPMENT
// =============================================================================

export const mockAnalyticsData = {
  // Overall statistics
  overview: {
    totalRides: 1247,
    activeUsers: 89,
    totalRevenue: 185420,
    averageRating: 4.7,
    completionRate: 94.2,
    cancellationRate: 5.8,
    averageFare: 245,
    peakHours: ['08:00-10:00', '18:00-20:00']
  },

  // Ride statistics by time period
  rideStats: {
    today: {
      total: 23,
      completed: 18,
      cancelled: 2,
      pending: 3,
      revenue: 4250
    },
    thisWeek: {
      total: 167,
      completed: 155,
      cancelled: 8,
      pending: 4,
      revenue: 38920
    },
    thisMonth: {
      total: 742,
      completed: 695,
      cancelled: 31,
      pending: 16,
      revenue: 172850
    }
  },

  // Daily ride data for charts (last 7 days)
  dailyRides: [
    { date: '2024-01-10', rides: 18, revenue: 4280 },
    { date: '2024-01-11', rides: 22, revenue: 5120 },
    { date: '2024-01-12', rides: 25, revenue: 5890 },
    { date: '2024-01-13', rides: 19, revenue: 4650 },
    { date: '2024-01-14', rides: 28, revenue: 6420 },
    { date: '2024-01-15', rides: 31, revenue: 7280 },
    { date: '2024-01-16', rides: 24, revenue: 5280 }
  ],

  // Weekly ride data for charts (last 8 weeks)
  weeklyRides: [
    { week: 'Week 1', rides: 142, revenue: 32850 },
    { week: 'Week 2', rides: 156, revenue: 36240 },
    { week: 'Week 3', rides: 134, revenue: 31180 },
    { week: 'Week 4', rides: 167, revenue: 38920 },
    { week: 'Week 5', rides: 145, revenue: 33670 },
    { week: 'Week 6', rides: 159, revenue: 37080 },
    { week: 'Week 7', rides: 171, revenue: 39850 },
    { week: 'Week 8', rides: 167, revenue: 38920 }
  ],

  // Monthly data (last 6 months)
  monthlyRides: [
    { month: 'Aug 2023', rides: 580, revenue: 135200 },
    { month: 'Sep 2023', rides: 612, revenue: 142880 },
    { month: 'Oct 2023', rides: 645, revenue: 150450 },
    { month: 'Nov 2023', rides: 698, revenue: 162820 },
    { month: 'Dec 2023', rides: 724, revenue: 168980 },
    { month: 'Jan 2024', rides: 742, revenue: 172850 }
  ],

  // Hourly distribution (24 hours)
  hourlyDistribution: [
    { hour: '00:00', rides: 2 },
    { hour: '01:00', rides: 1 },
    { hour: '02:00', rides: 0 },
    { hour: '03:00', rides: 1 },
    { hour: '04:00', rides: 3 },
    { hour: '05:00', rides: 8 },
    { hour: '06:00', rides: 15 },
    { hour: '07:00', rides: 28 },
    { hour: '08:00', rides: 45 },
    { hour: '09:00', rides: 52 },
    { hour: '10:00', rides: 38 },
    { hour: '11:00', rides: 32 },
    { hour: '12:00', rides: 29 },
    { hour: '13:00', rides: 25 },
    { hour: '14:00', rides: 22 },
    { hour: '15:00', rides: 26 },
    { hour: '16:00', rides: 31 },
    { hour: '17:00', rides: 38 },
    { hour: '18:00', rides: 48 },
    { hour: '19:00', rides: 41 },
    { hour: '20:00', rides: 33 },
    { hour: '21:00', rides: 25 },
    { hour: '22:00', rides: 18 },
    { hour: '23:00', rides: 12 }
  ],

  // Popular routes
  popularRoutes: [
    {
      route: 'Tech Park → Airport',
      rides: 89,
      avgFare: 420,
      popularity: 95
    },
    {
      route: 'Whitefield → Electronic City',
      rides: 76,
      avgFare: 380,
      popularity: 85
    },
    {
      route: 'Koramangala → MG Road',
      rides: 65,
      avgFare: 180,
      popularity: 78
    },
    {
      route: 'Airport → Hotel District',
      rides: 58,
      avgFare: 450,
      popularity: 72
    },
    {
      route: 'Manyata → Hebbal',
      rises: 52,
      avgFare: 220,
      popularity: 68
    }
  ],

  // User statistics
  userStats: {
    newUsers: {
      today: 3,
      thisWeek: 12,
      thisMonth: 45
    },
    activeUsers: {
      today: 18,
      thisWeek: 67,
      thisMonth: 89
    },
    topUsers: [
      {
        id: 'user_123',
        name: 'John Doe',
        email: 'john.doe@company.com',
        totalRides: 45,
        totalSpent: 12450,
        avgRating: 4.8
      },
      {
        id: 'user_456',
        name: 'Sarah Wilson',
        email: 'sarah.wilson@company.com',
        totalRides: 38,
        totalSpent: 10230,
        avgRating: 4.9
      },
      {
        id: 'user_789',
        name: 'Mike Johnson',
        email: 'mike.johnson@company.com',
        totalRides: 32,
        totalSpent: 8940,
        avgRating: 4.6
      }
    ]
  },

  // Driver performance
  driverStats: {
    totalDrivers: 45,
    activeDrivers: 32,
    averageRating: 4.7,
    topDrivers: [
      {
        id: 'driver_003',
        name: 'Venkat Rao',
        totalRides: 1580,
        rating: 4.9,
        earnings: 445200,
        onlineHours: 240
      },
      {
        id: 'driver_001',
        name: 'Rajesh Kumar',
        totalRides: 1250,
        rating: 4.8,
        earnings: 352500,
        onlineHours: 220
      },
      {
        id: 'driver_004',
        name: 'Pradeep Singh',
        totalRides: 1120,
        rating: 4.7,
        earnings: 315800,
        onlineHours: 210
      }
    ]
  },

  // Revenue breakdown
  revenueBreakdown: {
    byCategory: [
      { category: 'Regular Rides', amount: 145680, percentage: 84.3 },
      { category: 'Airport Rides', amount: 18950, percentage: 11.0 },
      { category: 'Corporate Bookings', amount: 8220, percentage: 4.7 }
    ],
    byPaymentMethod: [
      { method: 'Digital Wallet', amount: 98450, percentage: 57.0 },
      { method: 'Credit Card', amount: 52380, percentage: 30.3 },
      { method: 'UPI', amount: 18720, percentage: 10.8 },
      { method: 'Cash', amount: 3300, percentage: 1.9 }
    ]
  },

  // Ride status distribution
  statusDistribution: [
    { status: 'Completed', count: 1175, percentage: 94.2 },
    { status: 'Cancelled', count: 72, percentage: 5.8 },
    { status: 'Pending', count: 0, percentage: 0 },
    { status: 'In Progress', count: 0, percentage: 0 }
  ],

  // Peak hours analysis
  peakHours: {
    morning: {
      time: '08:00 - 10:00',
      avgRides: 97,
      peakDay: 'Monday',
      avgFare: 285
    },
    evening: {
      time: '18:00 - 20:00',
      avgRides: 89,
      peakDay: 'Friday',
      avgFare: 265
    }
  },

  // Geographic data
  areaStats: [
    { area: 'Electronic City', rides: 156, avgFare: 320 },
    { area: 'Whitefield', rides: 142, avgFare: 290 },
    { area: 'Koramangala', rides: 128, avgFare: 220 },
    { area: 'MG Road', rides: 98, avgFare: 180 },
    { area: 'Airport Area', rides: 89, avgFare: 450 },
    { area: 'Hebbal', rides: 76, avgFare: 240 },
    { area: 'Manyata Tech Park', rides: 72, avgFare: 280 },
    { area: 'Brigade Road', rides: 65, avgFare: 160 }
  ]
};

// Helper functions for analytics
export const analyticsHelpers = {
  /**
   * Calculate growth percentage
   */
  calculateGrowth: (current, previous) => {
    if (previous === 0) return 0;
    return ((current - previous) / previous * 100).toFixed(1);
  },

  /**
   * Get revenue for date range
   */
  getRevenueByDateRange: (startDate, endDate) => {
    // Mock calculation - in real app, filter by date range
    return mockAnalyticsData.rideStats.thisMonth.revenue;
  },

  /**
   * Format currency
   */
  formatCurrency: (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  },

  /**
   * Get top performing metric
   */
  getTopMetric: () => {
    return {
      title: 'Revenue Growth',
      value: '12.5%',
      description: 'Month over month increase'
    };
  }
};

export default mockAnalyticsData;
