import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, CheckCircle } from 'lucide-react';

interface NFTCardProps {
  nftId: string;
  farmerName: string;
  blockchainHash: string;
  mintDate: string;
  status: 'Minted' | 'Pending' | 'Verified';
  score: number;
}

const NFTCard: React.FC<NFTCardProps> = ({ nftId, farmerName, blockchainHash, mintDate, status, score }) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className="rounded-2xl overflow-hidden shadow-xl border border-gray-100 bg-gradient-to-br from-primary-green via-secondary-green to-accent-yellow text-white p-1 relative group"
    >
      <div className="bg-white text-gray-800 rounded-xl p-6 h-full flex flex-col justify-between backdrop-blur-sm bg-opacity-95">
        
        <div className="flex justify-between items-start mb-6">
          <div>
            <span className="text-xs font-bold tracking-wider text-primary-green uppercase mb-1 block">Soil Credit Identity</span>
            <h3 className="text-xl font-bold font-poppins text-gray-900">{nftId}</h3>
          </div>
          <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold flex items-center">
            <CheckCircle size={14} className="mr-1" /> {status}
          </div>
        </div>

        <div className="space-y-4 mb-6">
          <div className="flex justify-between items-center border-b border-gray-100 pb-2">
            <span className="text-sm text-gray-500">Holder</span>
            <span className="font-semibold text-gray-900">{farmerName}</span>
          </div>
          <div className="flex justify-between items-center border-b border-gray-100 pb-2">
            <span className="text-sm text-gray-500">Credit Score</span>
            <span className="font-bold text-accent-yellow text-lg">{score}</span>
          </div>
          <div className="flex justify-between items-center pb-2">
            <span className="text-sm text-gray-500">Mint Date</span>
            <span className="font-medium text-gray-900">{mintDate}</span>
          </div>
        </div>

        <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
          <div className="text-xs text-gray-400 mb-1">Blockchain Hash</div>
          <div className="flex justify-between items-center">
            <span className="text-xs font-mono text-gray-600 truncate mr-2 w-3/4">
              {blockchainHash}
            </span>
            <button className="text-primary-green hover:text-secondary-green transition-colors">
              <ExternalLink size={16} />
            </button>
          </div>
        </div>

      </div>
    </motion.div>
  );
};

export default NFTCard;
