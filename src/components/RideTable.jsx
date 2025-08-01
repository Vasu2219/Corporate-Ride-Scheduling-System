import React from 'react';
import { Calendar, MapPin, Clock, CheckCircle, XCircle, Trash2, Car } from 'lucide-react';
import { rideService } from '../services/api';
import { toast } from 'react-toastify';

const RideTable = ({ rides, onRideDeleted, showActions = true }) => {
  // Ensure rides is always an array
  const ridesArray = Array.isArray(rides) ? rides : [];
  
  const handleDeleteRide = async (rideId) => {
    if (window.confirm('Are you sure you want to cancel this ride?')) {
      try {
        await rideService.deleteRide(rideId);
        toast.success('Ride cancelled successfully');
        if (onRideDeleted) {
          onRideDeleted();
        }
      } catch (error) {
        console.error('Error deleting ride:', error);
      }
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'approved':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'rejected':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <Clock className="h-5 w-5 text-yellow-500" />;
    }
  };

  const getStatusBadge = (status) => {
    const baseClasses = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium";
    
    switch (status?.toLowerCase()) {
      case 'approved':
        return `${baseClasses} bg-green-100 text-green-800`;
      case 'rejected':
        return `${baseClasses} bg-red-100 text-red-800`;
      case 'pending':
        return `${baseClasses} bg-yellow-100 text-yellow-800`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-800`;
    }
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString(),
      time: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
  };

  if (!rides || rides.length === 0) {
    return (
      <div className="text-center py-12">
        <Car className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">No rides found</h3>
        <p className="mt-1 text-sm text-gray-500">
          Get started by booking your first ride.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
      <table className="min-w-full divide-y divide-gray-300">
        <thead className="bg-gray-50">
          <tr>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Route
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Date & Time
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Status
            </th>
            {showActions && (
              <th
                scope="col"
                className="relative px-6 py-3"
              >
                <span className="sr-only">Actions</span>
              </th>
            )}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {Array.isArray(ridesArray) && ridesArray.length > 0 ? ridesArray.map((ride) => {
            const { date, time } = formatDateTime(ride.dateTime || ride.scheduledTime);
            
            return (
              <tr key={ride.id || ride._id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex flex-col space-y-1">
                    <div className="flex items-center text-sm text-gray-900">
                      <MapPin className="h-4 w-4 text-green-500 mr-2" />
                      <span className="font-medium">From:</span>
                      <span className="ml-1">{ride.pickup || ride.pickupLocation}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-900">
                      <MapPin className="h-4 w-4 text-red-500 mr-2" />
                      <span className="font-medium">To:</span>
                      <span className="ml-1">{ride.drop || ride.dropLocation}</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex flex-col">
                    <div className="flex items-center text-sm text-gray-900">
                      <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                      {date}
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Clock className="h-4 w-4 text-gray-400 mr-2" />
                      {time}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(ride.status)}
                    <span className={getStatusBadge(ride.status)}>
                      {ride.status || 'Pending'}
                    </span>
                  </div>
                </td>
                {showActions && (
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    {ride.status?.toLowerCase() === 'pending' && (
                      <button
                        onClick={() => handleDeleteRide(ride.id || ride._id)}
                        className="text-red-600 hover:text-red-900 flex items-center space-x-1"
                      >
                        <Trash2 className="h-4 w-4" />
                        <span>Cancel</span>
                      </button>
                    )}
                  </td>
                )}
              </tr>
            );
          }) : (
            <tr>
              <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                <div className="flex flex-col items-center">
                  <Car className="h-12 w-12 text-gray-300 mb-4" />
                  <p className="text-lg font-medium text-gray-900 mb-2">No rides found</p>
                  <p className="text-sm text-gray-500">You haven't booked any rides yet.</p>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default RideTable;
