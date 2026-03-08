import { motion } from 'framer-motion';
import { Droplets, Thermometer, Wind, Leaf, AlertTriangle, CheckCircle, Clock, TrendingUp } from 'lucide-react';

const soilReadings = [
  { label: 'Nitrogen (N)', value: 42, unit: 'kg/ha', status: 'good', ideal: '40-60' },
  { label: 'Phosphorus (P)', value: 18, unit: 'kg/ha', status: 'low', ideal: '20-40' },
  { label: 'Potassium (K)', value: 380, unit: 'kg/ha', status: 'good', ideal: '300-500' },
  { label: 'Organic Carbon', value: 0.72, unit: '%', status: 'low', ideal: '>0.75' },
  { label: 'pH Level', value: 6.8, unit: '', status: 'good', ideal: '6.5-7.5' },
  { label: 'Moisture', value: 38, unit: '%', status: 'good', ideal: '35-55' },
];

const testHistory = [
  { date: '12 Oct 2025', grade: 'A-', score: 785, status: 'Completed' },
  { date: '15 Apr 2025', grade: 'B+', score: 720, status: 'Completed' },
  { date: '20 Oct 2024', grade: 'B', score: 695, status: 'Completed' },
  { date: '10 Apr 2024', grade: 'B-', score: 660, status: 'Completed' },
];

const statusColor: Record<string, string> = {
  good: 'text-green-600 bg-green-50',
  low: 'text-yellow-600 bg-yellow-50',
  high: 'text-red-600 bg-red-50',
};

const FarmerSoilData = () => {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-gray-900 font-poppins">My Soil Data</h1>
        <p className="text-gray-500 text-sm mt-1">Latest soil health analysis — verified on blockchain</p>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Leaf, label: 'Soil Grade', value: 'A-', color: 'text-green-600', bg: 'bg-green-50' },
          { icon: Droplets, label: 'Moisture', value: '38%', color: 'text-blue-600', bg: 'bg-blue-50' },
          { icon: Thermometer, label: 'pH Level', value: '6.8', color: 'text-orange-600', bg: 'bg-orange-50' },
          { icon: Wind, label: 'Organic C', value: '0.72%', color: 'text-purple-600', bg: 'bg-purple-50' },
        ].map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
          >
            <div className={`inline-flex p-2 rounded-lg ${card.bg} mb-3`}>
              <card.icon className={card.color} size={20} />
            </div>
            <p className="text-2xl font-bold text-gray-900 font-poppins">{card.value}</p>
            <p className="text-xs text-gray-500 mt-1">{card.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Detailed Readings */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 className="font-semibold text-gray-900 font-poppins mb-4">Detailed Soil Readings</h2>
        <div className="space-y-4">
          {soilReadings.map((reading) => (
            <div key={reading.label} className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">{reading.label}</span>
                  <span className="text-sm font-bold text-gray-900">{reading.value} {reading.unit}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${reading.status === 'good' ? 'bg-green-500' : reading.status === 'low' ? 'bg-yellow-400' : 'bg-red-500'}`}
                    style={{ width: `${Math.min(Number(reading.value) / 1.5, 100)}%` }}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1">Ideal range: {reading.ideal}</p>
              </div>
              <span className={`ml-4 px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${statusColor[reading.status]}`}>
                {reading.status === 'good' ? '✓ Good' : '⚠ Low'}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* AI Recommendations */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-100 p-6">
        <div className="flex items-start gap-3">
          <TrendingUp className="text-green-600 mt-1" size={20} />
          <div>
            <h2 className="font-semibold text-gray-900 font-poppins mb-2">AI Recommendations</h2>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-center gap-2"><CheckCircle className="text-green-500" size={16} /> Apply 20 kg/ha phosphorus fertilizer before next sowing</li>
              <li className="flex items-center gap-2"><CheckCircle className="text-green-500" size={16} /> Add organic compost to improve carbon content</li>
              <li className="flex items-center gap-2"><AlertTriangle className="text-yellow-500" size={16} /> Request a new soil test after monsoon season</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Test History */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 className="font-semibold text-gray-900 font-poppins mb-4">Test History</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-400 text-left border-b border-gray-100">
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Grade</th>
                <th className="pb-3 font-medium">Score</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {testHistory.map((row) => (
                <tr key={row.date}>
                  <td className="py-3 text-gray-600 flex items-center gap-2"><Clock size={14} />{row.date}</td>
                  <td className="py-3 font-bold text-gray-900">{row.grade}</td>
                  <td className="py-3 font-semibold text-primary-green">{row.score}</td>
                  <td className="py-3"><span className="px-2 py-0.5 bg-green-50 text-green-700 rounded-full text-xs">{row.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default FarmerSoilData;
