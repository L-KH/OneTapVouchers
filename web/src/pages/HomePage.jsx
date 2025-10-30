import React from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Shield, 
  Globe, 
  Smartphone, 
  DollarSign, 
  Users, 
  Heart, 
  Building, 
  GraduationCap, 
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Star,
  TrendingUp,
  Award
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-blue-900 text-white flex items-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Hero Text */}
          <motion.div 
            className="text-center lg:text-left space-y-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.h1 
              className="text-5xl md:text-7xl font-bold leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              Cash-Like Digital Vouchers
              <span className="bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-200 bg-clip-text text-transparent"> 
                {' '}for the Real World
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-indigo-100 leading-relaxed max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              Revolutionary blockchain-powered voucher system that works offline, settles instantly, and eliminates fraud. 
              Perfect for disaster relief, government aid, and social programs.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <motion.button 
                className="bg-white text-indigo-600 px-8 py-4 rounded-xl font-semibold text-lg shadow-2xl flex items-center justify-center gap-2 hover:bg-indigo-50 transition-all duration-200"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  const element = document.getElementById('use-cases');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                See Impact Stories
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              
              <motion.button 
                className="bg-white/10 text-white px-8 py-4 rounded-xl font-semibold text-lg border-2 border-white/30 backdrop-blur-sm shadow-xl flex items-center justify-center gap-2 hover:bg-white/20 transition-all duration-200"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.location.hash = '#/how-it-works'}
              >
                How It Works
                <Zap className="w-5 h-5" />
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
            <div className="flex items-center gap-6 flex-wrap justify-center">
              <motion.div 
                className="bg-white rounded-2xl p-6 shadow-2xl max-w-xs w-full border border-indigo-100"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-semibold text-indigo-600">🆘 Emergency Aid</span>
                  <span className="text-xl font-bold text-emerald-600">$25</span>
                </div>
                <div className="my-4 flex justify-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400">
                    QR
                  </div>
                </div>
                <div className="text-xs text-slate-500 text-center font-mono">Code: A7K2M9N4P8Q1</div>
              </motion.div>
              
              <motion.div 
                className="text-3xl text-indigo-300"
                animate={{ x: [0, 8, 0], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.div>
              
              <motion.div 
                className="text-4xl"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              >
                ⛓️
              </motion.div>
              
              <motion.div 
                className="text-3xl text-indigo-300"
                animate={{ x: [0, 8, 0], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.div>
              
              <motion.div 
                className="text-4xl"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                🏪
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="py-20 bg-white/70 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            {/* Problem Card */}
            <motion.div 
              className="bg-gradient-to-br from-red-50 to-rose-100 p-8 rounded-3xl text-center border-2 border-red-200 hover:border-red-300 transition-all duration-300 cursor-pointer"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div 
                className="mb-6"
                whileHover={{ scale: 1.1, rotate: -10 }}
              >
                <AlertTriangle className="w-16 h-16 mx-auto text-red-500" />
              </motion.div>
              <h3 className="text-2xl font-bold mb-6 text-slate-800">The Crisis in Aid Distribution</h3>
              <ul className="space-y-4 text-left">
                <li className="flex items-start gap-3 text-slate-700">
                  <span className="text-red-500 mt-1">❌</span>
                  <span>Aid distribution takes weeks or months to deploy</span>
                </li>
                <li className="flex items-start gap-3 text-slate-700">
                  <span className="text-red-500 mt-1">❌</span>
                  <span>Paper vouchers are easily counterfeited and duplicated</span>
                </li>
                <li className="flex items-start gap-3 text-slate-700">
                  <span className="text-red-500 mt-1">❌</span>
                  <span>Digital systems require constant internet connectivity</span>
                </li>
                <li className="flex items-start gap-3 text-slate-700">
                  <span className="text-red-500 mt-1">❌</span>
                  <span>Merchants wait weeks for payment processing</span>
                </li>
                <li className="flex items-start gap-3 text-slate-700">
                  <span className="text-red-500 mt-1">❌</span>
                  <span>Zero transparency in fund usage and distribution</span>
                </li>
              </ul>
            </motion.div>
            
            {/* Solution Card */}
            <motion.div 
              className="bg-gradient-to-br from-emerald-50 to-green-100 p-8 rounded-3xl text-center border-2 border-emerald-200 hover:border-emerald-300 transition-all duration-300 cursor-pointer"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div 
                className="mb-6"
                whileHover={{ scale: 1.1, rotate: 10 }}
              >
                <CheckCircle className="w-16 h-16 mx-auto text-emerald-500" />
              </motion.div>
              <h3 className="text-2xl font-bold mb-6 text-slate-800">OneTap's Revolutionary Solution</h3>
              <ul className="space-y-4 text-left">
                <li className="flex items-start gap-3 text-slate-700">
                  <span className="text-emerald-500 mt-1">✅</span>
                  <span>Deploy voucher programs in minutes, not months</span>
                </li>
                <li className="flex items-start gap-3 text-slate-700">
                  <span className="text-emerald-500 mt-1">✅</span>
                  <span>Cryptographically secure codes - impossible to forge</span>
                </li>
                <li className="flex items-start gap-3 text-slate-700">
                  <span className="text-emerald-500 mt-1">✅</span>
                  <span>Works completely offline, redeems when online</span>
                </li>
                <li className="flex items-start gap-3 text-slate-700">
                  <span className="text-emerald-500 mt-1">✅</span>
                  <span>Merchants receive payments instantly upon redemption</span>
                </li>
                <li className="flex items-start gap-3 text-slate-700">
                  <span className="text-emerald-500 mt-1">✅</span>
                  <span>Complete transparency on Hedera blockchain</span>
                </li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Use Cases */}
      <section id="use-cases" className="py-20 bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
              Transforming Lives Across the Globe
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              From disaster zones to classrooms, OneTap Vouchers are revolutionizing how aid reaches those who need it most.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Heart className="w-12 h-12 text-red-500" />,
                title: "Disaster Relief",
                description: "Deploy emergency aid instantly to hurricane, earthquake, and flood victims. Works even when infrastructure is damaged.",
                stats: ["⚡ Deploy in 5 minutes", "📱 Works offline", "🔒 Fraud-proof"]
              },
              {
                icon: <Building className="w-12 h-12 text-blue-500" />,
                title: "Government Benefits",
                description: "Modernize welfare, food stamps, and social programs with transparent, efficient digital distribution.",
                stats: ["💰 90% fraud reduction", "📊 Real-time auditing", "🎯 Direct delivery"]
              },
              {
                icon: <GraduationCap className="w-12 h-12 text-purple-500" />,
                title: "Educational Programs",
                description: "Distribute scholarships, meal vouchers, and educational subsidies directly to students and families.",
                stats: ["👨‍👩‍👧‍👦 Family-friendly", "📈 Usage analytics", "🎯 Targeted delivery"]
              },
              {
                icon: <Users className="w-12 h-12 text-green-500" />,
                title: "Corporate Benefits",
                description: "Employee meal vouchers, wellness programs, and corporate gifts with automated expense tracking.",
                stats: ["💼 HR integration", "📋 Auto reporting", "⭐ Employee satisfaction"]
              },
              {
                icon: <Star className="w-12 h-12 text-yellow-500" />,
                title: "Events & Festivals",
                description: "Pre-paid tokens for food, merchandise, and services. Perfect for conferences, festivals, and large gatherings.",
                stats: ["🎫 Cashless events", "⚡ Instant settlements", "📱 Easy management"]
              },
              {
                icon: <Globe className="w-12 h-12 text-indigo-500" />,
                title: "NGO Operations",
                description: "Transparent aid distribution for healthcare, clean water, and community development with full donor visibility.",
                stats: ["🔍 Donor transparency", "🌐 Global reach", "💝 Impact tracking"]
              }
            ].map((useCase, index) => (
              <motion.div 
                key={index}
                className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-lg border border-white/50 hover:border-indigo-200 transition-all duration-300 group cursor-pointer"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
              >
                <motion.div 
                  className="mb-4 group-hover:scale-110 transition-transform duration-300"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  {useCase.icon}
                </motion.div>
                <h3 className="text-xl font-bold mb-3 text-slate-800 group-hover:text-indigo-600 transition-colors duration-300">
                  {useCase.title}
                </h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {useCase.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {useCase.stats.map((stat, statIndex) => (
                    <span 
                      key={statIndex}
                      className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-sm"
                    >
                      {stat}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Hedera */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-200 bg-clip-text text-transparent">
              Powered by Hedera Hashgraph
            </h2>
            <p className="text-xl text-indigo-100 max-w-3xl mx-auto">
              Built on the world's most sustainable and efficient distributed ledger technology
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <Zap className="w-8 h-8" />, title: "Lightning Fast", desc: "10,000+ TPS with 3-5 second finality" },
              { icon: <DollarSign className="w-8 h-8" />, title: "Ultra Low Cost", desc: "$0.0001 per transaction" },
              { icon: <Shield className="w-8 h-8" />, title: "Bank-Grade Security", desc: "aBFT consensus mechanism" },
              { icon: <Globe className="w-8 h-8" />, title: "Carbon Negative", desc: "Most sustainable DLT platform" },
              { icon: <Building className="w-8 h-8" />, title: "Enterprise Ready", desc: "Governed by global enterprises" },
              { icon: <Award className="w-8 h-8" />, title: "Regulatory Compliant", desc: "Built for institutional adoption" }
            ].map((feature, index) => (
              <motion.div 
                key={index}
                className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <motion.div 
                  className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 text-white mb-4"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  {feature.icon}
                </motion.div>
                <h4 className="text-xl font-semibold mb-2 text-yellow-300">{feature.title}</h4>
                <p className="text-indigo-200">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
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
              Ready to Transform Aid Distribution?
            </h2>
            <p className="text-xl mb-10 text-emerald-100">
              Join the revolution in transparent, efficient, and fraud-proof voucher systems
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button 
                className="bg-white text-emerald-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-emerald-50 transition-all duration-200 shadow-2xl flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.hash = '#/dashboard'}
              >
                <Zap className="w-5 h-5" />
                Start Creating Vouchers
              </motion.button>
              
              <motion.button 
                className="bg-white/10 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all duration-200 border-2 border-white/30 hover:border-white/50 backdrop-blur-sm flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.hash = '#/demo'}
              >
                <Smartphone className="w-5 h-5" />
                Try Interactive Demo
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
