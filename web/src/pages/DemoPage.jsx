import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Play, 
  Smartphone, 
  Zap, 
  Shield, 
  Globe2, 
  CheckCircle, 
  ArrowRight, 
  QrCode,
  Wallet,
  CreditCard,
  Timer,
  Users
} from 'lucide-react';
import ConnectWalletButton from '../components/ConnectWalletButton.jsx';

export default function DemoPage({ account, setAccount }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const demoSteps = [
    {
      title: "Create Voucher Batch",
      description: "Generate 1000 vouchers worth $25 each for disaster relief",
      icon: <CreditCard className="w-8 h-8" />,
      action: "Create Batch",
      visual: "💰"
    },
    {
      title: "Distribute to Recipients", 
      description: "Send voucher codes via SMS, email, or printed QR codes",
      icon: <Users className="w-8 h-8" />,
      action: "Distribute",
      visual: "📱"
    },
    {
      title: "Offline Redemption",
      description: "Recipients redeem at merchants without internet connection",
      icon: <QrCode className="w-8 h-8" />,
      action: "Scan QR",
      visual: "🏪"
    },
    {
      title: "Instant Settlement",
      description: "Merchants receive payment immediately when online",
      icon: <Zap className="w-8 h-8" />,
      action: "Get Paid",
      visual: "✅"
    }
  ];

  const startDemo = () => {
    setIsPlaying(true);
    setCurrentStep(0);
    
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev >= demoSteps.length - 1) {
          clearInterval(interval);
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white flex items-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Demo Text */}
          <motion.div 
            className="text-center lg:text-left space-y-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.h1 
              className="text-5xl md:text-6xl font-bold leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              Interactive 
              <span className="bg-gradient-to-r from-cyan-400 via-blue-300 to-purple-300 bg-clip-text text-transparent">
                {' '}Demo Experience
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-blue-100 leading-relaxed max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              Experience the full OneTap Vouchers workflow from creation to redemption. 
              See how our system works in disaster relief scenarios.
            </motion.p>
            
            <motion.div 
              className="flex flex-col gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <ConnectWalletButton onConnect={setAccount} />
              
              {account && (
                <motion.button 
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-2xl flex items-center justify-center gap-2 hover:from-cyan-600 hover:to-blue-600 transition-all duration-200"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={startDemo}
                  disabled={isPlaying}
                >
                  <Play className="w-5 h-5" />
                  {isPlaying ? 'Demo Running...' : 'Start Interactive Demo'}
                </motion.button>
              )}
            </motion.div>
          </motion.div>
          
          {/* Demo Visual */}
          <motion.div 
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <div className="relative">
              {/* Demo Steps Visualization */}
              <div className="grid grid-cols-2 gap-6">
                {demoSteps.map((step, index) => (
                  <motion.div
                    key={index}
                    className={`bg-white/10 backdrop-blur-sm rounded-2xl p-6 border transition-all duration-500 ${
                      currentStep === index && isPlaying 
                        ? 'border-cyan-400 bg-cyan-500/20 scale-105' 
                        : 'border-white/20'
                    }`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                  >
                    <div className="text-center">
                      <motion.div 
                        className="text-4xl mb-3"
                        animate={currentStep === index && isPlaying ? { scale: [1, 1.2, 1] } : {}}
                        transition={{ duration: 0.5 }}
                      >
                        {step.visual}
                      </motion.div>
                      <h4 className="text-sm font-semibold text-white/90 mb-2">{step.title}</h4>
                      <div className="flex justify-center mb-3">
                        {React.cloneElement(step.icon, { 
                          className: `w-6 h-6 ${currentStep === index && isPlaying ? 'text-cyan-400' : 'text-white/60'}` 
                        })}
                      </div>
                      <button 
                        className={`px-4 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${
                          currentStep === index && isPlaying
                            ? 'bg-cyan-500 text-white'
                            : 'bg-white/10 text-white/70'
                        }`}
                      >
                        {step.action}
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Demo Features */}
      <section className="py-20 bg-white/70 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
              What You'll Experience
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Our interactive demo showcases the complete voucher lifecycle in a real disaster relief scenario
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Smartphone className="w-12 h-12 text-purple-500" />,
                title: "Mobile-First Design",
                description: "Experience our responsive interface that works perfectly on phones, tablets, and desktops.",
                features: ["Touch-optimized", "Offline capable", "Fast loading"]
              },
              {
                icon: <Shield className="w-12 h-12 text-blue-500" />,
                title: "Security in Action",
                description: "See how cryptographic security prevents fraud while maintaining ease of use.",
                features: ["Unhackable codes", "Blockchain verified", "Audit trail"]
              },
              {
                icon: <Globe2 className="w-12 h-12 text-cyan-500" />,
                title: "Real-World Scenarios",
                description: "Test with actual disaster relief data and merchant integration examples.",
                features: ["Hurricane Katrina simulation", "Merchant network", "Government integration"]
              },
              {
                icon: <Zap className="w-12 h-12 text-yellow-500" />,
                title: "Lightning Performance",
                description: "Experience instant redemptions and real-time settlement on Hedera.",
                features: ["3-second finality", "$0.0001 cost", "10,000+ TPS"]
              },
              {
                icon: <Users className="w-12 h-12 text-green-500" />,
                title: "Multi-Role Experience",
                description: "Switch between aid organizer, recipient, and merchant perspectives.",
                features: ["Admin dashboard", "Recipient view", "Merchant terminal"]
              },
              {
                icon: <Timer className="w-12 h-12 text-red-500" />,
                title: "End-to-End Workflow",
                description: "Complete voucher journey from creation to final settlement.",
                features: ["Batch creation", "Distribution", "Redemption tracking"]
              }
            ].map((feature, index) => (
              <motion.div 
                key={index}
                className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-lg border border-white/50 hover:border-purple-200 transition-all duration-300 group cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <motion.div 
                  className="mb-6 group-hover:scale-110 transition-transform duration-300"
                  whileHover={{ rotate: 5 }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-xl font-bold mb-4 text-slate-800 group-hover:text-purple-600 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {feature.description}
                </p>
                <div className="space-y-2">
                  {feature.features.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-center gap-2 text-sm text-slate-500">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Demo Steps */}
      <section className="py-20 bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Demo Workflow
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Follow the complete voucher lifecycle through our interactive demonstration
            </p>
          </motion.div>

          <div className="space-y-8">
            {demoSteps.map((step, index) => (
              <motion.div
                key={index}
                className={`flex flex-col lg:flex-row items-center gap-8 p-8 rounded-3xl transition-all duration-500 ${
                  currentStep === index && isPlaying 
                    ? 'bg-gradient-to-r from-purple-100 to-blue-100 shadow-2xl scale-105' 
                    : 'bg-white/70 backdrop-blur-sm shadow-lg'
                }`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div className={`order-2 ${index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'} flex-1`}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-colors duration-300 ${
                      currentStep === index && isPlaying 
                        ? 'bg-purple-500 text-white' 
                        : 'bg-slate-200 text-slate-600'
                    }`}>
                      {index + 1}
                    </div>
                    {React.cloneElement(step.icon, { 
                      className: `w-8 h-8 ${currentStep === index && isPlaying ? 'text-purple-600' : 'text-slate-500'}` 
                    })}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-slate-800">{step.title}</h3>
                  <p className="text-slate-600 text-lg leading-relaxed mb-6">{step.description}</p>
                  <motion.button 
                    className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
                      currentStep === index && isPlaying
                        ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                        : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setCurrentStep(index)}
                  >
                    {step.action}
                  </motion.button>
                </div>
                <div className={`order-1 ${index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'} flex-1 flex justify-center`}>
                  <motion.div 
                    className="text-8xl"
                    animate={currentStep === index && isPlaying ? { 
                      scale: [1, 1.2, 1],
                      rotate: [0, 10, 0]
                    } : {}}
                    transition={{ duration: 0.8, repeat: currentStep === index && isPlaying ? Infinity : 0 }}
                  >
                    {step.visual}
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Experience the Future?
            </h2>
            <p className="text-xl mb-10 text-blue-100">
              Connect your wallet and start the interactive demo to see OneTap Vouchers in action
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {!account ? (
                <ConnectWalletButton onConnect={setAccount} />
              ) : (
                <motion.button 
                  className="bg-white text-purple-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-purple-50 transition-all duration-200 shadow-2xl flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={startDemo}
                  disabled={isPlaying}
                >
                  <Play className="w-5 h-5" />
                  {isPlaying ? 'Demo in Progress...' : 'Launch Full Demo'}
                </motion.button>
              )}
              
              <motion.button 
                className="bg-white/10 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all duration-200 border-2 border-white/30 hover:border-white/50 backdrop-blur-sm flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.location.hash = '#/dashboard'}
              >
                <Wallet className="w-5 h-5" />
                Go to Dashboard
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
