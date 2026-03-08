import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, User, Scissors, Activity } from 'lucide-react';

interface FarmerProfileCardProps {
  id: string;
  name: string;
  mobile: string;
  district: string;
  landSize: string;
  cropType: string;
  soilGrade: string;
}

const FarmerProfileCard: React.FC<FarmerProfileCardProps> = ({ id, name, mobile, district, landSize, cropType, soilGrade }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-card p-6 border-l-4 border-primary-green"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold font-poppins text-gray-900">{name}</h2>
          <span className="text-sm font-medium text-gray-500">{id} • {mobile}</span>
        </div>
        <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center text-primary-green">
          <User size={24} />
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="flex items-start space-x-3">
          <MapPin className="text-gray-400 mt-0.5" size={18} />
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider">Location</p>
            <p className="font-semibold text-gray-800">{district}</p>
          </div>
        </div>
        
        <div className="flex items-start space-x-3">
          <Activity className="text-gray-400 mt-0.5" size={18} />
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider">Land Size</p>
            <p className="font-semibold text-gray-800">{landSize}</p>
          </div>
        </div>

        <div className="flex items-start space-x-3">
          <Scissors className="text-gray-400 mt-0.5" size={18} />
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider">Primary Crop</p>
            <p className="font-semibold text-gray-800">{cropType}</p>
          </div>
        </div>

        <div className="flex items-start space-x-3">
          <div className="h-5 w-5 rounded-full bg-accent-yellow mt-0.5 flex items-center justify-center text-white text-[10px] font-bold">
            S
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider">Soil Grade</p>
            <p className="font-semibold text-gray-800">{soilGrade}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default FarmerProfileCard;
