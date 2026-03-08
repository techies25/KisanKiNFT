import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { MapPin, TrendingUp } from 'lucide-react';

const stateData = [
  { state: 'Maharashtra', farmers: 48200, nfts: 38900, loans: '₹1.8B' },
  { state: 'Punjab', farmers: 31500, nfts: 28700, loans: '₹1.2B' },
  { state: 'UP', farmers: 52000, nfts: 39000, loans: '₹1.5B' },
  { state: 'Karnataka', farmers: 22100, nfts: 17800, loans: '₹830M' },
  { state: 'Rajasthan', farmers: 18400, nfts: 13200, loans: '₹560M' },
];

const zoneData = [
  { name: 'North', value: 35, fill: '#2E7D32' },
  { name: 'West', value: 28, fill: '#4CAF50' },
  { name: 'South', value: 22, fill: '#F9A825' },
  { name: 'East', value: 15, fill: '#6D4C41' },
];

const AdminRegionalAnalytics = () => {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-gray-900 font-poppins">Regional Analytics</h1>
        <p className="text-gray-500 text-sm mt-1">Geographic distribution and penetration of the KisanKiNFT platform</p>
      </motion.div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'States Active', value: '18', color: 'text-green-600' },
          { label: 'Districts Covered', value: '142', color: 'text-blue-600' },
          { label: 'Rural Penetration', value: '62%', color: 'text-yellow-600' },
          { label: 'Avg Loan (Rural)', value: '₹4.2L', color: 'text-purple-600' },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
            <p className={`text-3xl font-bold font-poppins ${s.color}`}>{s.value}</p>
            <p className="text-xs text-gray-500 mt-1">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* State Bar Chart */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="font-semibold text-gray-900 font-poppins mb-4">Farmers per State</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={stateData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="state" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="farmers" fill="#2E7D32" radius={[4, 4, 0, 0]} name="Farmers" />
              <Bar dataKey="nfts" fill="#4CAF50" radius={[4, 4, 0, 0]} name="NFTs Issued" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Zone Pie */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="font-semibold text-gray-900 font-poppins mb-4">Zone Distribution (%)</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={zoneData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, value }) => `${name}: ${value}%`} labelLine={false}>
                {zoneData.map((entry, index) => <Cell key={index} fill={entry.fill} />)}
              </Pie>
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* State Table */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="text-primary-green" size={18} />
          <h2 className="font-semibold text-gray-900 font-poppins">State-wise Breakdown</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-400 text-left border-b border-gray-100">
                <th className="pb-3 font-medium">State</th>
                <th className="pb-3 font-medium">Registered Farmers</th>
                <th className="pb-3 font-medium">NFTs Issued</th>
                <th className="pb-3 font-medium">Total Loan Value</th>
                <th className="pb-3 font-medium">Coverage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {stateData.map((row) => {
                const coverage = Math.round((row.nfts / row.farmers) * 100);
                return (
                  <tr key={row.state} className="hover:bg-gray-50">
                    <td className="py-3 font-medium text-gray-800">{row.state}</td>
                    <td className="py-3 text-gray-600">{row.farmers.toLocaleString()}</td>
                    <td className="py-3 text-gray-600">{row.nfts.toLocaleString()}</td>
                    <td className="py-3 font-semibold text-primary-green">{row.loans}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                          <div className="h-1.5 rounded-full bg-green-400" style={{ width: `${coverage}%` }} />
                        </div>
                        <span className="text-xs font-semibold text-gray-600">{coverage}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminRegionalAnalytics;
