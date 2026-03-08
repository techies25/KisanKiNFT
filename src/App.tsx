import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import FarmerDashboard from './pages/farmer/FarmerDashboard';
import FarmerSoilData from './pages/farmer/FarmerSoilData';
import FarmerNFTIdentity from './pages/farmer/FarmerNFTIdentity';
import FarmerLoanEligibility from './pages/farmer/FarmerLoanEligibility';
import FarmerNotifications from './pages/farmer/FarmerNotifications';
import BankDashboard from './pages/bank/BankDashboard';
import BankCreditRequests from './pages/bank/BankCreditRequests';
import BankVerifiedNFTs from './pages/bank/BankVerifiedNFTs';
import BankRiskAnalytics from './pages/bank/BankRiskAnalytics';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminRegionalAnalytics from './pages/admin/AdminRegionalAnalytics';
import AdminFraudAlerts from './pages/admin/AdminFraudAlerts';
import AdminSettings from './pages/admin/AdminSettings';
import DashboardLayout from './layouts/DashboardLayout';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        {/* Farmer Routes */}
        <Route path="/farmer/*" element={
          <DashboardLayout role="farmer">
            <Routes>
              <Route path="/" element={<FarmerDashboard />} />
              <Route path="/soil" element={<FarmerSoilData />} />
              <Route path="/nft" element={<FarmerNFTIdentity />} />
              <Route path="/loan" element={<FarmerLoanEligibility />} />
              <Route path="/notifications" element={<FarmerNotifications />} />
            </Routes>
          </DashboardLayout>
        } />

        {/* Bank Routes */}
        <Route path="/bank/*" element={
          <DashboardLayout role="bank">
            <Routes>
              <Route path="/" element={<BankDashboard />} />
              <Route path="/requests" element={<BankCreditRequests />} />
              <Route path="/nfts" element={<BankVerifiedNFTs />} />
              <Route path="/analytics" element={<BankRiskAnalytics />} />
            </Routes>
          </DashboardLayout>
        } />

        {/* Admin Routes */}
        <Route path="/admin/*" element={
          <DashboardLayout role="admin">
            <Routes>
              <Route path="/" element={<AdminDashboard />} />
              <Route path="/regional" element={<AdminRegionalAnalytics />} />
              <Route path="/alerts" element={<AdminFraudAlerts />} />
              <Route path="/settings" element={<AdminSettings />} />
            </Routes>
          </DashboardLayout>
        } />
      </Routes>
    </Router>
  );
}

export default App;
