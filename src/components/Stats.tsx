import React from 'react';
import Metric from './Metric';

interface StatsProps {
  stats: { label: string; value: number | string }[];
}

const Stats: React.FC<StatsProps> = ({ stats }) => {
  return (
    <div className="flex flex-wrap justify-between">
      {stats.map((stat, index) => (
        <Metric key={index} label={stat.label} value={stat.value} />
      ))}
    </div>
  );
};

export default Stats;