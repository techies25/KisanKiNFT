import React from 'react';
import { motion } from 'framer-motion';
import { IndianRupee } from 'lucide-react';

interface EligibilityMeterProps {
  minAmount: number;
  maxAmount: number;
  probability: number; // 0 to 100
}

const EligibilityMeter: React.FC<EligibilityMeterProps> = ({ minAmount, maxAmount, probability }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6"
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold font-poppins text-gray-900">Loan Eligibility</h3>
        <div className="flex items-center text-sm font-semibold text-secondary-green bg-green-50 px-3 py-1 rounded-full">
          {probability}% Approval Prob.
        </div>
      </div>

      <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 text-center relative overflow-hidden">
        {/* Animated background pulse */}
        <motion.div 
          className="absolute inset-0 bg-green-100 opacity-20"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        
        <p className="text-sm font-medium text-gray-500 mb-2 relative z-10">Estimated Pre-approved Range</p>
        <div className="flex items-center justify-center text-3xl font-bold font-poppins text-primary-green relative z-10">
          <IndianRupee size={28} className="mr-1" />
          {minAmount.toLocaleString()} - {maxAmount.toLocaleString()}
        </div>
        
        <div className="mt-6 w-full bg-gray-200 rounded-full h-2.5 relative z-10">
          <motion.div 
            className="bg-gradient-to-r from-accent-yellow to-secondary-green h-2.5 rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: `${probability}%` }}
            transition={{ duration: 1.5, delay: 0.5 }}
          />
        </div>
        <div className="flex justify-between mt-2 text-xs text-gray-400 relative z-10">
          <span>Low</span>
          <span>High Probability</span>
        </div>
      </div>
    </motion.div>
  );
};

export default EligibilityMeter;
