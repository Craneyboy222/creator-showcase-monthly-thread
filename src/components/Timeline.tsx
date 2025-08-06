import React from 'react';

interface TimelineItem {
  title: string;
  description: string;
  date: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

const Timeline: React.FC<TimelineProps> = ({ items }) => {
  return (
    <div className="relative">
      <div className="border-l border-gray-200">
        {items.map((item, index) => (
          <div key={index} className="mb-8 ml-4">
            <div className="absolute w-3 h-3 bg-blue-500 rounded-full -left-1.5 top-1.5"></div>
            <div className="mb-1 text-sm font-semibold text-gray-800">{item.title}</div>
            <div className="text-sm text-gray-600">{item.description}</div>
            <div className="text-xs text-gray-400">{item.date}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;