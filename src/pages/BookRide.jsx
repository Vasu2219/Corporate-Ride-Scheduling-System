import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { authService } from '../services/api';
import Header from '../components/Header';
import RideForm from '../components/RideForm';

const BookRide = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate('/login');
    }
  }, [navigate]);

  const handleRideBooked = () => {
    // Redirect to dashboard after successful booking
    navigate('/dashboard');
  };

  const handleGoBack = () => {
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="px-4 py-6 sm:px-0">
          <div className="flex items-center space-x-4">
            <button
              onClick={handleGoBack}
              className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back to Dashboard
            </button>
          </div>
          
          <div className="mt-4">
            <h1 className="text-3xl font-bold leading-tight text-gray-900">
              Book a New Ride
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Schedule your corporate transportation
            </p>
          </div>
        </div>

        {/* Booking Form */}
        <div className="px-4 py-6 sm:px-0">
          <div className="max-w-lg mx-auto">
            <RideForm onRideBooked={handleRideBooked} />
          </div>
        </div>

        {/* Instructions */}
        <div className="px-4 py-6 sm:px-0">
          <div className="max-w-lg mx-auto">
            <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
              <h3 className="text-sm font-medium text-blue-800 mb-2">
                Booking Instructions:
              </h3>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Please book at least 30 minutes in advance</li>
                <li>• Provide accurate pickup and drop locations</li>
                <li>• Your ride request will be reviewed by admin</li>
                <li>• You'll receive a notification once approved</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookRide;
