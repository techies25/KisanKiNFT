import { motion } from 'framer-motion';
import { FileText, Clock, CheckCircle, XCircle, Search, Filter } from 'lucide-react';
import { useState } from 'react';

const requests = [
  { id: 'CR-001', farmer: 'Ramesh Kumar', farmId: 'F-10293', nft: 'NFT-7829-AB', amount: '₹5,00,000', score: 785, crop: 'Grapes', location: 'Nashik, MH', status: 'Pending', date: '25 Nov 2025' },
  { id: 'CR-002', farmer: 'Suresh Patil', farmId: 'F-20184', nft: 'NFT-4531-CD', amount: '₹3,50,000', score: 710, crop: 'Sugarcane', location: 'Pune, MH', status: 'Approved', date: '24 Nov 2025' },
  { id: 'CR-003', farmer: 'Anita Sharma', farmId: 'F-30271', nft: 'NFT-9102-EF', amount: '₹7,00,000', score: 820, crop: 'Wheat', location: 'Nagpur, MH', status: 'Under Review', date: '23 Nov 2025' },
  { id: 'CR-004', farmer: 'Manoj Yadav', farmId: 'F-40392', nft: 'NFT-6347-GH', amount: '₹2,00,000', score: 640, crop: 'Cotton', location: 'Aurangabad, MH', status: 'Rejected', date: '22 Nov 2025' },
  { id: 'CR-005', farmer: 'Kavita Desai', farmId: 'F-50481', nft: 'NFT-2918-IJ', amount: '₹4,50,000', score: 755, crop: 'Onion', location: 'Nashik, MH', status: 'Pending', date: '21 Nov 2025' },
];

const statusConfig: Record<string, { color: string; icon: React.ElementType }> = {
  Pending: { color: 'text-yellow-700 bg-yellow-50', icon: Clock },
  Approved: { color: 'text-green-700 bg-green-50', icon: CheckCircle },
  'Under Review': { color: 'text-blue-700 bg-blue-50', icon: FileText },
  Rejected: { color: 'text-red-700 bg-red-50', icon: XCircle },
};

const BankCreditRequests = () => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filtered = requests.filter(r => {
    const matchSearch = r.farmer.toLowerCase().includes(search.toLowerCase()) || r.farmId.includes(search) || r.nft.includes(search);
    const matchFilter = filter === 'All' || r.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-gray-900 font-poppins">Credit Requests</h1>
        <p className="text-gray-500 text-sm mt-1">Review and process incoming farmer loan applications</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Requests', value: '5', color: 'text-gray-800' },
          { label: 'Pending', value: '2', color: 'text-yellow-600' },
          { label: 'Approved', value: '1', color: 'text-green-600' },
          { label: 'Rejected', value: '1', color: 'text-red-600' },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
            <p className={`text-3xl font-bold font-poppins ${s.color}`}>{s.value}</p>
            <p className="text-xs text-gray-500 mt-1">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Search & Filter */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="flex gap-3 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search farmer, ID, or NFT..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-green"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={16} className="text-gray-400" />
          {['All', 'Pending', 'Approved', 'Under Review', 'Rejected'].map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all ${filter === f ? 'bg-primary-green text-white border-primary-green' : 'bg-white text-gray-600 border-gray-200'}`}>
              {f}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Table */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {['Farmer', 'NFT ID', 'Amount', 'Score', 'Crop', 'Date', 'Status', 'Action'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((r, i) => {
                const S = statusConfig[r.status];
                return (
                  <motion.tr key={r.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-900">{r.farmer}</p>
                      <p className="text-xs text-gray-400">{r.farmId}</p>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-gray-600">{r.nft}</td>
                    <td className="px-4 py-3 font-semibold text-gray-800">{r.amount}</td>
                    <td className="px-4 py-3">
                      <span className={`font-bold ${r.score >= 750 ? 'text-green-600' : r.score >= 650 ? 'text-yellow-600' : 'text-red-600'}`}>{r.score}</span>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{r.crop}</td>
                    <td className="px-4 py-3 text-gray-400 text-xs">{r.date}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${S.color}`}>
                        <S.icon size={12} /> {r.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button className="text-xs text-primary-green font-semibold hover:underline">Review</button>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default BankCreditRequests;
