import React, { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { type MonthlyAverage } from '../../types/climate';

interface Props {
  data: Record<string, MonthlyAverage>;
}

// Map months to quarters: Q1 (Jan-Mar), Q2 (Apr-Jun), Q3 (Jul-Sep), Q4 (Oct-Dec)
const getQuarter = (monthIndex: number) => {
  if (monthIndex <= 2) return 'Q1';
  if (monthIndex <= 5) return 'Q2';
  if (monthIndex <= 8) return 'Q3';
  return 'Q4';
};

const SeasonalComparisonChart: React.FC<Props> = ({ data }) => {
  const chartData = useMemo(() => {
    const quarters: Record<string, { irradiance: number; count: number; temp: number }> = {
      'Q1': { irradiance: 0, temp: 0, count: 0 },
      'Q2': { irradiance: 0, temp: 0, count: 0 },
      'Q3': { irradiance: 0, temp: 0, count: 0 },
      'Q4': { irradiance: 0, temp: 0, count: 0 },
    };

    Object.keys(data).forEach(key => {
      const monthIndex = parseInt(key.split('-')[1]) - 1;
      const q = getQuarter(monthIndex);
      quarters[q].irradiance += data[key].irradiance;
      quarters[q].temp += data[key].temperature;
      quarters[q].count += 1;
    });

    return ['Q1', 'Q2', 'Q3', 'Q4'].map(q => ({
      name: q,
      irradiance: Number((quarters[q].irradiance / quarters[q].count).toFixed(2)),
      temp: Number((quarters[q].temp / quarters[q].count).toFixed(1)),
    }));
  }, [data]);

  return (
    <div className="bg-[#242424] p-6 rounded-2xl border border-gray-800 shadow-lg h-full min-h-[300px] flex flex-col">
      <h3 className="text-lg font-semibold text-white mb-6">Seasonal Comparison (Quarterly)</h3>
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
              yAxisId="left"
              stroke="#9CA3AF" 
              fontSize={12} 
              tickLine={false} 
              axisLine={false}
            />
            <YAxis 
              yAxisId="right"
              orientation="right"
              stroke="#9CA3AF" 
              fontSize={12} 
              tickLine={false} 
              axisLine={false}
            />
            <Tooltip 
              cursor={{ fill: '#374151', opacity: 0.4 }}
              contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#374151', color: '#fff', borderRadius: '8px' }}
            />
            <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
            <Bar yAxisId="left" name="Avg Irradiance (kWh/m²)" dataKey="irradiance" fill="#F59E0B" radius={[4, 4, 0, 0]} />
            <Bar yAxisId="right" name="Avg Temp (°C)" dataKey="temp" fill="#EF4444" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SeasonalComparisonChart;
