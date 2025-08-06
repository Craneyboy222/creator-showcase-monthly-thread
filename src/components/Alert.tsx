import React from 'react';
import classNames from 'classnames';

type AlertProps = {
  message: string;
  type: 'success' | 'warning' | 'error' | 'info';
  onClose?: () => void;
};

const Alert: React.FC<AlertProps> = ({ message, type, onClose }) => {
  return (
    <div
      role="alert"
      aria-live="assertive"
      className={classNames(
        'p-4 rounded-lg shadow-md flex items-center',
        {
          'bg-green-100 text-green-800': type === 'success',
          'bg-yellow-100 text-yellow-800': type === 'warning',
          'bg-red-100 text-red-800': type === 'error',
          'bg-blue-100 text-blue-800': type === 'info',
        }
      )}
    >
      <span className="flex-1">{message}</span>
      {onClose && (
        <button
          aria-label="Close alert"
          onClick={onClose}
          className="ml-4 text-sm text-gray-500 hover:text-gray-600 focus:outline-none"
        >
          &times;
        </button>
      )}
    </div>
  );
};

export default Alert;
