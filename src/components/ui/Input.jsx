import React from 'react';

const Input = ({ 
  label,
  error,
  icon: Icon,
  iconPosition = 'left',
  className = '',
  ...props 
}) => {
  const baseInputClasses = "block w-full border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 disabled:bg-gray-50 disabled:text-gray-500";
  
  const inputClasses = [
    baseInputClasses,
    Icon && iconPosition === 'left' ? 'pl-10' : 'pl-3',
    Icon && iconPosition === 'right' ? 'pr-10' : 'pr-3',
    'py-2',
    error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && iconPosition === 'left' && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon className="h-5 w-5 text-gray-400" />
          </div>
        )}
        <input
          className={inputClasses}
          {...props}
        />
        {Icon && iconPosition === 'right' && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            <Icon className="h-5 w-5 text-gray-400" />
          </div>
        )}
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

export default Input;
