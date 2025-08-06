import React from 'react';
import { useTransition, animated } from 'react-spring';

interface ToastProps {
  message: string;
  isVisible: boolean;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, isVisible, onClose }) => {
  const transitions = useTransition(isVisible, {
    from: { opacity: 0, transform: 'translate3d(100%, 0, 0)' },
    enter: { opacity: 1, transform: 'translate3d(0%, 0, 0)' },
    leave: { opacity: 0, transform: 'translate3d(100%, 0, 0)' },
  });

  return transitions(
    (styles, item) =>
      item && (
        <animated.div
          style={styles}
          className="fixed bottom-4 right-4 bg-gray-800 text-white p-4 rounded shadow-lg"
          role="status"
          aria-live="polite"
        >
          <div className="flex justify-between items-center">
            <span>{message}</span>
            <button
              aria-label="Close toast"
              onClick={onClose}
              className="ml-4 text-sm text-gray-400 hover:text-gray-300 focus:outline-none"
            >
              &times;
            </button>
          </div>
        </animated.div>
      )
  );
};

export default Toast;
