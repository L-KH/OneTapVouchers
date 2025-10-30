import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Wallet, Home, Play, BarChart3, ArrowDownToLine } from 'lucide-react';
import { Toaster } from 'react-hot-toast';
import HomePage from './pages/HomePage.jsx';
import HowItWorksPage from './pages/HowItWorksPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import DemoPage from './pages/DemoPage.jsx';
import RedeemPage from './pages/RedeemPage.jsx';
import ConnectWalletButton from './components/ConnectWalletButton.jsx';
import { getAccount } from './lib/ethers.js';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [account, setAccount] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Parse URL hash for routing
    const hash = window.location.hash.slice(1) || '/';
    if (hash === '/') setCurrentView('home');
    else if (hash === '/how-it-works') setCurrentView('how-it-works');
    else if (hash === '/dashboard') setCurrentView('dashboard');
    else if (hash === '/demo') setCurrentView('demo');
    else if (hash === '/redeem') setCurrentView('redeem');
    
    // Check wallet connection
    getAccount().then(setAccount);
    
    // Listen for hash changes
    const handleHashChange = () => {
      const newHash = window.location.hash.slice(1) || '/';
      if (newHash === '/') setCurrentView('home');
      else if (newHash === '/how-it-works') setCurrentView('how-it-works');
      else if (newHash === '/dashboard') setCurrentView('dashboard');
      else if (newHash === '/demo') setCurrentView('demo');
      else if (newHash === '/redeem') setCurrentView('redeem');
      setMobileMenuOpen(false);
    };
    
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (view) => {
    setCurrentView(view);
    window.location.hash = view === 'home' ? '' : `#/${view}`;
    setMobileMenuOpen(false);
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'how-it-works', label: 'How It Works', icon: Play },
    { id: 'demo', label: 'Demo', icon: BarChart3 },
    { id: 'dashboard', label: 'Dashboard', icon: Wallet },
    { id: 'redeem', label: 'Redeem', icon: ArrowDownToLine }
  ];

  // Route-specific renders
  if (currentView === 'redeem') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <RedeemPage />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            duration: 5000,
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
      {/* Enhanced Header */}
      <motion.header 
        className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white sticky top-0 z-50 shadow-lg shadow-indigo-500/25 backdrop-blur-sm border-b border-white/20"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="flex justify-between items-center py-4 px-6 max-w-7xl mx-auto">
          <motion.div 
            className="cursor-pointer transition-all duration-300 hover:scale-105"
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate('home')}
          >
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-1 bg-gradient-to-r from-yellow-300 via-yellow-200 to-yellow-100 bg-clip-text text-transparent">
              OneTap Vouchers
            </h1>
            <p className="text-indigo-100 text-sm font-medium">Blockchain-Powered Impact</p>
          </motion.div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <motion.button
                  key={item.id}
                  className={`px-4 py-2 rounded-lg font-medium text-sm border border-transparent hover:bg-white/10 hover:border-white/20 hover:shadow-lg hover:shadow-white/10 transition-all duration-200 flex items-center gap-2 ${
                    currentView === item.id 
                      ? 'bg-white/20 text-white border-white/30 shadow-lg shadow-white/10' 
                      : 'text-white/90 hover:text-white'
                  }`}
                  onClick={() => navigate(item.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  {item.label}
                </motion.button>
              );
            })}
          </nav>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <motion.button
              className="p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              whileTap={{ scale: 0.95 }}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
          
          {/* Desktop Wallet Button */}
          <div className="hidden md:block">
            <ConnectWalletButton onConnect={setAccount} />
          </div>
        </div>
        
        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              className="md:hidden bg-white/10 backdrop-blur-sm border-t border-white/20 mt-4"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-6 py-4 space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.button
                      key={item.id}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center gap-3 ${
                        currentView === item.id 
                          ? 'bg-white/20 text-white' 
                          : 'text-white/90 hover:bg-white/10 hover:text-white'
                      }`}
                      onClick={() => navigate(item.id)}
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Icon className="w-5 h-5" />
                      {item.label}
                    </motion.button>
                  );
                })}
                
                <div className="pt-4 border-t border-white/20">
                  <ConnectWalletButton onConnect={setAccount} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Main Content with Page Transitions */}
      <main className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            {currentView === 'home' && <HomePage />}
            {currentView === 'how-it-works' && <HowItWorksPage />}
            {currentView === 'demo' && <DemoPage account={account} setAccount={setAccount} />}
            {currentView === 'dashboard' && <DashboardPage account={account} setAccount={setAccount} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Enhanced Footer */}
      <motion.footer 
        className="bg-slate-900 text-slate-300 py-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-white font-bold mb-4">OneTap Vouchers</h4>
            <p className="mb-4">
              Revolutionizing aid distribution with blockchain technology. 
              Built for impact, designed for scale.
            </p>
            <div className="flex items-center gap-2 text-emerald-400">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-sm">Built with ❤️ on Hedera</span>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-white font-bold mb-4">Product</h4>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button 
                    onClick={() => navigate(item.id)}
                    className="text-slate-400 hover:text-white transition-colors duration-200 text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-white font-bold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a 
                  href="https://hedera.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors duration-200"
                >
                  About Hedera
                </a>
              </li>
              <li>
                <a 
                  href="https://portal.hedera.com/faucet/?network=testnet" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors duration-200"
                >
                  Testnet Faucet
                </a>
              </li>
              <li>
                <a 
                  href="https://hashscan.io/testnet" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors duration-200"
                >
                  HashScan Explorer
                </a>
              </li>
              <li>
                <a 
                  href="https://docs.hedera.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors duration-200"
                >
                  Documentation
                </a>
              </li>
            </ul>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <h4 className="text-white font-bold mb-4">Network Status</h4>
            <div className="space-y-4">
              <motion.div 
                className="flex items-center gap-3 bg-emerald-500/10 p-3 rounded-lg border border-emerald-500/20"
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
                <div>
                  <div className="text-white font-semibold">Hedera Testnet</div>
                  <div className="text-emerald-400 text-sm">Online & Ready</div>
                </div>
              </motion.div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Transaction Cost</span>
                  <span className="text-emerald-400 font-semibold">~$0.0001</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Finality</span>
                  <span className="text-emerald-400 font-semibold">3-5 seconds</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">TPS</span>
                  <span className="text-emerald-400 font-semibold">10,000+</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        
        <motion.div 
          className="border-t border-slate-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-400 max-w-6xl mx-auto px-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <div className="text-center md:text-left">
            <p>© 2024 OneTap Vouchers. Built for global impact.</p>
          </div>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <span className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs font-semibold">
              🏆 Hackathon Project
            </span>
            <span className="text-slate-500">•</span>
            <span className="px-2 py-1 bg-green-500/20 text-green-300 rounded-full text-xs font-semibold">
              🌱 Carbon Negative
            </span>
            <span className="text-slate-500">•</span>
            <span className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-semibold">
              🔓 Open Source
            </span>
          </div>
        </motion.div>
      </motion.footer>
    </div>
  );
}

export default App;
