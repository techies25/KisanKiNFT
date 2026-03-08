import { motion } from 'framer-motion';
import { ShieldCheck, ExternalLink, CheckCircle, Clock } from 'lucide-react';
import { useState } from 'react';

const nfts = [
  { id: 'NFT-7829-AB', holder: 'Ramesh Kumar', farmId: 'F-10293', score: 785, grade: 'A-', location: 'Nashik, MH', mintDate: '12 Oct 2025', loanStatus: 'Pre-Approved', hash: '0x8fB2...3A9c' },
  { id: 'NFT-4531-CD', holder: 'Suresh Patil', farmId: 'F-20184', score: 710, grade: 'B+', location: 'Pune, MH', mintDate: '05 Sep 2025', loanStatus: 'Disbursed', hash: '0x1aD4...9F2b' },
  { id: 'NFT-9102-EF', holder: 'Anita Sharma', farmId: 'F-30271', score: 820, grade: 'A', location: 'Nagpur, MH', mintDate: '28 Aug 2025', loanStatus: 'Under Review', hash: '0xC3e8...4D1f' },
  { id: 'NFT-6347-GH', holder: 'Manoj Yadav', farmId: 'F-40392', score: 640, grade: 'C+', location: 'Aurangabad, MH', mintDate: '10 Jul 2025', loanStatus: 'Rejected', hash: '0x7Af1...8B3c' },
];

const loanStatusColor: Record<string, string> = {
  'Pre-Approved': 'bg-green-50 text-green-700',
  Disbursed: 'bg-blue-50 text-blue-700',
  'Under Review': 'bg-yellow-50 text-yellow-700',
  Rejected: 'bg-red-50 text-red-700',
};

const BankVerifiedNFTs = () => {
  const [selected, setSelected] = useState<(typeof nfts)[0] | null>(null);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-gray-900 font-poppins">Verified NFTs</h1>
        <p className="text-gray-500 text-sm mt-1">All blockchain-verified Soil Credit NFTs processed by your institution</p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-4">
        {nfts.map((nft, i) => (
          <motion.div
            key={nft.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => setSelected(selected?.id === nft.id ? null : nft)}
            className={`bg-white rounded-2xl shadow-sm border p-5 cursor-pointer transition-all hover:shadow-md ${selected?.id === nft.id ? 'border-primary-green ring-2 ring-primary-green ring-opacity-20' : 'border-gray-100'}`}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-xs text-gray-400 mb-1 uppercase tracking-widest">Soil Credit Identity</p>
                <p className="text-lg font-bold font-poppins text-gray-900">{nft.id}</p>
              </div>
              <div className={`px-2 py-1 rounded-full text-xs font-medium ${loanStatusColor[nft.loanStatus]}`}>
                {nft.loanStatus}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm mb-4">
              <div>
                <p className="text-xs text-gray-400">Holder</p>
                <p className="font-medium text-gray-800">{nft.holder}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Location</p>
                <p className="font-medium text-gray-800">{nft.location}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Credit Score</p>
                <p className={`text-lg font-bold ${nft.score >= 750 ? 'text-green-600' : nft.score >= 650 ? 'text-yellow-600' : 'text-red-600'}`}>{nft.score}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Soil Grade</p>
                <p className="text-lg font-bold text-gray-800">{nft.grade}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-50">
              <div className="flex items-center gap-1.5 text-xs text-gray-400">
                <ShieldCheck size={14} className="text-green-500" />
                <span className="font-mono">{nft.hash}</span>
              </div>
              <button className="text-xs text-primary-green hover:underline flex items-center gap-1">
                View on Chain <ExternalLink size={10} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Detail Panel */}
      {selected && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-sm border border-primary-green p-6">
          <h2 className="font-semibold text-gray-900 font-poppins mb-4 flex items-center gap-2">
            <CheckCircle className="text-green-500" size={20} /> NFT Detail — {selected.id}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Holder Name', value: selected.holder },
              { label: 'Farm ID', value: selected.farmId },
              { label: 'Mint Date', value: selected.mintDate },
              { label: 'Loan Status', value: selected.loanStatus },
              { label: 'Full Hash', value: selected.hash.replace('...', 'XXXX') },
              { label: 'Network', value: 'Polygon (MATIC)' },
              { label: 'Token Standard', value: 'ERC-721 (SBT)' },
              { label: 'Oracle Source', value: 'ICAR-Verified' },
            ].map(d => (
              <div key={d.label} className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-400 mb-1">{d.label}</p>
                <p className="text-sm font-semibold text-gray-800">{d.value}</p>
              </div>
            ))}
          </div>
          <div className="flex gap-3 mt-4">
            <button className="px-4 py-2 bg-primary-green text-white rounded-xl text-sm font-medium hover:bg-secondary-green transition-colors">
              Approve Loan
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors">
              Request More Info
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default BankVerifiedNFTs;
