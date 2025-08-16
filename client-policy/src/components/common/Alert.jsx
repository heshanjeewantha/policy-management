import React, { useState, useEffect } from 'react';

const Alert = ({ type, message, duration = 5000 }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        setVisible(false);
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration]);

  if (!visible) return null;

  let alertClasses = 'p-4 mb-4 rounded-md';
  
  switch (type) {
    case 'success':
      alertClasses += ' bg-green-100 text-green-800 border border-green-200';
      break;
    case 'error':
      alertClasses += ' bg-red-100 text-red-800 border border-red-200';
      break;
    case 'warning':
      alertClasses += ' bg-yellow-100 text-yellow-800 border border-yellow-200';
      break;
    case 'info':
    default:
      alertClasses += ' bg-blue-100 text-blue-800 border border-blue-200';
      break;
  }

  return (
    <div className={alertClasses} role="alert">
      <div className="flex items-center">
        <div className="flex-grow">{message}</div>
        <button
          type="button"
          className="ml-auto -mx-1.5 -my-1.5 rounded-lg focus:ring-2 p-1.5 inline-flex h-8 w-8"
          onClick={() => setVisible(false)}
          aria-label="Close"
        >
          <span className="sr-only">Close</span>
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            ></path>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Alert;