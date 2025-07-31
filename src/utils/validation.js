/**
 * Form validation utility functions
 */

export const validationUtils = {
  /**
   * Email validation
   */
  isValidEmail: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  /**
   * Password strength validation
   */
  isValidPassword: (password, minLength = 8) => {
    return password && password.length >= minLength;
  },

  /**
   * Required field validation
   */
  isRequired: (value) => {
    return value !== null && value !== undefined && value.toString().trim() !== '';
  },

  /**
   * Location validation (basic check)
   */
  isValidLocation: (location) => {
    return location && location.trim().length >= 3;
  },

  /**
   * Future date validation
   */
  isValidFutureDate: (date) => {
    return new Date(date) > new Date();
  },

  /**
   * Validate ride booking form
   */
  validateRideForm: (formData) => {
    const errors = {};

    if (!validationUtils.isRequired(formData.pickup)) {
      errors.pickup = 'Pickup location is required';
    } else if (!validationUtils.isValidLocation(formData.pickup)) {
      errors.pickup = 'Please enter a valid pickup location';
    }

    if (!validationUtils.isRequired(formData.drop)) {
      errors.drop = 'Drop location is required';
    } else if (!validationUtils.isValidLocation(formData.drop)) {
      errors.drop = 'Please enter a valid drop location';
    }

    if (!validationUtils.isRequired(formData.dateTime)) {
      errors.dateTime = 'Date and time is required';
    } else if (!validationUtils.isValidFutureDate(formData.dateTime)) {
      errors.dateTime = 'Please select a future date and time';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },

  /**
   * Validate login form
   */
  validateLoginForm: (formData) => {
    const errors = {};

    if (!validationUtils.isRequired(formData.email)) {
      errors.email = 'Email is required';
    } else if (!validationUtils.isValidEmail(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }

    if (!validationUtils.isRequired(formData.password)) {
      errors.password = 'Password is required';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },
};

export default validationUtils;
