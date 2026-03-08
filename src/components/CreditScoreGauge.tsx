import React from 'react';
import { motion } from 'framer-motion';

interface CreditScoreGaugeProps {
  score: number;
}

const CreditScoreGauge: React.FC<CreditScoreGaugeProps> = ({ score }) => {
  // Normalize score between 0 and 1000 for gauge rendering
  const maxScore = 1000;
  const percentage = (score / maxScore) * 100;
  
  // Determine color based on score
  let colorClass = 'text-red-500';
  let bgClass = 'bg-red-500';
  let textClass = 'text-red-700';
  let message = 'High Risk';
  
  if (score >= 750) {
    colorClass = 'text-primary-green';
    bgClass = 'bg-primary-green';
    textClass = 'text-primary-green';
    message = 'Excellent';
  } else if (score >= 600) {
    colorClass = 'text-accent-yellow';
    bgClass = 'bg-accent-yellow';
    textClass = 'text-yellow-700';
    message = 'Good';
  }

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="relative w-48 h-48">
        {/* Background Track */}
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="transparent"
            stroke="#e5e7eb"
            strokeWidth="8"
            strokeDasharray="282.7"
            strokeDashoffset="0"
          />
          {/* Progress Arc */}
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            fill="transparent"
            stroke="currentColor"
            strokeWidth="8"
            strokeDasharray="282.7"
            className={colorClass}
            initial={{ strokeDashoffset: 282.7 }}
            animate={{ strokeDashoffset: 282.7 - (282.7 * percentage) / 100 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        </svg>
        
        {/* Text inside gauge */}
        <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center">
          <motion.span 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className={`text-4xl font-bold font-poppins ${textClass}`}
          >
            {score}
          </motion.span>
          <span className="text-sm font-medium text-gray-500 mt-1">/ {maxScore}</span>
        </div>
      </div>
      <div className={`mt-4 px-4 py-1 rounded-full text-sm font-semibold text-white ${bgClass} shadow-md`}>
        {message}
      </div>
    </div>
  );
};

export default CreditScoreGauge;
