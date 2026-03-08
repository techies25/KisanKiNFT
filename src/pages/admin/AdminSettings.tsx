import { motion } from 'framer-motion';
import { Settings, Bell, Shield, Database, Globe, Save } from 'lucide-react';
import { useState } from 'react';

const AdminSettings = () => {
  const [saved, setSaved] = useState(false);
  const [settings, setSettings] = useState({
    notifications: true,
    fraudAlerts: true,
    autoApprove: false,
    dataRetention: '12',
    minCreditScore: '650',
    polygonRpc: 'https://polygon-rpc.com',
    oracleSource: 'ICAR',
    maxLoanAuto: '500000',
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const toggle = (key: keyof typeof settings) => setSettings(s => ({ ...s, [key]: !s[key] }));

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-gray-900 font-poppins">System Settings</h1>
        <p className="text-gray-500 text-sm mt-1">Configure platform parameters and integrations</p>
      </motion.div>

      {/* Notification Settings */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Bell className="text-primary-green" size={18} />
          <h2 className="font-semibold text-gray-900 font-poppins">Notifications</h2>
        </div>
        <div className="space-y-4">
          {[
            { key: 'notifications', label: 'Email Notifications', desc: 'Receive summary emails for new loan applications' },
            { key: 'fraudAlerts', label: 'Fraud Alert Notifications', desc: 'Get instant alerts when suspicious activity is detected' },
            { key: 'autoApprove', label: 'Auto-Approve Low-Risk Loans', desc: 'Automatically approve loans with score >800 and default risk <1%' },
          ].map(s => (
            <div key={s.key} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <div>
                <p className="text-sm font-medium text-gray-800">{s.label}</p>
                <p className="text-xs text-gray-400 mt-0.5">{s.desc}</p>
              </div>
              <button
                onClick={() => toggle(s.key as keyof typeof settings)}
                className={`relative w-12 h-6 rounded-full transition-colors ${settings[s.key as keyof typeof settings] ? 'bg-primary-green' : 'bg-gray-200'}`}
              >
                <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${settings[s.key as keyof typeof settings] ? 'translate-x-7' : 'translate-x-1'}`} />
              </button>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Loan Thresholds */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="text-primary-green" size={18} />
          <h2 className="font-semibold text-gray-900 font-poppins">Loan Policy</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Minimum Credit Score</label>
            <input type="number" value={settings.minCreditScore} onChange={e => setSettings(s => ({ ...s, minCreditScore: e.target.value }))}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-green" />
            <p className="text-xs text-gray-400 mt-1">Farmers below this score will not be eligible</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Max Auto-Approval Loan (₹)</label>
            <input type="number" value={settings.maxLoanAuto} onChange={e => setSettings(s => ({ ...s, maxLoanAuto: e.target.value }))}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-green" />
            <p className="text-xs text-gray-400 mt-1">Loans above this amount require manual review</p>
          </div>
        </div>
      </motion.div>

      {/* Blockchain Config */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Globe className="text-primary-green" size={18} />
          <h2 className="font-semibold text-gray-900 font-poppins">Blockchain Configuration</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Polygon RPC URL</label>
            <input type="text" value={settings.polygonRpc} onChange={e => setSettings(s => ({ ...s, polygonRpc: e.target.value }))}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary-green" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Soil Data Oracle</label>
            <select value={settings.oracleSource} onChange={e => setSettings(s => ({ ...s, oracleSource: e.target.value }))}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-green">
              <option>ICAR</option>
              <option>Chainlink Agri Oracle</option>
              <option>Custom API</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Data Retention (Months)</label>
            <input type="number" value={settings.dataRetention} onChange={e => setSettings(s => ({ ...s, dataRetention: e.target.value }))}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-green" />
          </div>
        </div>
      </motion.div>

      {/* Save Button */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="flex justify-end">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSave}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white transition-all ${saved ? 'bg-green-500' : 'bg-primary-green hover:bg-secondary-green'}`}
        >
          <Save size={16} />
          {saved ? 'Saved!' : 'Save Settings'}
        </motion.button>
      </motion.div>
    </div>
  );
};

export default AdminSettings;
