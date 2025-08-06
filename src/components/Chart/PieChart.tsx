import React from 'react';
import { Pie } from 'react-chartjs-2';
import { ChartData, ChartOptions } from 'chart.js';

interface PieChartProps {
  data: ChartData<'pie'>;
  options?: ChartOptions<'pie'>;
  ariaLabel: string;
}

const PieChart: React.FC<PieChartProps> = ({ data, options, ariaLabel }) => {
  return (
    <div role="img" aria-label={ariaLabel} className="w-full md:w-1/2 p-4">
      <Pie data={data} options={options} />
    </div>
  );
};

export default PieChart;
