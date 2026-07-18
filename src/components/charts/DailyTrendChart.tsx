import React, { useMemo, useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { type DailyClimateRecord } from '../../types/climate';

interface Props {
  data: DailyClimateRecord[];
}

const DailyTrendChart: React.FC<Props> = ({ data }) => {
  const [metric, setMetric] = useState<'irradiance' | 'temperature' | 'windSpeed'>('irradiance');

  // To avoid crowding the chart, let's take a sample (e.g., every 7th day) or let recharts handle it.
  // We can pass the full array to Recharts and let it decimate the x-axis ticks.
  const chartData = useMemo(() => {
    return data.map(d => ({
      ...d,
      irradiance: Number(d.irradiance.toFixed(2)),
      temperature: Number(d.temperature.toFixed(1)),
      windSpeed: Number(d.windSpeed.toFixed(1)),
    }));
  }, [data]);

  const config = {
    irradiance: { color: '#F59E0B', label: 'Irradiance', unit: 'kWh/m²/day' },
    temperature: { color: '#EF4444', label: 'Temperature', unit: '°C' },
    windSpeed: { color: '#3B82F6', label: 'Wind Speed', unit: 'm/s' }
  };

  return (
    <div className="bg-[#242424] p-6 rounded-2xl border border-gray-800 shadow-lg h-full min-h-[300px] flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-white">Daily Climate Trends</h3>
        <select 
          className="bg-[#1a1a1a] border border-gray-700 text-sm text-gray-300 rounded-lg px-3 py-1.5 focus:outline-none focus:border-solar-500"
          value={metric}
          onChange={(e) => setMetric(e.target.value as any)}
        >
          <option value="irradiance">Irradiance</option>
          <option value="temperature">Temperature</option>
          <option value="windSpeed">Wind Speed</option>
        </select>
      </div>

      <div className="flex-grow">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
            <XAxis 
              dataKey="date" 
              stroke="#9CA3AF" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false}
              tickFormatter={(value) => {
                // value is YYYY-MM-DD, just show Month-Day
                const [, month, day] = value.split('-');
                return `${month}-${day}`;
              }}
              minTickGap={30} // Prevent overlapping dates
            />
            <YAxis 
              stroke="#9CA3AF" 
              fontSize={12} 
              tickLine={false} 
              axisLine={false} 
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#374151', color: '#fff', borderRadius: '8px' }}
              itemStyle={{ color: config[metric].color }}
              labelStyle={{ color: '#9CA3AF', marginBottom: '4px' }}
              formatter={(value: any) => [`${value} ${config[metric].unit}`, config[metric].label]}
            />
            <Line 
              type="monotone" 
              dataKey={metric} 
              stroke={config[metric].color} 
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 0 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DailyTrendChart;
