// =============================================================================
// RIDE SERVICE - API CALLS & MOCK DATA
// =============================================================================

import httpClient from '../httpClient';
import { mockRideData } from '../mock';

const USE_MOCK_DATA = process.env.NODE_ENV === 'development';

class RideService {
  // =============================================================================
  // USER RIDE OPERATIONS
  // =============================================================================

  /**
   * Get all rides for the current user
   */
  async getUserRides(userId) {
    if (USE_MOCK_DATA) {
      return new Promise((resolve) => {
        setTimeout(() => {
          const userRides = mockRideData.rides.filter(ride => ride.userId === userId);
          resolve({
            success: true,
            data: userRides,
            message: 'Rides fetched successfully'
          });
        }, 800);
      });
    }

    try {
      const response = await httpClient.get(`/rides/user/${userId}`);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Book a new ride
   */
  async bookRide(rideData) {
    if (USE_MOCK_DATA) {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          // Simulate validation
          if (!rideData.pickup || !rideData.drop) {
            reject({
              success: false,
              message: 'Pickup and drop locations are required'
            });
            return;
          }

          const newRide = {
            id: Date.now().toString(),
            ...rideData,
            status: 'pending',
            bookingTime: new Date().toISOString(),
            estimatedFare: this.calculateFare(rideData.pickup, rideData.drop)
          };

          mockRideData.rides.push(newRide);
          
          resolve({
            success: true,
            data: newRide,
            message: 'Ride booked successfully!'
          });
        }, 1000);
      });
    }

    try {
      const response = await httpClient.post('/rides/book', rideData);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Cancel a ride
   */
  async cancelRide(rideId) {
    if (USE_MOCK_DATA) {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const rideIndex = mockRideData.rides.findIndex(ride => ride.id === rideId);
          
          if (rideIndex === -1) {
            reject({
              success: false,
              message: 'Ride not found'
            });
            return;
          }

          const ride = mockRideData.rides[rideIndex];
          
          if (ride.status !== 'pending') {
            reject({
              success: false,
              message: 'Only pending rides can be cancelled'
            });
            return;
          }

          mockRideData.rides[rideIndex].status = 'cancelled';
          mockRideData.rides[rideIndex].cancelledAt = new Date().toISOString();
          
          resolve({
            success: true,
            data: mockRideData.rides[rideIndex],
            message: 'Ride cancelled successfully'
          });
        }, 500);
      });
    }

    try {
      const response = await httpClient.patch(`/rides/${rideId}/cancel`);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // =============================================================================
  // ADMIN RIDE OPERATIONS
  // =============================================================================

  /**
   * Get all rides (Admin only)
   */
  async getAllRides(filters = {}) {
    if (USE_MOCK_DATA) {
      return new Promise((resolve) => {
        setTimeout(() => {
          let filteredRides = [...mockRideData.rides];

          // Apply filters
          if (filters.status) {
            filteredRides = filteredRides.filter(ride => ride.status === filters.status);
          }
          if (filters.date) {
            filteredRides = filteredRides.filter(ride => 
              ride.scheduleTime.startsWith(filters.date)
            );
          }
          if (filters.userId) {
            filteredRides = filteredRides.filter(ride => ride.userId === filters.userId);
          }

          resolve({
            success: true,
            data: filteredRides,
            total: filteredRides.length,
            message: 'Rides fetched successfully'
          });
        }, 600);
      });
    }

    try {
      const queryParams = new URLSearchParams(filters).toString();
      const response = await httpClient.get(`/admin/rides?${queryParams}`);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Update ride status (Admin only)
   */
  async updateRideStatus(rideId, status, driverInfo = null) {
    if (USE_MOCK_DATA) {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const rideIndex = mockRideData.rides.findIndex(ride => ride.id === rideId);
          
          if (rideIndex === -1) {
            reject({
              success: false,
              message: 'Ride not found'
            });
            return;
          }

          mockRideData.rides[rideIndex].status = status;
          mockRideData.rides[rideIndex].updatedAt = new Date().toISOString();
          
          if (driverInfo) {
            mockRideData.rides[rideIndex].driver = driverInfo;
          }

          if (status === 'accepted') {
            mockRideData.rides[rideIndex].acceptedAt = new Date().toISOString();
          } else if (status === 'completed') {
            mockRideData.rides[rideIndex].completedAt = new Date().toISOString();
          }
          
          resolve({
            success: true,
            data: mockRideData.rides[rideIndex],
            message: `Ride ${status} successfully`
          });
        }, 700);
      });
    }

    try {
      const response = await httpClient.patch(`/admin/rides/${rideId}/status`, {
        status,
        driverInfo
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get weekly ride reports (Admin only)
   */
  async getWeeklyReport(weekStart, weekEnd) {
    if (USE_MOCK_DATA) {
      return new Promise((resolve) => {
        setTimeout(() => {
          const weekRides = mockRideData.rides.filter(ride => {
            const rideDate = new Date(ride.scheduleTime);
            return rideDate >= new Date(weekStart) && rideDate <= new Date(weekEnd);
          });

          const report = {
            totalRides: weekRides.length,
            completedRides: weekRides.filter(r => r.status === 'completed').length,
            cancelledRides: weekRides.filter(r => r.status === 'cancelled').length,
            pendingRides: weekRides.filter(r => r.status === 'pending').length,
            totalRevenue: weekRides
              .filter(r => r.status === 'completed')
              .reduce((sum, ride) => sum + (ride.estimatedFare || 0), 0),
            dailyBreakdown: this.generateDailyBreakdown(weekRides, weekStart, weekEnd)
          };

          resolve({
            success: true,
            data: report,
            message: 'Weekly report generated successfully'
          });
        }, 1200);
      });
    }

    try {
      const response = await httpClient.get('/admin/reports/weekly', {
        params: { weekStart, weekEnd }
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // =============================================================================
  // UTILITY METHODS
  // =============================================================================

  /**
   * Calculate estimated fare based on pickup and drop locations
   */
  calculateFare(pickup, drop) {
    // Simple mock fare calculation
    const basePrice = 50;
    const distanceMultiplier = Math.random() * 20 + 10; // 10-30 km simulation
    const pricePerKm = 12;
    
    return Math.round(basePrice + (distanceMultiplier * pricePerKm));
  }

  /**
   * Generate daily breakdown for weekly report
   */
  generateDailyBreakdown(rides, weekStart, weekEnd) {
    const dailyData = [];
    const start = new Date(weekStart);
    const end = new Date(weekEnd);

    for (let date = new Date(start); date <= end; date.setDate(date.getDate() + 1)) {
      const dayRides = rides.filter(ride => {
        const rideDate = new Date(ride.scheduleTime);
        return rideDate.toDateString() === date.toDateString();
      });

      dailyData.push({
        date: date.toISOString().split('T')[0],
        totalRides: dayRides.length,
        completedRides: dayRides.filter(r => r.status === 'completed').length,
        revenue: dayRides
          .filter(r => r.status === 'completed')
          .reduce((sum, ride) => sum + (ride.estimatedFare || 0), 0)
      });
    }

    return dailyData;
  }

  /**
   * Handle API errors consistently
   */
  handleError(error) {
    if (error.response) {
      return {
        success: false,
        message: error.response.data.message || 'An error occurred',
        status: error.response.status
      };
    } else if (error.request) {
      return {
        success: false,
        message: 'Network error. Please check your connection.',
        status: 0
      };
    } else {
      return {
        success: false,
        message: error.message || 'An unexpected error occurred',
        status: -1
      };
    }
  }
}

// Export singleton instance
export default new RideService();
