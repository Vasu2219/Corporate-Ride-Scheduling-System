import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, RefreshCw, Calendar, TrendingUp } from 'lucide-react';
import { rideService, authService } from '../services/api';
import { toast } from 'react-toastify';
import Header from '../components/Header';
import RideTable from '../components/RideTable';

const Dashboard = () => {
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const navigate = useNavigate();
  const currentUser = authService.getCurrentUser();

  const fetchRides = async (showLoading = false) => {
    if (showLoading) setRefreshing(true);
    
    try {
      const response = await rideService.getUserRides(currentUser?.id || currentUser?._id);
      console.log('API Response:', response); // Debug log
      
      // Handle different response structures
      let ridesData = [];
      if (response?.data?.rides) {
        ridesData = response.data.rides;
      } else if (response?.rides) {
        ridesData = response.rides;
      } else if (Array.isArray(response)) {
        ridesData = response;
      }
      
      setRides(ridesData);
    } catch (error) {
      console.error('Error fetching rides:', error);
      toast.error('Failed to fetch rides');
      setRides([]); // Ensure rides is always an array
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate('/login');
      return;
    }
    
    // Redirect admin users to admin panel
    if (currentUser && (currentUser.role === 'admin' || currentUser.role === 'ADMIN')) {
      navigate('/admin');
      return;
    }
    
    // Only load rides if we have a user and haven't already loaded them
    if (currentUser && loading) {
      const loadRides = async () => {
        try {
          console.log('Fetching rides for authenticated user');
          const data = await rideService.getUserRides();
          console.log('Rides data received:', data);
          
          // Handle different response structures
          let ridesData = [];
          if (data?.data?.rides) {
            ridesData = data.data.rides;
          } else if (data?.rides) {
            ridesData = data.rides;
          } else if (Array.isArray(data)) {
            ridesData = data;
          }
          
          setRides(ridesData);
        } catch (error) {
          console.error('Error fetching rides:', error);
          if (error.response?.status === 429) {
            toast.error('Too many requests. Please wait a moment and try again.');
          } else {
            toast.error('Failed to fetch rides');
          }
        } finally {
          setLoading(false);
        }
      };
      
      loadRides();
    }
  }, [navigate, currentUser, loading]);

  const handleRefresh = () => {
    fetchRides(true);
  };

  const handleRideDeleted = () => {
    fetchRides();
  };

  const getStatusStats = () => {
    // Ensure rides is an array before using filter
    const ridesArray = Array.isArray(rides) ? rides : [];
    
    const stats = {
      total: ridesArray.length,
      pending: ridesArray.filter(ride => ride.status?.toLowerCase() === 'pending').length,
      approved: ridesArray.filter(ride => ride.status?.toLowerCase() === 'approved').length,
      rejected: ridesArray.filter(ride => ride.status?.toLowerCase() === 'rejected').length,
    };
    return stats;
  };

  const stats = getStatusStats();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="px-4 py-6 sm:px-0">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold leading-tight text-gray-900">
                Dashboard
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                Welcome back, {currentUser?.name || currentUser?.email}
              </p>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={handleRefresh}
                disabled={refreshing}
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                Refresh
              </button>
              <button
                onClick={() => navigate('/book-ride')}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                <Plus className="h-4 w-4 mr-2" />
                Book New Ride
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="px-4 py-6 sm:px-0">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Calendar className="h-6 w-6 text-gray-400" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Total Rides
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        {stats.total}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <TrendingUp className="h-6 w-6 text-yellow-400" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Pending
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        {stats.pending}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center">
                      <div className="h-3 w-3 rounded-full bg-green-400"></div>
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Approved
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        {stats.approved}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="h-6 w-6 rounded-full bg-red-100 flex items-center justify-center">
                      <div className="h-3 w-3 rounded-full bg-red-400"></div>
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Rejected
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        {stats.rejected}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Rides Table */}
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <div className="px-4 py-5 sm:px-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900">
                Your Rides
              </h3>
              <p className="mt-1 max-w-2xl text-sm text-gray-500">
                View and manage your ride bookings
              </p>
            </div>
            <div className="px-4 py-5 sm:px-6">
              <RideTable 
                rides={rides} 
                onRideDeleted={handleRideDeleted}
                showActions={true}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
