import React, { type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface KpiCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: ReactNode;
  subValue?: string;
  className?: string;
}

const KpiCard: React.FC<KpiCardProps> = ({ title, value, unit, icon, subValue, className = '' }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-[#242424] border border-gray-800 p-6 rounded-2xl shadow-lg flex flex-col justify-between ${className}`}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-400 text-sm font-medium">{title}</h3>
        <div className="p-2 bg-[#1a1a1a] rounded-lg text-solar-500">
          {icon}
        </div>
      </div>
      
      <div>
        <div className="flex items-baseline space-x-1">
          <span className="text-3xl font-bold text-white">{value}</span>
          {unit && <span className="text-gray-500 font-medium">{unit}</span>}
        </div>
        {subValue && (
          <p className="text-xs text-gray-500 mt-1">{subValue}</p>
        )}
      </div>
    </motion.div>
  );
};

export default KpiCard;
