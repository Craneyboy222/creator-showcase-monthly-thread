import React from 'react';

interface LoadingProps {
  loadingText?: string;
}

const Loading: React.FC<LoadingProps> = ({ loadingText = 'Loading...' }) => (
  <div role="status" aria-live="polite" className="flex items-center justify-center p-4">
    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3.5-3.5L12 1V4a8 8 0 100 16v-4l-3.5 3.5L12 23v-3a8 8 0 01-8-8z"></path>
    </svg>
    <span className="text-gray-700">{loadingText}</span>
  </div>
);

export default Loading;
