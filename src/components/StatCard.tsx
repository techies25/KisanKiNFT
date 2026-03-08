import React from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

const StatCard: React.FC<StatCardProps> = ({ title, value, subtitle, icon, trend }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 flex flex-col"
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-gray-500 font-roboto">{title}</p>
          <p className="mt-2 text-3xl font-bold font-poppins text-gray-900">{value}</p>
        </div>
        <div className="p-3 bg-light rounded-xl text-primary-green">
          {icon}
        </div>
      </div>
      {(subtitle || trend) && (
        <div className="mt-4 flex items-center text-sm">
          {trend && (
            <span className={`font-medium mr-2 ${trend.isPositive ? 'text-secondary-green' : 'text-red-500'}`}>
              {trend.isPositive ? '↑' : '↓'} {trend.value}
            </span>
          )}
          <span className="text-gray-500">{subtitle}</span>
        </div>
      )}
    </motion.div>
  );
};

export default StatCard;
