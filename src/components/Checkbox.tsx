import React from 'react';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, ...props }) => (
  <div className="flex items-center mb-4">
    <input type="checkbox" {...props} className="form-checkbox h-4 w-4 text-indigo-600 transition duration-150 ease-in-out" />
    <label className="ml-2 text-gray-700 text-sm" htmlFor={props.id}>
      {label}
    </label>
  </div>
);

export default Checkbox;
