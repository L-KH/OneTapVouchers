import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Wallet, 
  Plus, 
  BarChart3, 
  Settings, 
  Users, 
  DollarSign, 
  QrCode,
  CheckCircle,
  Clock,
  AlertTriangle,
  Zap,
  Shield,
  Eye,
  Download
} from 'lucide-react';
import ConnectWalletButton from '../components/ConnectWalletButton.jsx';
import BatchCreationForm from '../components/BatchCreationForm.jsx';
import BatchManagement from '../components/BatchManagement.jsx';

export default function DashboardPage({ account, setAccount }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [showBatchForm, setShowBatchForm] = useState(false);
  const [batches, setBatches] = useState([]);
  const [refreshBatches, setRefreshBatches] = useState(0);

  // Handle batch creation success
  const handleBatchCreated = (newBatch) => {
    console.log('New batch created:', newBatch);
    // Trigger refresh by incrementing counter
    setRefreshBatches(prev => prev + 1);
  };

  if (!account) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        {/* Header */}
        <section className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white py-16">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Voucher Dashboard</h1>
              <p className="text-xl text-indigo-100">Create, manage, and track your voucher programs</p>
            </motion.div>
          </div>
        </section>

        {/* Connect Wallet Prompt */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-6 flex justify-center">
            <motion.div 
              className="bg-white/90 backdrop-blur-sm rounded-3xl p-12 text-center shadow-2xl border border-white/50 max-w-2xl"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div 
                className="text-8xl mb-6"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🔐
              </motion.div>
              
              <h2 className="text-3xl font-bold mb-4 text-slate-800">Connect Your Wallet</h2>
              <p className="text-slate-600 mb-8 text-lg leading-relaxed">
                To access the dashboard and start creating voucher batches, please connect your Hedera wallet.
              </p>
              
              <div className="space-y-4 mb-8 text-left">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-emerald-600" />
                  </div>
                  <span className="text-slate-700">Create and manage voucher batches</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-blue-600" />
                  </div>
                  <span className="text-slate-700">Track redemption analytics</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <Shield className="w-5 h-5 text-purple-600" />
                  </div>
                  <span className="text-slate-700">Secure blockchain settlements</span>
                </div>
              </div>
              
              <ConnectWalletButton onConnect={setAccount} />
            </motion.div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
          >
            <div>
              <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
              <p className="text-indigo-100 text-lg">
                Connected: {account.slice(0, 6)}...{account.slice(-4)}
              </p>
            </div>
            
            <motion.button 
              className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-indigo-50 transition-all duration-200 shadow-lg"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowBatchForm(true)}
            >
              <Plus className="w-5 h-5" />
              Create New Batch
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="bg-white/70 backdrop-blur-sm border-b border-white/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap gap-1 py-4">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'batches', label: 'Manage Batches', icon: QrCode },
              { id: 'analytics', label: 'Analytics', icon: Eye },
              { id: 'settings', label: 'Settings', icon: Settings }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <motion.button
                  key={tab.id}
                  className={`px-6 py-3 rounded-lg font-medium text-sm transition-all duration-200 flex items-center gap-2 ${
                    activeTab === tab.id
                      ? 'bg-indigo-100 text-indigo-600 shadow-md'
                      : 'text-slate-600 hover:bg-white/50 hover:text-indigo-600'
                  }`}
                  onClick={() => setActiveTab(tab.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          {activeTab === 'overview' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-center py-20">
                <motion.div 
                  className="text-8xl mb-6"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  📊
                </motion.div>
                <h2 className="text-3xl font-bold mb-4 text-slate-800">Dashboard Overview</h2>
                <p className="text-slate-600 mb-8 text-lg">
                  Your batches and analytics will appear here after you create your first voucher batch.
                </p>
                <motion.button 
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 shadow-2xl flex items-center justify-center gap-2 mx-auto"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowBatchForm(true)}
                >
                  <Plus className="w-5 h-5" />
                  Create Your First Batch
                </motion.button>
              </div>
            </motion.div>
          )}

          {activeTab === 'batches' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <BatchManagement account={account} key={refreshBatches} />
            </motion.div>
          )}

          {activeTab === 'analytics' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center py-20"
            >
              <motion.div 
                className="text-8xl mb-6"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                📊
              </motion.div>
              <h2 className="text-3xl font-bold mb-4 text-slate-800">Analytics Dashboard</h2>
              <p className="text-slate-600 mb-8 text-lg">
                Detailed analytics and reporting features coming soon!
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                {[
                  { title: 'Redemption Tracking', desc: 'Real-time voucher usage analytics' },
                  { title: 'Geographic Distribution', desc: 'Map-based redemption visualization' },
                  { title: 'Impact Metrics', desc: 'Measure program effectiveness' }
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/50"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <h3 className="font-semibold text-slate-800 mb-2">{feature.title}</h3>
                    <p className="text-slate-600 text-sm">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center py-20"
            >
              <motion.div 
                className="text-8xl mb-6"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ⚙️
              </motion.div>
              <h2 className="text-3xl font-bold mb-4 text-slate-800">Settings</h2>
              <p className="text-slate-600 mb-8 text-lg">
                Configure your voucher program settings and preferences.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {[
                  { title: 'Account Settings', desc: 'Manage your profile and wallet connections' },
                  { title: 'Default Templates', desc: 'Set up voucher batch templates' },
                  { title: 'Notification Preferences', desc: 'Configure alerts and updates' },
                  { title: 'API Access', desc: 'Generate API keys for integrations' }
                ].map((setting, index) => (
                  <motion.div
                    key={index}
                    className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/50 hover:border-indigo-200 transition-all duration-300 cursor-pointer"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={{ scale: 1.02, y: -2 }}
                  >
                    <h3 className="font-semibold text-slate-800 mb-2">{setting.title}</h3>
                    <p className="text-slate-600 text-sm mb-4">{setting.desc}</p>
                    <div className="text-indigo-600 text-sm font-medium">Configure →</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Batch Creation Modal */}
      {showBatchForm && (
        <motion.div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowBatchForm(false)}
        >
          <motion.div
            className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800">Create New Voucher Batch</h2>
              <button 
                className="text-slate-400 hover:text-slate-600 text-2xl"
                onClick={() => setShowBatchForm(false)}
              >
                ×
              </button>
            </div>
            <BatchCreationForm 
              account={account} 
              onClose={() => setShowBatchForm(false)}
              onBatchCreated={handleBatchCreated}
            />
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
