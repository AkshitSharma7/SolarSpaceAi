import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { type MonthlyAverage } from '../../types/climate';

interface Props {
  data: Record<string, MonthlyAverage>;
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const MonthlyIrradianceChart: React.FC<Props> = ({ data }) => {
  // Convert Record to Array and sort by month
  const chartData = Object.keys(data)
    .sort()
    .map(key => {
      const monthIndex = parseInt(key.split('-')[1]) - 1;
      return {
        name: MONTH_NAMES[monthIndex],
        irradiance: Number(data[key].irradiance.toFixed(2)),
      };
    });

  return (
    <div className="bg-[#242424] p-6 rounded-2xl border border-gray-800 shadow-lg h-full min-h-[300px] flex flex-col">
      <h3 className="text-lg font-semibold text-white mb-6">Monthly Solar Irradiance</h3>
      <div className="flex-grow">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
            <XAxis 
              dataKey="name" 
              stroke="#9CA3AF" 
              fontSize={12} 
              tickLine={false} 
              axisLine={false} 
            />
            <YAxis 
              stroke="#9CA3AF" 
              fontSize={12} 
              tickLine={false} 
              axisLine={false} 
              tickFormatter={(value) => `${value}`}
            />
            <Tooltip 
              cursor={{ fill: '#374151', opacity: 0.4 }}
              contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#374151', color: '#fff', borderRadius: '8px' }}
              itemStyle={{ color: '#FCD34D' }}
              formatter={(value: any) => [`${value} kWh/m²/day`, 'Irradiance']}
            />
            <Bar dataKey="irradiance" radius={[4, 4, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.irradiance > 5 ? '#F59E0B' : '#FCD34D'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MonthlyIrradianceChart;
