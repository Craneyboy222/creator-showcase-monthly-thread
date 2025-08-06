import React from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

const Textarea: React.FC<TextareaProps> = ({ label, error, ...props }) => (
  <div className="mb-4">
    <label className="block text-gray-700 text-sm font-bold mb-2">
      {label}
      <textarea {...props} className={`mt-1 block w-full px-3 py-2 border ${error ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`} aria-invalid={!!error} aria-describedby={error ? `${props.id}-error` : undefined} />
    </label>
    {error && <p id={`${props.id}-error`} className="mt-2 text-sm text-red-600">{error}</p>}
  </div>
);

export default Textarea;
