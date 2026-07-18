import React from 'react';
import { AlertCircle, RefreshCw, ArrowLeft } from 'lucide-react';
import Button from '../common/Button';

interface DashboardErrorProps {
  error: Error;
  onRetry: () => void;
}

export const DashboardError: React.FC<DashboardErrorProps> = ({ error, onRetry }) => {
  return (
    <div className="p-8 max-w-3xl mx-auto w-full min-h-[60vh] flex flex-col items-center justify-center text-center">
      <div className="bg-red-500/10 border border-red-500/20 p-8 rounded-2xl w-full">
        <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-6" />
        <h2 className="text-2xl font-bold text-white mb-2">Failed to Fetch Climate Data</h2>
        <p className="text-gray-400 mb-6">
          We couldn't retrieve the solar data from NASA for this location. 
          {error.message ? ` Reason: ${error.message}` : ' Please check your connection and try again.'}
        </p>
        
        <div className="flex items-center justify-center space-x-4">
          <Button variant="outline" className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white" onClick={onRetry}>
            <RefreshCw className="w-5 h-5 mr-2" />
            Retry Request
          </Button>
          <Button variant="secondary" to="/location">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Change Location
          </Button>
        </div>
      </div>
    </div>
  );
};
