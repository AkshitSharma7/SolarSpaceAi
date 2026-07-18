import React from 'react';
import { Loader2 } from 'lucide-react';

export const DashboardSkeleton: React.FC = () => {
  return (
    <div className="p-8 max-w-6xl mx-auto w-full animate-pulse">
      <div className="flex justify-between items-center mb-8">
        <div className="h-10 bg-gray-800 rounded w-1/3"></div>
        <div className="h-10 bg-gray-800 rounded w-24"></div>
      </div>
      
      {/* Loading indicator */}
      <div className="flex flex-col items-center justify-center py-12 mb-8">
        <Loader2 className="w-12 h-12 text-solar-500 animate-spin mb-4" />
        <p className="text-gray-400 text-lg">Fetching climate data from NASA POWER API...</p>
        <p className="text-gray-500 text-sm mt-2">This may take a few seconds.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-gray-800 h-28 rounded-xl"></div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {[1, 2].map((i) => (
          <div key={i} className="bg-gray-800 h-80 rounded-xl"></div>
        ))}
      </div>
    </div>
  );
};
