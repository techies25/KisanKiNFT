import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar } from 'recharts';
import { TrendingDown, AlertTriangle, CheckCircle } from 'lucide-react';

const defaultRiskData = [
  { probability: '0-1%', count: 42, risk: 'Minimal' },
  { probability: '1-5%', count: 28, risk: 'Low' },
  { probability: '5-15%', count: 15, risk: 'Moderate' },
  { probability: '15-30%', count: 8, risk: 'High' },
  { probability: '>30%', count: 3, risk: 'Critical' },
];

const cropRisk = [
  { crop: 'Wheat', score: 82 },
  { crop: 'Rice', score: 75 },
  { crop: 'Grapes', score: 88 },
  { crop: 'Cotton', score: 60 },
  { crop: 'Onion', score: 70 },
  { crop: 'Sugarcane', score: 78 },
];

const radarData = [
  { metric: 'Soil Quality', value: 85 },
  { metric: 'Repayment', value: 92 },
  { metric: 'Crop Yield', value: 74 },
  { metric: 'Land Docs', value: 95 },
  { metric: 'Market Risk', value: 66 },
  { metric: 'Credit Hist.', value: 80 },
];

const BankRiskAnalytics = () => {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-gray-900 font-poppins">Risk Analytics</h1>
        <p className="text-gray-500 text-sm mt-1">Portfolio-level risk assessment of your NFT-verified farmer base</p>
      </motion.div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Avg. Default Risk', value: '3.2%', color: 'text-green-600', bg: 'bg-green-50', icon: TrendingDown },
          { label: 'High Risk Farmers', value: '11', color: 'text-red-600', bg: 'bg-red-50', icon: AlertTriangle },
          { label: 'Portfolio NPA', value: '1.1%', color: 'text-yellow-600', bg: 'bg-yellow-50', icon: AlertTriangle },
          { label: 'Low Risk (>750)', value: '70', color: 'text-green-600', bg: 'bg-green-50', icon: CheckCircle },
        ].map((kpi, i) => (
          <motion.div key={kpi.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className={`inline-flex p-2 rounded-lg ${kpi.bg} mb-3`}><kpi.icon className={kpi.color} size={16} /></div>
            <p className={`text-2xl font-bold font-poppins ${kpi.color}`}>{kpi.value}</p>
            <p className="text-xs text-gray-500 mt-1">{kpi.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Default Risk Distribution */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="font-semibold text-gray-900 font-poppins mb-4">Default Risk Distribution</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={defaultRiskData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="probability" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#4CAF50" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Radar Chart */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="font-semibold text-gray-900 font-poppins mb-4">Portfolio Risk Radar</h2>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11 }} />
              <Radar name="Score" dataKey="value" stroke="#2E7D32" fill="#2E7D32" fillOpacity={0.25} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Crop Risk Scorecard */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 className="font-semibold text-gray-900 font-poppins mb-4">Crop-wise Risk Scorecard</h2>
        <div className="space-y-3">
          {cropRisk.map(c => (
            <div key={c.crop} className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700 w-24 flex-shrink-0">{c.crop}</span>
              <div className="flex-1 bg-gray-100 rounded-full h-2.5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${c.score}%` }}
                  transition={{ duration: 0.8 }}
                  className={`h-2.5 rounded-full ${c.score >= 80 ? 'bg-green-500' : c.score >= 70 ? 'bg-yellow-400' : 'bg-red-400'}`}
                />
              </div>
              <span className={`text-sm font-bold w-10 text-right ${c.score >= 80 ? 'text-green-600' : c.score >= 70 ? 'text-yellow-600' : 'text-red-600'}`}>{c.score}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default BankRiskAnalytics;
