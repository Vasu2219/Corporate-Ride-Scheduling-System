import React from 'react';

const Card = ({ 
  children, 
  className = '',
  header,
  footer,
  padding = true,
  ...props 
}) => {
  const baseClasses = "bg-white shadow rounded-lg overflow-hidden";
  const cardClasses = [baseClasses, className].filter(Boolean).join(' ');

  return (
    <div className={cardClasses} {...props}>
      {header && (
        <div className="px-6 py-4 border-b border-gray-200">
          {header}
        </div>
      )}
      <div className={padding ? 'p-6' : ''}>
        {children}
      </div>
      {footer && (
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;
