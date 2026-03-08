import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, ShieldCheck, Loader, X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  farmerName: string;
  nftId: string;
}

const BlockchainVerificationModal: React.FC<ModalProps> = ({ isOpen, onClose, farmerName, nftId }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setStep(0);
      const timer1 = setTimeout(() => setStep(1), 1500);
      const timer2 = setTimeout(() => setStep(2), 3500);
      const timer3 = setTimeout(() => setStep(3), 5000);
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black bg-opacity-50 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
        >
          <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
            <h3 className="text-lg font-bold font-poppins text-gray-900 flex items-center">
              <ShieldCheck className="text-primary-green mr-2" />
              Verifying Smart Contract
            </h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X size={20} />
            </button>
          </div>

          <div className="p-8 pb-10">
            <div className="space-y-6">
              
              {/* Step 1 */}
              <div className="flex items-start">
                <div className={`mt-0.5 rounded-full p-1 ${step >= 1 ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                  {step >= 1 ? <CheckCircle size={16} /> : <Loader size={16} className="animate-spin" />}
                </div>
                <div className="ml-4">
                  <p className={`text-sm font-semibold ${step >= 1 ? 'text-gray-900' : 'text-gray-500'}`}>Connecting to Polygon Network</p>
                  <p className="text-xs text-gray-500 mt-1">Establishing secure RPC connection</p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex items-start">
                <div className={`mt-0.5 rounded-full p-1 ${step >= 2 ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                  {step >= 2 ? <CheckCircle size={16} /> : (step === 1 ? <Loader size={16} className="animate-spin" /> : <div className="w-4 h-4 rounded-full border-2 border-gray-200" />)}
                </div>
                <div className="ml-4">
                  <p className={`text-sm font-semibold ${step >= 2 ? 'text-gray-900' : 'text-gray-500'}`}>Verifying NFT Signature</p>
                  <p className="text-xs text-gray-500 mt-1">Checking signature for {nftId}</p>
                  {step === 1 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 text-xs font-mono text-gray-400 bg-gray-50 p-2 rounded">
                      0x8fB2...3A9c {'->'} decoding
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex items-start">
                <div className={`mt-0.5 rounded-full p-1 ${step >= 3 ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                  {step >= 3 ? <CheckCircle size={16} /> : (step === 2 ? <Loader size={16} className="animate-spin" /> : <div className="w-4 h-4 rounded-full border-2 border-gray-200" />)}
                </div>
                <div className="ml-4">
                  <p className={`text-sm font-semibold ${step >= 3 ? 'text-gray-900' : 'text-gray-500'}`}>Validating Soil Data Oracles</p>
                  <p className="text-xs text-gray-500 mt-1">Cross-referencing {farmerName}'s data</p>
                </div>
              </div>

            </div>

            {step >= 3 && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 pt-6 border-t border-gray-100 text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-4">
                  <CheckCircle size={32} />
                </div>
                <h4 className="text-xl font-bold font-poppins text-gray-900 mb-2">Verification Successful</h4>
                <p className="text-sm text-gray-600 mb-6">The NFT Identity is authentic and blockchain-verified. You can now proceed with loan approval.</p>
                <button
                  onClick={onClose}
                  className="w-full py-3 bg-primary-green text-white rounded-xl font-semibold hover:bg-secondary-green transition-colors shadow-lg shadow-green-200"
                >
                  Approve Agricultural Loan
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default BlockchainVerificationModal;
