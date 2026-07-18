import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Sun, Thermometer, Wind, Droplets, Activity, Zap, PiggyBank, Leaf, PanelTop } from 'lucide-react';
import { useLocationState } from '../hooks/useLocation';
import { useClimateData } from '../hooks/useClimateData';
import { useSolarCalculations } from '../hooks/useSolarCalculations';
import { DashboardSkeleton } from '../components/dashboard/DashboardSkeleton';
import { DashboardError } from '../components/dashboard/DashboardError';
import Button from '../components/common/Button';
import KpiCard from '../components/dashboard/KpiCard';
import MonthlyIrradianceChart from '../components/charts/MonthlyIrradianceChart';
import DailyTrendChart from '../components/charts/DailyTrendChart';
import IrradianceVsTempChart from '../components/charts/IrradianceVsTempChart';
import SeasonalComparisonChart from '../components/charts/SeasonalComparisonChart';
import MonthlyGenerationChart from '../components/charts/MonthlyGenerationChart';

const DashboardPage: React.FC = () => {
  const { location } = useLocationState();
  const { data, isLoading, error, refetch } = useClimateData(location);
  const calculations = useSolarCalculations(data);
  
  if (!location) {
    return <Navigate to="/location" replace />;
  }

  if (isLoading || !data || !calculations) {
    return <DashboardSkeleton />;
  }

  if (error) {
    return <DashboardError error={error} onRetry={refetch} />;
  }

  // Averages across the year
  const avgTemp = data.daily.reduce((sum, curr) => sum + curr.temperature, 0) / data.daily.length;
  const avgWind = data.daily.reduce((sum, curr) => sum + curr.windSpeed, 0) / data.daily.length;
  const avgHumid = data.daily.reduce((sum, curr) => sum + curr.humidity, 0) / data.daily.length;

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-1">Solar Suitability Dashboard</h2>
          <p className="text-gray-400 text-sm sm:text-base">Showing data for: <span className="text-white font-medium">{location.displayName}</span></p>
        </div>
        <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 mt-4 sm:mt-0">
          <Link to="/settings" className="text-center bg-gray-800 sm:bg-transparent py-2 sm:py-0 rounded-lg sm:rounded-none text-gray-300 sm:text-gray-400 hover:text-white transition-colors">Settings</Link>
          <Link to="/report" className="w-full sm:w-auto">
            <Button variant="primary" className="w-full">
              Generate Report
            </Button>
          </Link>
        </div>
      </div>
      
      {/* Financial & Technical KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard 
          title="Recommended System Size" 
          value={calculations.systemSizeKw.toFixed(1)} 
          unit="kW" 
          icon={<PanelTop />} 
          className="border-solar-500/50 bg-solar-500/5"
        />
        <KpiCard 
          title="Estimated Yearly Generation" 
          value={Math.round(calculations.yearlyGeneration).toLocaleString()} 
          unit="kWh/yr" 
          icon={<Zap />} 
        />
        <KpiCard 
          title="Financial Savings" 
          value={`$${Math.round(calculations.yearlySavings).toLocaleString()}`} 
          unit="/yr" 
          subValue={`Est. Payback: ${calculations.paybackPeriodYears.toFixed(1)} years`}
          icon={<PiggyBank />} 
        />
        <KpiCard 
          title="CO₂ Avoided" 
          value={Math.round(calculations.co2ReductionKg).toLocaleString()} 
          unit="kg/yr" 
          icon={<Leaf />} 
        />
      </div>

      {/* Climate KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <KpiCard 
          title="Suitability Score" 
          value={data.solarSuitabilityScore.toFixed(0)}
          unit="/ 100"
          icon={<Activity />} 
        />
        <KpiCard 
          title="Peak Sun Hours" 
          value={data.peakSunHours.toFixed(2)} 
          unit="h/day" 
          icon={<Sun />} 
        />
        <KpiCard 
          title="Avg Temperature" 
          value={avgTemp.toFixed(1)} 
          unit="°C" 
          icon={<Thermometer />} 
        />
        <KpiCard 
          title="Avg Wind Speed" 
          value={avgWind.toFixed(1)} 
          unit="m/s" 
          icon={<Wind />} 
        />
        <KpiCard 
          title="Avg Humidity" 
          value={avgHumid.toFixed(0)} 
          unit="%" 
          icon={<Droplets />} 
        />
      </div>

      {/* Charts - Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <MonthlyGenerationChart data={calculations.monthlyGeneration} />
        <MonthlyIrradianceChart data={data.monthlyAverages} />
      </div>

      {/* Charts - Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <DailyTrendChart data={data.daily} />
        <SeasonalComparisonChart data={data.monthlyAverages} />
      </div>

      {/* Charts - Row 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <IrradianceVsTempChart data={data.daily} />
      </div>
    </div>
  );
};

export default DashboardPage;
