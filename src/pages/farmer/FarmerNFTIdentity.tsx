import { motion } from 'framer-motion';
import { ShieldCheck, ExternalLink, Copy, CheckCircle, Clock, Layers } from 'lucide-react';
import { useState } from 'react';

const txHistory = [
  { type: 'NFT Minted', hash: '0x8fB2...3A9c', date: '12 Oct 2025', status: 'Confirmed' },
  { type: 'Credit Score Updated', hash: '0x1aD4...9F2b', date: '15 Nov 2025', status: 'Confirmed' },
  { type: 'Bank Verification', hash: '0xC3e8...4D1f', date: '20 Nov 2025', status: 'Confirmed' },
  { type: 'Loan Pre-Approval', hash: '0x7Af1...8B3c', date: '25 Nov 2025', status: 'Pending' },
];

const FarmerNFTIdentity = () => {
  const [copied, setCopied] = useState(false);
  const fullHash = '0x8fB23A9c1aD49F2b7Af18B3cC3e84D1f';

  const handleCopy = () => {
    navigator.clipboard.writeText(fullHash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-gray-900 font-poppins">My NFT Identity</h1>
        <p className="text-gray-500 text-sm mt-1">Your blockchain-backed agricultural credit certificate</p>
      </motion.div>

      {/* NFT Card */}
      <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}>
        <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-[#2E7D32] via-[#388E3C] to-[#F9A825] p-8 text-white">
          <div className="absolute top-0 right-0 w-48 h-48 bg-white opacity-5 rounded-full -translate-y-12 translate-x-12" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white opacity-5 rounded-full translate-y-8 -translate-x-8" />

          <div className="flex justify-between items-start mb-8">
            <div>
              <p className="text-xs uppercase tracking-widest opacity-70 mb-1">Soil Credit Identity</p>
              <p className="text-3xl font-bold font-poppins">NFT-7829-AB</p>
            </div>
            <div className="bg-white bg-opacity-20 p-2 rounded-xl">
              <ShieldCheck size={28} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-8">
            <div>
              <p className="text-xs opacity-70">Holder</p>
              <p className="font-semibold">Ramesh Kumar</p>
            </div>
            <div>
              <p className="text-xs opacity-70">Farm ID</p>
              <p className="font-semibold">F-10293</p>
            </div>
            <div>
              <p className="text-xs opacity-70">Credit Score</p>
              <p className="font-semibold text-2xl text-yellow-300">785</p>
            </div>
            <div>
              <p className="text-xs opacity-70">Soil Grade</p>
              <p className="font-semibold text-2xl">A-</p>
            </div>
            <div>
              <p className="text-xs opacity-70">Land Size</p>
              <p className="font-semibold">4.5 Acres</p>
            </div>
            <div>
              <p className="text-xs opacity-70">Mint Date</p>
              <p className="font-semibold">12 Oct 2025</p>
            </div>
          </div>

          <div className="bg-black bg-opacity-20 rounded-xl p-3 flex items-center justify-between">
            <span className="font-mono text-xs opacity-80 truncate">{fullHash}</span>
            <button onClick={handleCopy} className="ml-3 text-white opacity-70 hover:opacity-100 transition-opacity flex-shrink-0">
              {copied ? <CheckCircle size={16} /> : <Copy size={16} />}
            </button>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-green-300 animate-pulse" />
            <span className="text-xs opacity-80">Live on Polygon Network</span>
          </div>
        </div>
      </motion.div>

      {/* NFT Properties */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 className="font-semibold text-gray-900 font-poppins mb-4">On-Chain Properties</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { label: 'Token Standard', value: 'ERC-721' },
            { label: 'Blockchain', value: 'Polygon (MATIC)' },
            { label: 'Contract', value: '0xKKN...FT01' },
            { label: 'Token ID', value: '#7829' },
            { label: 'Metadata', value: 'IPFS Pinned' },
            { label: 'Transferable', value: 'No (SBT)' },
          ].map(prop => (
            <div key={prop.label} className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-400 mb-1">{prop.label}</p>
              <p className="text-sm font-semibold text-gray-800">{prop.value}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Transaction History */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-semibold text-gray-900 font-poppins">Transaction History</h2>
          <Layers size={18} className="text-gray-400" />
        </div>
        <div className="space-y-3">
          {txHistory.map((tx) => (
            <div key={tx.hash} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className={`h-8 w-8 rounded-full flex items-center justify-center ${tx.status === 'Confirmed' ? 'bg-green-100' : 'bg-yellow-100'}`}>
                  {tx.status === 'Confirmed' ? <CheckCircle className="text-green-600" size={16} /> : <Clock className="text-yellow-600" size={16} />}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">{tx.type}</p>
                  <p className="text-xs text-gray-400 font-mono">{tx.hash}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">{tx.date}</p>
                <button className="text-xs text-primary-green hover:underline flex items-center gap-1 mt-0.5">
                  View <ExternalLink size={10} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default FarmerNFTIdentity;
