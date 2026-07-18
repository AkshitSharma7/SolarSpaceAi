import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

interface Props {
  data: Record<string, number>;
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const MonthlyGenerationChart: React.FC<Props> = ({ data }) => {
  const chartData = Object.keys(data)
    .sort()
    .map(key => {
      const monthIndex = parseInt(key.split('-')[1]) - 1;
      return {
        name: MONTH_NAMES[monthIndex],
        generation: Number(data[key].toFixed(0)),
      };
    });

  return (
    <div className="bg-[#242424] p-6 rounded-2xl border border-gray-800 shadow-lg h-full min-h-[300px] flex flex-col">
      <h3 className="text-lg font-semibold text-white mb-6">Estimated Energy Generation</h3>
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
            />
            <Tooltip 
              cursor={{ fill: '#374151', opacity: 0.4 }}
              contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#374151', color: '#fff', borderRadius: '8px' }}
              itemStyle={{ color: '#10B981' }}
              formatter={(value: any) => [`${value} kWh`, 'Generation']}
            />
            <Bar dataKey="generation" fill="#10B981" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MonthlyGenerationChart;
