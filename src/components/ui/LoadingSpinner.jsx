import React from 'react';

const LoadingSpinner = ({ 
  size = 'md', 
  className = '',
  text = null 
}) => {
  const sizes = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
    xl: 'h-16 w-16',
  };

  const spinnerClasses = [
    'animate-spin rounded-full border-b-2 border-primary-600',
    sizes[size],
    className
  ].filter(Boolean).join(' ');

  if (text) {
    return (
      <div className="flex flex-col items-center justify-center space-y-2">
        <div className={spinnerClasses} />
        <p className="text-sm text-gray-600">{text}</p>
      </div>
    );
  }

  return <div className={spinnerClasses} />;
};

export default LoadingSpinner;
