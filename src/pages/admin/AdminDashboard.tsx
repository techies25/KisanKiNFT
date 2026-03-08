
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { Users, Shield, Briefcase, Activity } from 'lucide-react';
import StatCard from '../../components/StatCard';
import { SYSTEM_METRICS, TREND_DATA } from '../../data/mockData';

const AdminDashboard = () => {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold font-poppins text-gray-900">System Hub</h1>
          <p className="text-sm text-gray-500">Real-time KisanKiNFT Platform Metrics</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium flex items-center shadow-sm">
          <div className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></div>
          Platform Operational
        </div>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Registered Farmers" 
          value={SYSTEM_METRICS.totalFarmers} 
          icon={<Users size={24} />} 
          trend={{ value: '+12.5%', isPositive: true }}
          subtitle="vs last month"
        />
        <StatCard 
          title="NFTs Minted" 
          value={SYSTEM_METRICS.nftsMinted} 
          icon={<Shield size={24} />} 
          trend={{ value: '+8.2%', isPositive: true }}
          subtitle="vs last month"
        />
        <StatCard 
          title="Active Loan Value" 
          value={SYSTEM_METRICS.activeLoans} 
          icon={<Briefcase size={24} />} 
          trend={{ value: '+2.1%', isPositive: true }}
          subtitle="Disbursed digitally"
        />
        <StatCard 
          title="System Default Rate" 
          value={SYSTEM_METRICS.defaultRate} 
          icon={<Activity size={24} />} 
          trend={{ value: '-0.3%', isPositive: true }}
          subtitle="Historically lowest"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        
        {/* Approvals Trend Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold font-poppins text-gray-900 mb-6">Loan Requests vs Approvals (6 Months)</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={TREND_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorApprovals" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2E7D32" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#2E7D32" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F9A825" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#F9A825" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                <RechartsTooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend iconType="circle" />
                <Area type="monotone" dataKey="requests" name="Total Requests" stroke="#F9A825" strokeWidth={3} fillOpacity={1} fill="url(#colorRequests)" />
                <Area type="monotone" dataKey="approvals" name="Approved Loans" stroke="#2E7D32" strokeWidth={3} fillOpacity={1} fill="url(#colorApprovals)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Regional Distribution Mock */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold font-poppins text-gray-900 mb-6">Farmer Distribution by Zone</h3>
          <div className="h-80 w-full relative">
             <ResponsiveContainer width="100%" height="100%">
                <BarChart data={[
                  { zone: 'North', farmers: 45000, value: 1.2 },
                  { zone: 'West', farmers: 68000, value: 1.8 },
                  { zone: 'South', farmers: 51000, value: 1.5 },
                  { zone: 'East', farmers: 23000, value: 0.6 }
                ]} margin={{ top: 10, right: 30, left: 0, bottom: 0 }} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#F3F4F6" />
                  <XAxis type="number" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis dataKey="zone" type="category" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                  <RechartsTooltip 
                    cursor={{fill: 'transparent'}}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="farmers" name="Registered Farmers" fill="#4CAF50" radius={[0, 4, 4, 0]} barSize={30} />
                </BarChart>
             </ResponsiveContainer>
          </div>
        </div>
      </div>

    </div>
  );
};

export default AdminDashboard;
