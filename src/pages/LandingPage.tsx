
import { motion } from 'framer-motion';
import { Leaf, Award, ShieldCheck, ArrowRight, BarChart } from 'lucide-react';
import { Link } from 'react-router-dom';

const MotionLink = motion(Link);

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-light overflow-hidden font-roboto">
      
      {/* Navigation */}
      <nav className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-50">
        <div className="flex items-center text-2xl font-bold font-poppins text-gray-900">
          <Leaf className="text-primary-green mr-2" size={28} />
          KisanKi<span className="text-accent-yellow">NFT</span>
        </div>
        <div className="hidden md:flex space-x-8 text-sm font-medium">
          <a href="#how" className="text-gray-600 hover:text-primary-green transition-colors">How it Works</a>
          <a href="#benefits" className="text-gray-600 hover:text-primary-green transition-colors">Benefits</a>
          <a href="#contact" className="text-gray-600 hover:text-primary-green transition-colors">Contact</a>
        </div>
        <div className="flex space-x-4">
          <MotionLink
            to="/farmer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-sm font-medium text-primary-green border border-primary-green px-4 py-2 rounded-full hover:bg-green-50 transition-colors inline-block"
          >
            Farmer Login
          </MotionLink>
          <MotionLink
            to="/bank"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-sm font-medium bg-primary-green text-white px-4 py-2 rounded-full hover:bg-secondary-green transition-colors shadow-md inline-block"
          >
            Bank Portal
          </MotionLink>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col lg:flex-row items-center">
        
        {/* Left Content */}
        <div className="w-full lg:w-1/2 pr-0 lg:pr-12 text-center lg:text-left z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-primary-green text-sm font-semibold mb-6">
              <span className="flex h-2 w-2 rounded-full bg-primary-green mr-2 animate-pulse"></span>
              Live on Polygon Network
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 tracking-tight font-poppins leading-tight mb-6">
              Turn Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-green to-secondary-green">Soil Data</span> Into <br />
              <span className="text-accent-yellow">Credit</span>
            </h1>
            
            <p className="mt-4 text-xl text-gray-600 mb-10 max-w-2xl mx-auto lg:mx-0">
              We mint your verified soil health into an immutable blockchain NFT. Empowering Indian farmers with instant, paperless agricultural loans from top banks.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-8">
              <MotionLink
                to="/farmer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto px-8 py-4 bg-primary-green text-white font-semibold rounded-xl shadow-lg shadow-green-200 hover:bg-secondary-green transition-all flex items-center justify-center"
              >
                Register as Farmer <ArrowRight className="ml-2" size={20} />
              </MotionLink>
              <MotionLink
                to="/admin"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto px-8 py-4 bg-white border-2 border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-all flex items-center justify-center"
              >
                View Admin Dashboard
              </MotionLink>
            </div>
          </motion.div>
        </div>

        {/* Right Visual / App Preview */}
        <div className="w-full lg:w-1/2 mt-16 lg:mt-0 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative w-full max-w-md mx-auto"
          >
            {/* Decorative background blur */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-green-200 to-yellow-100 rounded-full blur-3xl opacity-50 -z-10"></div>
            
            {/* Floating NFT Card */}
            <motion.div animate={{ y: [0, -15, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="relative z-20">
              <div className="bg-white p-6 rounded-3xl shadow-2xl border border-gray-100 transform rotate-3">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Soil Credit NFT</span>
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white p-1">
                    <ShieldCheck size={16} />
                  </div>
                </div>
                
                <div className="h-40 rounded-xl bg-gradient-to-br from-primary-green via-secondary-green to-accent-yellow mb-6 overflow-hidden relative group">
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="text-3xl font-bold font-poppins">785</p>
                    <p className="text-sm opacity-80">Excellent Score</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-500 text-sm">Farm ID</span>
                    <span className="font-semibold text-gray-900">F-10293</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500 text-sm">Land Size</span>
                    <span className="font-semibold text-gray-900">4.5 Acres</span>
                  </div>
                  <div className="pt-3 border-t border-gray-100 mt-2">
                    <div className="bg-gray-50 p-2 rounded text-xs font-mono text-gray-400 break-all text-center">
                      0x8fB2...3A9c
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Floating Elements */}
            <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 3, delay: 1, repeat: Infinity, ease: "easeInOut" }} className="absolute -left-12 top-10 bg-white p-4 rounded-xl shadow-xl border border-gray-100 flex items-center z-30">
              <div className="h-10 w-10 rounded-full bg-green-100 text-primary-green flex items-center justify-center mr-3">
                <Award size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-500">Loan Status</p>
                <p className="font-bold text-gray-900 text-sm">Pre-Approved</p>
              </div>
            </motion.div>

            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3.5, delay: 0.5, repeat: Infinity, ease: "easeInOut" }} className="absolute -right-8 bottom-20 bg-white p-4 rounded-xl shadow-xl border border-gray-100 flex items-center z-30">
              <div className="h-10 w-10 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center mr-3">
                <BarChart size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-500">Processing Time</p>
                <p className="font-bold text-gray-900 text-sm">~ 60 Seconds</p>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="bg-white border-y border-gray-200 py-16 mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <p className="text-5xl font-extrabold font-poppins text-primary-green">187M+</p>
              <p className="mt-2 text-lg font-medium text-gray-500">Farmers in India</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <p className="text-5xl font-extrabold font-poppins text-accent-yellow">₹10T</p>
              <p className="mt-2 text-lg font-medium text-gray-500">Agricultural Credit Gap</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>
              <p className="text-5xl font-extrabold font-poppins text-secondary-green">100%</p>
              <p className="mt-2 text-lg font-medium text-gray-500">Immutable Records</p>
            </motion.div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default LandingPage;
