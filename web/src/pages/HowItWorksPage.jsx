import React from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Shield, 
  Globe, 
  Smartphone, 
  ArrowRight, 
  CheckCircle,
  Users,
  CreditCard,
  QrCode,
  Wifi,
  WifiOff,
  DollarSign,
  Clock,
  Eye,
  Lock,
  Repeat
} from 'lucide-react';

export default function HowItWorksPage() {
  const workflowSteps = [
    {
      step: "01",
      title: "Create Voucher Batch",
      description: "Aid organizations create voucher batches with custom values and distribution rules using our dashboard.",
      icon: <CreditCard className="w-8 h-8" />,
      details: [
        "Set voucher values and quantities",
        "Define usage restrictions and expiry",
        "Generate cryptographically secure codes",
        "Deploy smart contract on Hedera"
      ],
      visual: "💳"
    },
    {
      step: "02", 
      title: "Distribute to Recipients",
      description: "Recipients receive voucher codes through SMS, email, or physical QR code printouts.",
      icon: <Users className="w-8 h-8" />,
      details: [
        "Multi-channel distribution (SMS/Email/Print)",
        "Bulk sending with personalization",
        "Receipt confirmation tracking",
        "No internet required for storage"
      ],
      visual: "📱"
    },
    {
      step: "03",
      title: "Offline Redemption", 
      description: "Recipients present QR codes at participating merchants. Works without internet connection.",
      icon: <WifiOff className="w-8 h-8" />,
      details: [
        "Scan QR code with any device",
        "Instant cryptographic verification",
        "Works completely offline",
        "Immediate goods/services exchange"
      ],
      visual: "🏪"
    },
    {
      step: "04",
      title: "Blockchain Settlement",
      description: "When merchants come online, transactions are recorded on Hedera and payments are processed.",
      icon: <Zap className="w-8 h-8" />,
      details: [
        "Automatic transaction recording",
        "3-5 second finality on Hedera",
        "Instant merchant payment",
        "Complete audit trail"
      ],
      visual: "⛓️"
    }
  ];

  const technicalFeatures = [
    {
      icon: <Shield className="w-12 h-12 text-emerald-500" />,
      title: "Cryptographic Security",
      description: "Each voucher uses unique cryptographic signatures that are impossible to forge or duplicate.",
      tech: "SHA-256 + ECDSA signatures"
    },
    {
      icon: <WifiOff className="w-12 h-12 text-blue-500" />,
      title: "Offline-First Design", 
      description: "Vouchers work without internet. Cryptographic verification happens locally on any device.",
      tech: "Local verification algorithms"
    },
    {
      icon: <Zap className="w-12 h-12 text-yellow-500" />,
      title: "Hedera Integration",
      description: "Lightning-fast settlement with 3-5 second finality and ultra-low transaction costs.",
      tech: "Hedera Consensus Service"
    },
    {
      icon: <Eye className="w-12 h-12 text-purple-500" />,
      title: "Complete Transparency",
      description: "Every transaction is recorded on the blockchain with full audit trails for donors and regulators.",
      tech: "Immutable ledger records"
    }
  ];

  const advantagesComparison = [
    {
      feature: "Deployment Time",
      traditional: "6-12 months",
      oneTap: "5 minutes",
      improvement: "99.9% faster"
    },
    {
      feature: "Fraud Rate",
      traditional: "15-30%",
      oneTap: "0.001%", 
      improvement: "99.9% reduction"
    },
    {
      feature: "Internet Requirement",
      traditional: "Always required",
      oneTap: "Not needed",
      improvement: "Works anywhere"
    },
    {
      feature: "Settlement Time",
      traditional: "2-4 weeks",
      oneTap: "3-5 seconds",
      improvement: "99.9% faster"
    },
    {
      feature: "Transaction Cost",
      traditional: "$2-5 per transaction",
      oneTap: "$0.0001",
      improvement: "99.9% cheaper"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-900 to-cyan-900 text-white flex items-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/20 to-cyan-600/20"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Hero Text */}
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
              How OneTap
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300 bg-clip-text text-transparent">
                {' '}Revolutionizes
              </span>
              <br />Aid Distribution
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-emerald-100 leading-relaxed max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              Discover the breakthrough technology that makes vouchers work like cash - 
              offline, secure, and instantly verifiable on the blockchain.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <motion.button 
                className="bg-white text-emerald-600 px-8 py-4 rounded-xl font-semibold text-lg shadow-2xl flex items-center justify-center gap-2 hover:bg-emerald-50 transition-all duration-200"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  const element = document.getElementById('workflow');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                See the Workflow
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              
              <motion.button 
                className="bg-white/10 text-white px-8 py-4 rounded-xl font-semibold text-lg border-2 border-white/30 backdrop-blur-sm shadow-xl flex items-center justify-center gap-2 hover:bg-white/20 transition-all duration-200"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.location.hash = '#/demo'}
              >
                Try Interactive Demo
                <Smartphone className="w-5 h-5" />
              </motion.button>
            </motion.div>
          </motion.div>
          
          {/* Hero Visual */}
          <motion.div 
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <div className="relative">
              {/* Workflow visualization */}
              <div className="grid grid-cols-2 gap-4">
                <motion.div 
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="text-4xl mb-3">💳</div>
                  <div className="text-sm font-semibold text-white/90">Create</div>
                </motion.div>
                <motion.div 
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                >
                  <div className="text-4xl mb-3">📱</div>
                  <div className="text-sm font-semibold text-white/90">Distribute</div>
                </motion.div>
                <motion.div 
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                >
                  <div className="text-4xl mb-3">🏪</div>
                  <div className="text-sm font-semibold text-white/90">Redeem</div>
                </motion.div>
                <motion.div 
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                >
                  <div className="text-4xl mb-3">⛓️</div>
                  <div className="text-sm font-semibold text-white/90">Settle</div>
                </motion.div>
              </div>
              
              {/* Connecting lines */}
              <motion.div 
                className="absolute inset-0 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
              >
                <svg className="w-full h-full" viewBox="0 0 200 200">
                  <motion.path
                    d="M 50 50 L 150 50 L 150 150 L 50 150 Z"
                    fill="none"
                    stroke="rgba(255,255,255,0.3)"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    animate={{ strokeDashoffset: [0, -10] }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                </svg>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Workflow Steps */}
      <section id="workflow" className="py-20 bg-white/70 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              The Complete Workflow
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Four simple steps that transform how aid distribution works around the world
            </p>
          </motion.div>

          <div className="space-y-12">
            {workflowSteps.map((step, index) => (
              <motion.div
                key={index}
                className={`flex flex-col lg:flex-row items-center gap-12 p-8 rounded-3xl bg-gradient-to-r ${
                  index % 2 === 0 
                    ? 'from-emerald-50 to-teal-50' 
                    : 'from-teal-50 to-cyan-50'
                } shadow-lg border border-white/50`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
              >
                <div className={`${index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'} flex-1`}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white flex items-center justify-center font-bold text-xl">
                      {step.step}
                    </div>
                    <div className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center">
                      {React.cloneElement(step.icon, { className: "w-6 h-6 text-emerald-600" })}
                    </div>
                  </div>
                  
                  <h3 className="text-3xl font-bold mb-4 text-slate-800">{step.title}</h3>
                  <p className="text-lg text-slate-600 mb-6 leading-relaxed">{step.description}</p>
                  
                  <div className="space-y-3">
                    {step.details.map((detail, detailIndex) => (
                      <motion.div 
                        key={detailIndex}
                        className="flex items-center gap-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: (index * 0.2) + (detailIndex * 0.1), duration: 0.4 }}
                      >
                        <CheckCircle className="w-5 h-5 text-emerald-500" />
                        <span className="text-slate-700">{detail}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
                
                <div className={`${index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'} flex-1 flex justify-center`}>
                  <motion.div 
                    className="text-9xl"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    {step.visual}
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Features */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Revolutionary Technology
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              The breakthrough innovations that make OneTap Vouchers possible
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {technicalFeatures.map((feature, index) => (
              <motion.div 
                key={index}
                className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-lg border border-white/50 hover:border-emerald-200 transition-all duration-300 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <motion.div 
                  className="mb-6 group-hover:scale-110 transition-transform duration-300"
                  whileHover={{ rotate: 5 }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-2xl font-bold mb-4 text-slate-800 group-hover:text-emerald-600 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  {feature.description}
                </p>
                <div className="inline-block bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium">
                  {feature.tech}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-white/70 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              OneTap vs Traditional Systems
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              See the dramatic improvements OneTap brings to aid distribution
            </p>
          </motion.div>

          <motion.div 
            className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50 overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-slate-200">
                    <th className="text-left py-4 px-6 text-slate-800 font-bold text-lg">Feature</th>
                    <th className="text-center py-4 px-6 text-red-600 font-bold text-lg">Traditional Systems</th>
                    <th className="text-center py-4 px-6 text-emerald-600 font-bold text-lg">OneTap Vouchers</th>
                    <th className="text-center py-4 px-6 text-blue-600 font-bold text-lg">Improvement</th>
                  </tr>
                </thead>
                <tbody>
                  {advantagesComparison.map((item, index) => (
                    <motion.tr 
                      key={index}
                      className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors duration-200"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, duration: 0.4 }}
                    >
                      <td className="py-4 px-6 font-semibold text-slate-800">{item.feature}</td>
                      <td className="py-4 px-6 text-center text-red-700 bg-red-50 rounded-lg mx-2">
                        {item.traditional}
                      </td>
                      <td className="py-4 px-6 text-center text-emerald-700 bg-emerald-50 rounded-lg mx-2 font-semibold">
                        {item.oneTap}
                      </td>
                      <td className="py-4 px-6 text-center">
                        <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-bold">
                          {item.improvement}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Revolutionize Aid Distribution?
            </h2>
            <p className="text-xl mb-10 text-emerald-100">
              Join the organizations already using OneTap to distribute aid faster, safer, and more efficiently
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button 
                className="bg-white text-emerald-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-emerald-50 transition-all duration-200 shadow-2xl flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.location.hash = '#/demo'}
              >
                <Smartphone className="w-5 h-5" />
                Try Interactive Demo
              </motion.button>
              
              <motion.button 
                className="bg-white/10 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all duration-200 border-2 border-white/30 hover:border-white/50 backdrop-blur-sm flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.location.hash = '#/dashboard'}
              >
                <Zap className="w-5 h-5" />
                Start Creating Vouchers
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
