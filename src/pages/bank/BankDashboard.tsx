import { useState } from 'react';
import { Search, ShieldCheck, AlertCircle, FileText, CheckCircle } from 'lucide-react';
import FarmerProfileCard from '../../components/FarmerProfileCard';
import NFTCard from '../../components/NFTCard';
import BlockchainVerificationModal from '../../components/BlockchainVerificationModal';
import { MOCK_FARMERS, MOCK_NFTS } from '../../data/mockData';

const BankDashboard = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeFarmer] = useState<typeof MOCK_FARMERS[0] | null>(MOCK_FARMERS[0]);
  const activeNft = MOCK_NFTS.find(n => n.farmerId === activeFarmer?.id);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Search Header */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold font-poppins text-gray-900">Farmer Verification Portal</h1>
          <p className="text-sm text-gray-500 mt-1">Search via Mobile, Farm ID, or NFT Hash</p>
        </div>
        
        <div className="flex-1 max-w-xl w-full flex">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Enter Farmer ID (e.g. F-10293)"
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-l-xl focus:outline-none focus:ring-2 focus:ring-primary-green focus:bg-white transition-all font-medium"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="bg-primary-green text-white px-6 py-3 rounded-r-xl font-semibold hover:bg-secondary-green transition-colors">
            Search
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Col: Farmer Context */}
        <div className="lg:col-span-1 space-y-6">
          <h3 className="text-lg font-bold font-poppins text-gray-900 mb-4">Farmer Details</h3>
          {activeFarmer && (
             <FarmerProfileCard {...activeFarmer} />
          )}

          {/* Risk Factors */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mt-6">
            <h3 className="font-semibold text-gray-900 border-b border-gray-100 pb-3 mb-4 flex items-center">
              <AlertCircle size={18} className="text-accent-yellow mr-2" />
              Risk Analysis
            </h3>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Est. Default Probability</span>
                <span className="font-bold text-green-600 px-2 py-1 bg-green-50 rounded">1.2% (Low)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Market Price Trend (Crop)</span>
                <span className="font-bold text-green-600">+4.5%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Historical Yield Consist.</span>
                <span className="font-bold text-accent-yellow">Medium-High</span>
              </div>
            </div>
            
            <button className="w-full mt-6 py-2 border border-gray-200 rounded-lg text-gray-700 font-medium hover:bg-gray-50 flex justify-center items-center">
               <FileText size={16} className="mr-2" /> View Detailed Report
            </button>
          </div>
        </div>

        {/* Right Col: NFT Verification */}
        <div className="lg:col-span-2">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold font-poppins text-gray-900">Credit NFT Verification</h3>
              <span className="flex items-center text-xs font-semibold px-2 py-1 bg-purple-50 text-purple-700 rounded-full border border-purple-100">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mr-1.5 animate-pulse"></div>
                Polygon Network
              </span>
            </div>

            <div className="flex flex-col md:flex-row gap-8 flex-1">
              {/* NFT Visual */}
              <div className="w-full md:w-1/2 flex-shrink-0">
                {activeNft && <NFTCard {...activeNft} />}
              </div>
              
              {/* Verification Actions */}
              <div className="flex-1 flex flex-col justify-center space-y-6">
                <div>
                  <div className="flex items-center text-sm font-medium text-gray-700 mb-2">
                    <CheckCircle className="text-green-500 mr-2" size={18} /> Soil Data Validated
                  </div>
                  <div className="flex items-center text-sm font-medium text-gray-700 mb-2">
                    <CheckCircle className="text-green-500 mr-2" size={18} /> Government ID Synced
                  </div>
                  <div className="flex items-center text-sm font-medium text-gray-700">
                    <CheckCircle className="text-green-500 mr-2" size={18} /> No Active Loan Defaults
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                  <p className="text-xs text-gray-500 mb-1">Eligible Loan Product</p>
                  <p className="font-bold text-lg text-gray-900">Kisan Credit Card (Digital)</p>
                  <p className="text-sm font-medium text-primary-green mt-1">₹3.0L - ₹5.0L @ 7.0% p.a.</p>
                </div>

                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="w-full py-4 bg-primary-green text-white rounded-xl font-bold flex items-center justify-center hover:bg-secondary-green transition-colors shadow-lg shadow-green-100"
                >
                  <ShieldCheck size={20} className="mr-2" />
                  Verify NFT & Approve Loan
                </button>
              </div>
            </div>
            
          </div>
        </div>

      </div>

      {activeNft && activeFarmer && (
        <BlockchainVerificationModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          farmerName={activeFarmer.name}
          nftId={activeNft.nftId}
        />
      )}
    </div>
  );
};

export default BankDashboard;
