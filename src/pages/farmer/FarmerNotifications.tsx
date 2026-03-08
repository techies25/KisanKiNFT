import { motion } from 'framer-motion';
import { Bell, CheckCircle, Building, Leaf, Clock, AlertTriangle } from 'lucide-react';

const notifications = [
  {
    id: 1, type: 'bank', icon: Building, color: 'text-green-600', bg: 'bg-green-50',
    title: 'Loan Pre-Approved!',
    message: 'SBI has pre-approved your Kisan Credit Card application for ₹5 Lakhs at 7.0% p.a.',
    time: '2 hours ago', read: false,
  },
  {
    id: 2, type: 'nft', icon: CheckCircle, color: 'text-purple-600', bg: 'bg-purple-50',
    title: 'NFT Verification Complete',
    message: 'Punjab National Bank has verified your Soil Credit NFT (NFT-7829-AB). Risk assessment: Low.',
    time: '1 day ago', read: false,
  },
  {
    id: 3, type: 'soil', icon: Leaf, color: 'text-blue-600', bg: 'bg-blue-50',
    title: 'Soil Test Reminder',
    message: 'Your last soil test was 3 months ago. Request a new test to keep your credit score updated.',
    time: '3 days ago', read: true,
  },
  {
    id: 4, type: 'alert', icon: AlertTriangle, color: 'text-yellow-600', bg: 'bg-yellow-50',
    title: 'Low Phosphorus Detected',
    message: 'Your latest soil report shows Phosphorus levels below the ideal range. Consider adding fertilizer.',
    time: '3 days ago', read: true,
  },
  {
    id: 5, type: 'nft', icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50',
    title: 'Credit Score Updated',
    message: 'Your credit score has been updated to 785 (+15 points from last cycle).',
    time: '1 week ago', read: true,
  },
  {
    id: 6, type: 'bank', icon: Building, color: 'text-indigo-600', bg: 'bg-indigo-50',
    title: 'New Loan Product Available',
    message: 'NABARD has listed a new Farm Development Loan. You are 74% eligible based on your NFT profile.',
    time: '2 weeks ago', read: true,
  },
];

const FarmerNotifications = () => {
  const unread = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 font-poppins">Notifications</h1>
          <p className="text-gray-500 text-sm mt-1">{unread} unread notifications</p>
        </div>
        <button className="text-sm text-primary-green font-medium hover:underline">Mark all as read</button>
      </motion.div>

      {/* Unread Badge */}
      {unread > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 p-3 bg-green-50 rounded-xl border border-green-100">
          <Bell className="text-green-600" size={16} />
          <span className="text-sm text-green-700 font-medium">You have {unread} new notifications</span>
        </motion.div>
      )}

      {/* Notification List */}
      <div className="space-y-3">
        {notifications.map((notif, i) => (
          <motion.div
            key={notif.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.07 }}
            className={`bg-white rounded-2xl shadow-sm border p-5 transition-all ${!notif.read ? 'border-green-200 shadow-green-50' : 'border-gray-100'}`}
          >
            <div className="flex gap-4">
              <div className={`flex-shrink-0 h-10 w-10 rounded-xl flex items-center justify-center ${notif.bg}`}>
                <notif.icon className={notif.color} size={20} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <p className={`text-sm font-semibold ${!notif.read ? 'text-gray-900' : 'text-gray-700'}`}>{notif.title}</p>
                  {!notif.read && <span className="flex-shrink-0 h-2 w-2 rounded-full bg-green-500 mt-1.5 ml-2" />}
                </div>
                <p className="text-sm text-gray-500 mt-1">{notif.message}</p>
                <div className="flex items-center gap-1 text-xs text-gray-400 mt-2">
                  <Clock size={12} />
                  {notif.time}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FarmerNotifications;
