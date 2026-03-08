import { motion } from 'framer-motion';
import { CheckCircle, Clock, Building, ArrowRight, TrendingUp, AlertCircle } from 'lucide-react';

const loanOffers = [
  { bank: 'State Bank of India', product: 'Kisan Credit Card', rate: '7.0%', min: '₹3L', max: '₹8L', term: '5 Years', probability: 92, logo: 'SBI' },
  { bank: 'Punjab National Bank', product: 'Agri Gold Loan', rate: '8.5%', min: '₹1L', max: '₹5L', term: '3 Years', probability: 85, logo: 'PNB' },
  { bank: 'NABARD', product: 'Farm Development Loan', rate: '6.5%', min: '₹5L', max: '₹15L', term: '7 Years', probability: 74, logo: 'NBD' },
];

const FarmerLoanEligibility = () => {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-gray-900 font-poppins">Loan Eligibility</h1>
        <p className="text-gray-500 text-sm mt-1">Based on your NFT credit score of 785</p>
      </motion.div>

      {/* Eligibility Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl p-6 text-white shadow-lg"
      >
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm opacity-80 mb-1">Eligible Loan Range</p>
            <p className="text-4xl font-bold font-poppins">₹3L – ₹8L</p>
            <p className="text-sm opacity-80 mt-2">Maximum tenure: 7 Years</p>
          </div>
          <div className="text-right">
            <p className="text-sm opacity-80 mb-1">Approval Probability</p>
            <p className="text-5xl font-bold font-poppins">85%</p>
          </div>
        </div>
        <div className="mt-6 bg-white bg-opacity-20 rounded-full h-3">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '85%' }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-3 rounded-full bg-yellow-400"
          />
        </div>
        <div className="flex justify-between text-xs opacity-70 mt-1">
          <span>₹0</span>
          <span>₹15L</span>
        </div>
      </motion.div>

      {/* Score Factors */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="text-green-600" size={20} />
          <h2 className="font-semibold text-gray-900 font-poppins">Score Factors</h2>
        </div>
        <div className="space-y-3">
          {[
            { factor: 'Soil Health Grade', contribution: 'A-', impact: '+160 pts', positive: true },
            { factor: 'Repayment History', contribution: 'No Defaults', impact: '+200 pts', positive: true },
            { factor: 'Land Documentation', contribution: 'Verified', impact: '+120 pts', positive: true },
            { factor: 'Organic Carbon Level', contribution: 'Below Ideal', impact: '-30 pts', positive: false },
            { factor: 'Crop Diversity', contribution: 'Single Crop', impact: '-15 pts', positive: false },
          ].map((item) => (
            <div key={item.factor} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <div className="flex items-center gap-2">
                {item.positive ? <CheckCircle className="text-green-500" size={16} /> : <AlertCircle className="text-yellow-500" size={16} />}
                <span className="text-sm text-gray-700">{item.factor}</span>
              </div>
              <div className="text-right">
                <span className="text-xs text-gray-400 block">{item.contribution}</span>
                <span className={`text-sm font-bold ${item.positive ? 'text-green-600' : 'text-red-500'}`}>{item.impact}</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Loan Offers */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
        <h2 className="font-semibold text-gray-900 font-poppins mb-3">Available Loan Offers</h2>
        <div className="space-y-4">
          {loanOffers.map((offer, i) => (
            <motion.div
              key={offer.bank}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-primary-green text-white flex items-center justify-center text-xs font-bold font-poppins">
                    {offer.logo}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{offer.bank}</p>
                    <p className="text-xs text-gray-400">{offer.product}</p>
                  </div>
                </div>
                <span className="text-xs px-2 py-1 bg-green-50 text-green-700 rounded-full font-medium">{offer.probability}% Match</span>
              </div>

              <div className="grid grid-cols-3 gap-3 mt-4">
                <div className="text-center bg-gray-50 rounded-xl p-2">
                  <p className="text-xs text-gray-400">Interest Rate</p>
                  <p className="text-lg font-bold text-primary-green">{offer.rate}</p>
                </div>
                <div className="text-center bg-gray-50 rounded-xl p-2">
                  <p className="text-xs text-gray-400">Amount Range</p>
                  <p className="text-sm font-bold text-gray-800">{offer.min}–{offer.max}</p>
                </div>
                <div className="text-center bg-gray-50 rounded-xl p-2">
                  <p className="text-xs text-gray-400">Tenure</p>
                  <p className="text-sm font-bold text-gray-800">{offer.term}</p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-1 text-xs text-gray-400">
                  <Building size={14} />
                  <span>{offer.bank}</span>
                </div>
                <button className="flex items-center gap-1 text-sm text-primary-green font-semibold hover:underline">
                  Apply Now <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Processing time note */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="p-4 bg-blue-50 rounded-xl flex items-center gap-3">
        <Clock className="text-blue-500 flex-shrink-0" size={20} />
        <p className="text-sm text-blue-700">Average loan processing time with your NFT: <strong>~60 seconds</strong> vs 30 days through traditional methods.</p>
      </motion.div>
    </div>
  );
};

export default FarmerLoanEligibility;
