import { motion } from 'framer-motion';
import { AlertTriangle, ShieldAlert, Clock, CheckCircle, XCircle } from 'lucide-react';

const alerts = [
  { id: 'FA-001', type: 'Duplicate NFT Attempt', farmer: 'Unknown (F-99921)', severity: 'Critical', time: '2 hours ago', status: 'Investigating', description: 'An attempt was detected to mint a duplicate NFT for Farm ID F-10293. Smart contract reverted the transaction.' },
  { id: 'FA-002', type: 'Soil Data Tampering', farmer: 'Ravi Borde (F-44112)', severity: 'High', time: '1 day ago', status: 'Resolved', description: 'Submitted soil test results did not match ICAR oracle data. Case flagged and NFT minting blocked pending re-verification.' },
  { id: 'FA-003', type: 'Multiple Applications', farmer: 'Dinesh Naik (F-38820)', severity: 'Medium', time: '3 days ago', status: 'Under Review', description: 'Farmer submitted loan applications to 4 banks simultaneously using the same NFT. Flagged for review.' },
  { id: 'FA-004', type: 'Expired Land Docs', farmer: 'Meena Kulkarni (F-21053)', severity: 'Low', time: '5 days ago', status: 'Resolved', description: 'Land registration certificate expired. NFT score downgraded until updated documents are submitted.' },
  { id: 'FA-005', type: 'Score Manipulation Attempt', farmer: 'Unknown IP', severity: 'Critical', time: '1 week ago', status: 'Blocked', description: 'A suspicious API call pattern was detected attempting to inflate soil pH readings. Access blocked, IP flagged.' },
];

const severityConfig: Record<string, { color: string; bg: string }> = {
  Critical: { color: 'text-red-700', bg: 'bg-red-50 border-red-200' },
  High: { color: 'text-orange-700', bg: 'bg-orange-50 border-orange-200' },
  Medium: { color: 'text-yellow-700', bg: 'bg-yellow-50 border-yellow-200' },
  Low: { color: 'text-blue-700', bg: 'bg-blue-50 border-blue-200' },
};

const statusIcon: Record<string, React.ElementType> = {
  Investigating: Clock,
  Resolved: CheckCircle,
  'Under Review': ShieldAlert,
  Blocked: XCircle,
};

const AdminFraudAlerts = () => {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-gray-900 font-poppins">Fraud Alerts</h1>
        <p className="text-gray-500 text-sm mt-1">AI-detected anomalies and security incidents on the platform</p>
      </motion.div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Active Alerts', value: '2', color: 'text-red-600', bg: 'bg-red-50' },
          { label: 'Resolved (30d)', value: '14', color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Under Review', value: '1', color: 'text-yellow-600', bg: 'bg-yellow-50' },
          { label: 'Blocked Attempts', value: '8', color: 'text-gray-700', bg: 'bg-gray-50' },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className={`rounded-2xl p-4 shadow-sm border ${s.bg}`}>
            <p className={`text-3xl font-bold font-poppins ${s.color}`}>{s.value}</p>
            <p className="text-xs text-gray-600 mt-1">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {alerts.map((alert, i) => {
          const cfg = severityConfig[alert.severity];
          const StatusIcon = statusIcon[alert.status];
          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`rounded-2xl border p-5 ${cfg.bg}`}
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <AlertTriangle className={cfg.color} size={18} />
                  <span className="font-semibold text-gray-900">{alert.type}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${cfg.color} bg-white border`}>{alert.severity}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                  <StatusIcon size={14} />
                  {alert.status}
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-2">{alert.description}</p>
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span>Farmer: <strong className="text-gray-600">{alert.farmer}</strong></span>
                <div className="flex items-center gap-1"><Clock size={12} /> {alert.time}</div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default AdminFraudAlerts;
