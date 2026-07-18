import React from 'react';
import {
  ScatterChart,
  Scatter,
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

const IrradianceVsTempChart: React.FC<Props> = ({ data }) => {
  // Take a sample of points to make the scatter plot readable, e.g., every 5th day, or just pass all.
  // We'll map the data specifically for the scatter.
  const chartData = data.map(d => ({
    temp: Number(d.temperature.toFixed(1)),
    irrad: Number(d.irradiance.toFixed(2)),
  }));

  return (
    <div className="bg-[#242424] p-6 rounded-2xl border border-gray-800 shadow-lg h-full min-h-[300px] flex flex-col">
      <h3 className="text-lg font-semibold text-white mb-2">Irradiance vs. Temperature</h3>
      <p className="text-xs text-gray-500 mb-6">Visualizing efficiency drop-off at high temperatures</p>
      
      <div className="flex-grow">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 10, right: 20, bottom: 10, left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis 
              type="number" 
              dataKey="temp" 
              name="Temperature" 
              unit="°C" 
              stroke="#9CA3AF" 
              fontSize={12} 
              tickLine={false} 
              axisLine={false}
              domain={['auto', 'auto']}
            />
            <YAxis 
              type="number" 
              dataKey="irrad" 
              name="Irradiance" 
              unit=" kWh" 
              stroke="#9CA3AF" 
              fontSize={12} 
              tickLine={false} 
              axisLine={false} 
            />
            <Tooltip 
              cursor={{ strokeDasharray: '3 3', stroke: '#9CA3AF' }}
              contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#374151', color: '#fff', borderRadius: '8px' }}
              itemStyle={{ color: '#10B981' }}
            />
            <Scatter name="Days" data={chartData} fill="#10B981" fillOpacity={0.6} />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default IrradianceVsTempChart;
