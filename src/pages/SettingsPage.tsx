import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, RotateCcw } from 'lucide-react';
import { useSettingsState } from '../hooks/useSettings';
import Button from '../components/common/Button';

const SettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings, setSettings, resetSettings } = useSettingsState();
  
  // Local state for the form so we only apply changes on "Save"
  const [localSettings, setLocalSettings] = useState(settings);

  // Sync local state if global state changes (e.g., reset)
  useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLocalSettings(prev => ({
      ...prev,
      [name]: parseFloat(value) || 0
    }));
  };

  const handleSave = () => {
    setSettings(localSettings);
    // Optionally provide toast feedback here
    navigate('/dashboard');
  };

  const handleReset = () => {
    resetSettings();
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] p-4 sm:p-8">
      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center space-x-4">
          <Link to="/dashboard" className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors text-white shrink-0">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">System Settings</h2>
        </div>
        
        {/* Settings Form */}
        <div className="bg-[#242424] p-6 sm:p-8 rounded-2xl border border-gray-800 shadow-xl space-y-8">
          <p className="text-gray-400">
            Adjust the financial and technical assumptions used by the solar calculators. Changes will be reflected immediately in your dashboard.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            
            {/* Financial Settings */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-solar-500 border-b border-gray-700 pb-2">Financial</h3>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">
                  Average Monthly Bill ($)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                  <input 
                    type="number" 
                    name="monthlyBill"
                    value={localSettings.monthlyBill}
                    onChange={handleChange}
                    min="0"
                    step="1"
                    className="w-full bg-[#1a1a1a] text-white pl-8 pr-4 py-3 rounded-xl border border-gray-700 focus:border-solar-500 focus:ring-1 focus:ring-solar-500 outline-none transition-colors" 
                  />
                </div>
                <p className="text-xs text-gray-500">Your average electricity bill per month.</p>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">
                  Electricity Rate ($/kWh)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                  <input 
                    type="number" 
                    name="electricityRate"
                    value={localSettings.electricityRate}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    className="w-full bg-[#1a1a1a] text-white pl-8 pr-4 py-3 rounded-xl border border-gray-700 focus:border-solar-500 focus:ring-1 focus:ring-solar-500 outline-none transition-colors" 
                  />
                </div>
                <p className="text-xs text-gray-500">Current cost per kilowatt-hour from your utility.</p>
              </div>
            </div>

            {/* Technical Settings */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-solar-500 border-b border-gray-700 pb-2">Technical</h3>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">
                  Panel Efficiency (%)
                </label>
                <div className="relative">
                  <input 
                    type="number" 
                    name="systemEfficiency"
                    value={localSettings.systemEfficiency}
                    onChange={handleChange}
                    min="5"
                    max="30"
                    step="0.5"
                    className="w-full bg-[#1a1a1a] text-white pl-4 pr-8 py-3 rounded-xl border border-gray-700 focus:border-solar-500 focus:ring-1 focus:ring-solar-500 outline-none transition-colors" 
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">%</span>
                </div>
                <p className="text-xs text-gray-500">Average efficiency of the solar panels (typically 15-22%).</p>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">
                  Performance Ratio (%)
                </label>
                <div className="relative">
                  <input 
                    type="number" 
                    name="performanceRatio"
                    value={localSettings.performanceRatio}
                    onChange={handleChange}
                    min="50"
                    max="100"
                    step="1"
                    className="w-full bg-[#1a1a1a] text-white pl-4 pr-8 py-3 rounded-xl border border-gray-700 focus:border-solar-500 focus:ring-1 focus:ring-solar-500 outline-none transition-colors" 
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">%</span>
                </div>
                <p className="text-xs text-gray-500">System losses from inverter, temperature, dust, etc. (typically 75-80%).</p>
              </div>
            </div>

          </div>

          {/* Action Buttons */}
          <div className="flex flex-col-reverse sm:flex-row justify-end items-stretch sm:items-center pt-6 border-t border-gray-800 gap-3 sm:gap-4 sm:space-x-0">
            <Button variant="outline" onClick={handleReset} className="border-gray-600 text-gray-400 hover:text-white hover:bg-gray-700 w-full sm:w-auto mt-3 sm:mt-0">
              <RotateCcw className="w-4 h-4 mr-2 shrink-0" />
              Reset Defaults
            </Button>
            <Button onClick={handleSave} className="w-full sm:w-auto">
              <Save className="w-4 h-4 mr-2 shrink-0" />
              Save Settings
            </Button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
