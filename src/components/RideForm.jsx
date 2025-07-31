import React, { useState } from 'react';
import { MapPin, Calendar, Clock } from 'lucide-react';
import DatePicker from 'react-datepicker';
import { rideService } from '../services/api';
import { toast } from 'react-toastify';

const RideForm = ({ onRideBooked }) => {
  const [formData, setFormData] = useState({
    pickup: '',
    drop: '',
    dateTime: new Date(),
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDateChange = (date) => {
    setFormData(prev => ({
      ...prev,
      dateTime: date
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.pickup.trim() || !formData.drop.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (formData.dateTime < new Date()) {
      toast.error('Please select a future date and time');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const rideData = {
        pickupLocation: formData.pickup.trim(),
        dropLocation: formData.drop.trim(),
        scheduledTime: formData.dateTime.toISOString(),
      };

      await rideService.bookRide(rideData);
      toast.success('Ride booked successfully!');
      
      // Reset form
      setFormData({
        pickup: '',
        drop: '',
        dateTime: new Date(),
      });

      if (onRideBooked) {
        onRideBooked();
      }
    } catch (error) {
      console.error('Error booking ride:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Book a New Ride</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Pickup Location */}
        <div>
          <label htmlFor="pickup" className="block text-sm font-medium text-gray-700 mb-2">
            <MapPin className="inline h-4 w-4 mr-1 text-green-500" />
            Pickup Location
          </label>
          <input
            type="text"
            id="pickup"
            name="pickup"
            value={formData.pickup}
            onChange={handleInputChange}
            placeholder="Enter pickup location"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            required
          />
        </div>

        {/* Drop Location */}
        <div>
          <label htmlFor="drop" className="block text-sm font-medium text-gray-700 mb-2">
            <MapPin className="inline h-4 w-4 mr-1 text-red-500" />
            Drop Location
          </label>
          <input
            type="text"
            id="drop"
            name="drop"
            value={formData.drop}
            onChange={handleInputChange}
            placeholder="Enter drop location"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            required
          />
        </div>

        {/* Date and Time */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Calendar className="inline h-4 w-4 mr-1 text-blue-500" />
            Date & Time
          </label>
          <DatePicker
            selected={formData.dateTime}
            onChange={handleDateChange}
            showTimeSelect
            timeFormat="HH:mm"
            timeIntervals={15}
            dateFormat="MMMM d, yyyy h:mm aa"
            minDate={new Date()}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholderText="Select date and time"
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center space-x-2"
        >
          {isSubmitting ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              <span>Booking...</span>
            </>
          ) : (
            <>
              <Clock className="h-4 w-4" />
              <span>Book Ride</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default RideForm;
