import React from 'react';

interface StepperProps {
  steps: string[];
  currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <div className="flex items-center">
      {steps.map((step, index) => (
        <div key={index} className="flex items-center">
          <div
            className={`w-8 h-8 flex items-center justify-center rounded-full border-2 ${
              index <= currentStep ? 'border-blue-500' : 'border-gray-300'
            } ${index === currentStep ? 'bg-blue-500 text-white' : 'bg-white'}`}
          >
            {index + 1}
          </div>
          {index < steps.length - 1 && <div className="w-8 border-t-2 border-gray-300"></div>}
        </div>
      ))}
    </div>
  );
};

export default Stepper;