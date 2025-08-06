import React from 'react';

type DividerProps = {
  orientation?: 'horizontal' | 'vertical';
};

const Divider: React.FC<DividerProps> = ({ orientation = 'horizontal' }) => {
  return (
    <div
      role="separator"
      className={
        orientation === 'horizontal'
          ? 'w-full border-t border-gray-300 my-4'
          : 'h-full border-l border-gray-300 mx-4'
      }
    ></div>
  );
};

export default Divider;
