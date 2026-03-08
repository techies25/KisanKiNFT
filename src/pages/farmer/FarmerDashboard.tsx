
import { Leaf, Award, FileText, Bell } from 'lucide-react';
import StatCard from '../../components/StatCard';
import FarmerProfileCard from '../../components/FarmerProfileCard';
import CreditScoreGauge from '../../components/CreditScoreGauge';
import NFTCard from '../../components/NFTCard';
import EligibilityMeter from '../../components/EligibilityMeter';
import { MOCK_FARMERS, MOCK_NFTS } from '../../data/mockData';

const FarmerDashboard = () => {
  const farmer = MOCK_FARMERS[0];
  const nft = MOCK_NFTS[0];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-2xl font-bold font-poppins text-gray-900">Welcome back, {farmer.name.split(' ')[0]}</h1>
          <p className="text-gray-500 mt-1 flex items-center">
            <Leaf size={16} className="text-primary-green mr-1" />
            Your soil data was last updated today.
          </p>
        </div>
        <button className="bg-primary-green text-white px-4 py-2 rounded-lg font-medium hover:bg-secondary-green transition-colors flex items-center">
          <FileText size={18} className="mr-2" />
          Request New Soil Test
        </button>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Current Soil Grade" 
          value={farmer.soilGrade} 
          icon={<Leaf size={24} />} 
          subtitle="Stable for 3 months"
        />
        <StatCard 
          title="Credit Score" 
          value={farmer.creditScore.toString()} 
          icon={<Award size={24} />} 
          trend={{ value: '+15', isPositive: true }}
          subtitle="Since last crop cycle"
        />
        <StatCard 
          title="Active Loans" 
          value="0" 
          icon={<FileText size={24} />} 
          subtitle="No outstanding dues"
        />
        <StatCard 
          title="Notifications" 
          value="2" 
          icon={<Bell size={24} />} 
          subtitle="New bank offers available"
        />
      </div>

      {/* Main Grid: Profile, Score, NFT */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1 border border-gray-100 rounded-2xl bg-white shadow-sm overflow-hidden">
          <FarmerProfileCard {...farmer} />
          
          <div className="p-6 border-t border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-4">Recent Updates</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="w-2 h-2 mt-2 rounded-full bg-primary-green mr-3"></div>
                <div>
                  <p className="text-sm font-medium text-gray-800">Bank Verification Complete</p>
                  <p className="text-xs text-gray-500">HDFC Agrilending synced your NFT</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 mt-2 rounded-full bg-accent-yellow mr-3"></div>
                <div>
                  <p className="text-sm font-medium text-gray-800">New Pre-approved Offer</p>
                  <p className="text-xs text-gray-500">SBI offers ₹5.0L at 7.5%</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Credit Gauge & Loan Eligibility */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          <div className="glass-card shadow-sm border border-gray-100 flex-1 flex flex-col justify-center items-center p-6 text-center">
            <h3 className="text-lg font-bold font-poppins text-gray-900 mb-2">Soil-Backed Credit Score</h3>
            <p className="text-sm text-gray-500 mb-6 w-3/4">Powered by KisanKiNFT Polygon Smart Contracts</p>
            <CreditScoreGauge score={farmer.creditScore} />
          </div>
          
          <div className="flex-1">
             <EligibilityMeter minAmount={300000} maxAmount={800000} probability={85} />
          </div>
        </div>

        {/* NFT Card */}
        <div className="lg:col-span-1">
          <div className="mb-4">
            <h3 className="text-lg font-bold font-poppins text-gray-900">Your Agricultural Identity</h3>
            <p className="text-sm text-gray-500">Web3 Digital Soil Certificate</p>
          </div>
          <NFTCard {...nft} />
          
          <div className="mt-6 bg-blue-50 border border-blue-100 p-4 rounded-xl text-sm text-blue-800 flex items-start">
            <Award className="mr-3 flex-shrink-0 mt-0.5 text-blue-500" size={20} />
            <p>Your NFT acts as a secure, immutable record of your soil health. Share this with verifying banks for instant, paperless loans.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmerDashboard;
