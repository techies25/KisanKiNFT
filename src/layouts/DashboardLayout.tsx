import React from 'react';
import { Link } from 'react-router-dom';
import { Home, FileText, Fingerprint, Bell, Menu, X, CheckSquare, BarChart, Settings, Activity } from 'lucide-react';

interface DashboardLayoutProps {
  children: React.ReactNode;
  role: 'farmer' | 'bank' | 'admin';
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, role }) => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  
  const getNavItems = () => {
    switch(role) {
      case 'farmer':
        return [
          { name: 'Overview', icon: Home, path: '/farmer' },
          { name: 'My Soil Data', icon: Activity, path: '/farmer/soil' },
          { name: 'My NFT Identity', icon: FileText, path: '/farmer/nft' },
          { name: 'Loan Eligibility', icon: CheckSquare, path: '/farmer/loan' },
          { name: 'Notifications', icon: Bell, path: '/farmer/notifications' },
        ];
      case 'bank':
        return [
          { name: 'Verify Farmer', icon: CheckSquare, path: '/bank' },
          { name: 'Credit Requests', icon: FileText, path: '/bank/requests' },
          { name: 'Verified NFTs', icon: Fingerprint, path: '/bank/nfts' },
          { name: 'Risk Analytics', icon: BarChart, path: '/bank/analytics' },
        ];
      case 'admin':
        return [
          { name: 'System Hub', icon: Activity, path: '/admin' },
          { name: 'Regional Analytics', icon: BarChart, path: '/admin/regional' },
          { name: 'Fraud Alerts', icon: Bell, path: '/admin/alerts' },
          { name: 'Settings', icon: Settings, path: '/admin/settings' },
        ];
      default: return [];
    }
  };

  const navItems = getNavItems();

  return (
    <div className="min-h-screen bg-light flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden" 
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-30 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:inset-auto md:flex md:flex-col ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between h-16 px-6 bg-primary-green text-white">
          <Link to="/" className="text-xl font-bold font-poppins flex items-center">
            KisanKi<span className="text-accent-yellow">NFT</span>
          </Link>
          <button className="md:hidden" onClick={() => setSidebarOpen(false)}>
            <X size={24} />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto pt-4 pb-4">
          <nav className="mt-2 px-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon || React.Fragment;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className="group flex items-center px-2 py-3 text-sm font-medium rounded-md text-gray-700 hover:text-primary-green hover:bg-gray-50 transition-colors"
                >
                  <Icon className="mr-3 flex-shrink-0 h-5 w-5 text-gray-400 group-hover:text-primary-green" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 lg:px-8">
          <button 
            className="md:hidden text-gray-500 hover:text-gray-700 focus:outline-none"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={24} />
          </button>
          
          <div className="flex-1 md:flex-none"></div>
          
          <div className="flex items-center space-x-4">
            <button className="text-gray-400 hover:text-gray-500">
              <span className="sr-only">Notifications</span>
              <Bell size={20} />
            </button>
            <div className="relative">
              <div className="h-8 w-8 rounded-full bg-primary-green flex items-center justify-center text-white font-bold font-poppins">
                {role.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-light p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
