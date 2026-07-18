import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Download } from 'lucide-react';
import { useLocationState } from '../hooks/useLocation';
import { useClimateData } from '../hooks/useClimateData';
import { useSettingsState } from '../hooks/useSettings';
import { useSolarCalculations } from '../hooks/useSolarCalculations';
import { useAiSummary } from '../hooks/useAiSummary';
import Button from '../components/common/Button';
import { generatePdfReport } from '../utils/pdfGenerator';
import { DashboardSkeleton } from '../components/dashboard/DashboardSkeleton';
import { Loader2, Sparkles } from 'lucide-react';

const ReportPage: React.FC = () => {
  const { location } = useLocationState();
  const { settings } = useSettingsState();
  const { data, isLoading } = useClimateData(location);
  const calculations = useSolarCalculations(data);
  const { data: aiSummary, isLoading: isAiLoading, error: aiError } = useAiSummary(location, calculations);
  
  if (!location) {
    return <Navigate to="/location" replace />;
  }

  if (isLoading || !data || !calculations) {
    return <DashboardSkeleton />;
  }

  const handleDownload = () => {
    generatePdfReport(location, data, settings, calculations, aiSummary);
  };

  const trees = Math.round(calculations.co2ReductionKg / 21);
  const installCost = calculations.systemSizeKw * 3000;

  return (
    <div className="min-h-screen bg-[#1a1a1a] p-4 sm:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
          <div className="flex items-center space-x-4">
            <Link to="/dashboard" className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors text-white">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">AI Feasibility Report</h2>
          </div>
          <Button variant="primary" onClick={handleDownload} className="w-full sm:w-auto">
            <Download className="w-4 h-4 mr-2" />
            Download PDF
          </Button>
        </div>
        
        {/* Report Preview */}
        <div className="bg-white text-black p-5 sm:p-12 rounded-lg shadow-2xl space-y-10 font-serif leading-relaxed overflow-hidden">
          
          {/* Section 1: Title */}
          <div className="text-center space-y-2 border-b border-gray-300 pb-10">
            <h1 className="text-2xl sm:text-4xl font-bold break-words">SolarSpace AI Feasibility Report</h1>
            <p className="text-xl text-gray-600">Location: {location.displayName}</p>
            <p className="text-gray-500">Date: {new Date().toLocaleDateString()}</p>
          </div>

          {/* Section 2: Executive Summary */}
          <section>
            <h2 className="text-2xl font-bold mb-4 border-b border-gray-200 pb-2 flex items-center space-x-2">
              <Sparkles className="w-6 h-6 text-solar-500" />
              <span>AI Executive Summary</span>
            </h2>
            
            {isAiLoading ? (
              <div className="flex items-center space-x-3 text-gray-500 py-4">
                <Loader2 className="w-5 h-5 animate-spin text-solar-500" />
                <span className="italic">Llama 3 is analyzing your data...</span>
              </div>
            ) : aiError ? (
              <p className="text-red-600 bg-red-50 p-4 rounded-lg">
                {aiError.message || "Failed to generate AI summary. Ensure your Groq API key is valid in your .env file."}
              </p>
            ) : aiSummary ? (
              <div className="space-y-4">
                {aiSummary.split('\n').map((paragraph, idx) => {
                  if (!paragraph.trim()) return null;
                  return <p key={idx}>{paragraph}</p>;
                })}
              </div>
            ) : null}
          </section>

          {/* Section 3: Location Overview */}
          <section>
            <h2 className="text-2xl font-bold mb-4 border-b border-gray-200 pb-2">Location Overview</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Coordinates:</strong> {location.lat.toFixed(4)}° N, {location.lon.toFixed(4)}° E</li>
              <li><strong>Solar Suitability Score:</strong> {data.solarSuitabilityScore.toFixed(0)} / 100</li>
              <li><strong>Peak Sun Hours:</strong> {data.peakSunHours.toFixed(2)} hours/day</li>
              <li><strong>Annual Average Irradiance:</strong> {data.annualAverageIrradiance.toFixed(2)} kWh/m²/day</li>
            </ul>
          </section>

          {/* Section 4: System Sizing */}
          <section>
            <h2 className="text-2xl font-bold mb-4 border-b border-gray-200 pb-2">System Sizing</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Assumed Monthly Bill:</strong> ${settings.monthlyBill}</li>
              <li><strong>Electricity Rate:</strong> ${settings.electricityRate}/kWh</li>
              <li><strong>System Efficiency:</strong> {settings.systemEfficiency}%</li>
              <li><strong>Performance Ratio:</strong> {settings.performanceRatio}%</li>
            </ul>
          </section>

          {/* Section 5: Generation Forecast */}
          <section>
            <h2 className="text-xl sm:text-2xl font-bold mb-4 border-b border-gray-200 pb-2">Generation Forecast (kWh)</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {Object.keys(calculations.monthlyGeneration).sort().map(month => (
                <div key={month} className="bg-gray-50 p-3 rounded border border-gray-200">
                  <span className="font-semibold">{month}:</span> {Math.round(calculations.monthlyGeneration[month]).toLocaleString()}
                </div>
              ))}
            </div>
          </section>

          {/* Section 6: Financial Analysis */}
          <section>
            <h2 className="text-2xl font-bold mb-4 border-b border-gray-200 pb-2">Financial Analysis</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Estimated Installation Cost:</strong> ${installCost.toLocaleString()}</li>
              <li><strong>Yearly Savings:</strong> ${Math.round(calculations.yearlySavings).toLocaleString()}</li>
              <li><strong>25-Year Lifetime Savings:</strong> <span className="font-bold text-green-700">${(Math.round(calculations.yearlySavings) * 25).toLocaleString()}</span></li>
              <li><strong>Payback Timeline:</strong> {calculations.paybackPeriodYears.toFixed(1)} years</li>
            </ul>
          </section>

          {/* Section 7: Environmental Impact */}
          <section>
            <h2 className="text-2xl font-bold mb-4 border-b border-gray-200 pb-2">Environmental Impact</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Annual CO₂ Avoided:</strong> {Math.round(calculations.co2ReductionKg).toLocaleString()} kg</li>
              <li><strong>Equivalent to:</strong> Planting approximately {trees} trees per year.</li>
            </ul>
          </section>

          {/* Section 8: Component Recommendations */}
          <section>
            <h2 className="text-2xl font-bold mb-4 border-b border-gray-200 pb-2">Component Recommendations</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Solar Panels:</strong> Tier 1 Monocrystalline Silicon (High Efficiency)</li>
              <li><strong>Inverter:</strong> String Inverter or Microinverters based on shading</li>
              <li><strong>Mounting:</strong> Standard roof-flush mount or ground mount depending on space</li>
            </ul>
          </section>

          {/* Section 9: Next Steps */}
          <section>
            <h2 className="text-2xl font-bold mb-4 border-b border-gray-200 pb-2">Next Steps</h2>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Contact local certified solar installers for exact quotes.</li>
              <li>Request a structural assessment of your roof.</li>
              <li>Check local grid interconnection policies and permits.</li>
              <li>Investigate federal and state solar tax incentives.</li>
            </ol>
          </section>

        </div>
      </div>
    </div>
  );
};

export default ReportPage;
