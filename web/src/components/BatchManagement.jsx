import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Edit,
  Trash2,
  MoreHorizontal,
  Users,
  DollarSign,
  Calendar,
  CheckCircle,
  Clock,
  AlertTriangle,
  QrCode,
  Share,
  RefreshCw
} from 'lucide-react';
import { voucherService } from '../lib/voucherService.js';
import BatchDetailModal from './BatchDetailModal.jsx';

export default function BatchManagement({ account }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showActions, setShowActions] = useState(null);
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedBatch, setSelectedBatch] = useState(null);

  // Load batches on component mount and when account changes
  useEffect(() => {
    if (account) {
      loadBatches();
    }
  }, [account]);

  const loadBatches = async () => {
    try {
      setLoading(true);
      setError('');
      console.log('Loading batches for account:', account);
      
      const userBatches = await voucherService.getUserBatches(account);
      console.log('Loaded batches:', userBatches);
      
      setBatches(userBatches);
    } catch (error) {
      console.error('Error loading batches:', error);
      setError('Failed to load batches. Please try again.');
      // Fallback to localStorage-only data
      const fallbackBatches = voucherService.getBatchesFromStorage();
      setBatches(fallbackBatches);
    } finally {
      setLoading(false);
    }
  };

  const refreshBatches = () => {
    loadBatches();
  };

  // Determine batch status based on blockchain data
  const getBatchStatus = (batch) => {
    const now = Math.floor(Date.now() / 1000);
    const expiresAt = Math.floor(new Date(batch.expiryDate).getTime() / 1000);
    
    if (now > expiresAt) return 'expired';
    if (batch.redeemed >= batch.quantity) return 'completed';
    return 'active';
  };

  const filteredBatches = batches.filter(batch => {
    const batchStatus = getBatchStatus(batch);
    const matchesSearch = batch.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         batch.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         batch.id?.toString().toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || batchStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'completed': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'expired': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return <Clock className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'expired': return <AlertTriangle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getProgressPercentage = (redeemed, total) => {
    if (!total || total === 0) return 0;
    return Math.round((redeemed / total) * 100);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 mb-2">Manage Batches</h2>
          <p className="text-slate-600">View, edit, and track your voucher batches</p>
        </div>
        
        <div className="flex gap-2">
          <motion.button 
            className="px-4 py-2 bg-indigo-100 text-indigo-600 rounded-lg font-medium hover:bg-indigo-200 transition-all duration-200 flex items-center gap-2 disabled:opacity-50"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={refreshBatches}
            disabled={loading}
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </motion.button>
          
          <motion.button 
            className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg font-medium hover:bg-slate-200 transition-all duration-200 flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Download className="w-4 h-4" />
            Export
          </motion.button>
        </div>
      </div>

      {/* Filters */}
      <motion.div 
        className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 mb-8 shadow-lg border border-white/50"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search batches by name, ID, or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 bg-white/50 backdrop-blur-sm transition-all duration-200"
            />
          </div>
          
          {/* Status Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="pl-10 pr-8 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 bg-white/50 backdrop-blur-sm transition-all duration-200"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
              <option value="expired">Expired</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Error Display */}
      {error && (
        <motion.div 
          className="bg-red-50 border border-red-200 rounded-2xl p-6 mb-8 shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5" />
            <div className="text-sm text-red-700">
              <p className="font-semibold mb-1">Error Loading Batches</p>
              <p>{error}</p>
              <button 
                onClick={refreshBatches}
                className="mt-2 text-red-600 hover:text-red-800 underline"
              >
                Try Again
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Loading State */}
      {loading && (
        <motion.div 
          className="text-center py-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div 
            className="text-8xl mb-6"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            ⏳
          </motion.div>
          <h3 className="text-2xl font-bold text-slate-800 mb-4">Loading Your Batches...</h3>
          <p className="text-slate-600">Fetching data from the Hedera blockchain</p>
        </motion.div>
      )}

      {/* Batches List */}
      {!loading && (
        <motion.div 
          className="space-y-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
        {filteredBatches.map((batch, index) => {
          const batchStatus = getBatchStatus(batch);
          return (
          <motion.div
            key={batch.id}
            className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 hover:shadow-xl transition-all duration-300 relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ scale: 1.01, y: -2 }}
          >
            {/* Batch Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold text-slate-800">{batch.name}</h3>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-1 ${getStatusColor(batchStatus)}`}>
                    {getStatusIcon(batchStatus)}
                    {batchStatus.charAt(0).toUpperCase() + batchStatus.slice(1)}
                  </div>
                </div>
                <p className="text-slate-600 mb-2">{batch.description}</p>
                <div className="flex items-center gap-4 text-sm text-slate-500">
                  <span>ID: {batch.id}</span>
                  <span>•</span>
                  <span>Created: {new Date(batch.created).toLocaleDateString()}</span>
                  <span>•</span>
                  <span>Expires: {new Date(batch.expiryDate).toLocaleDateString()}</span>
                </div>
              </div>
              
              {/* Actions */}
              <div className="flex items-center gap-2 mt-4 lg:mt-0">
                <motion.button 
                  className="px-4 py-2 bg-indigo-100 text-indigo-600 rounded-lg font-medium hover:bg-indigo-200 transition-all duration-200 flex items-center gap-2"
                  onClick={() => setSelectedBatch(batch)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Eye className="w-4 h-4" />
                  View
                </motion.button>
                
                <motion.button 
                  className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg font-medium hover:bg-slate-200 transition-all duration-200 flex items-center gap-2"
                  onClick={() => setSelectedBatch(batch)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <QrCode className="w-4 h-4" />
                  QR Codes
                </motion.button>

                <div className="relative">
                  <motion.button 
                    className="p-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition-all duration-200"
                    onClick={() => setShowActions(showActions === batch.id ? null : batch.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </motion.button>
                  
                  {showActions === batch.id && (
                    <motion.div 
                      className="absolute right-0 top-12 bg-white rounded-xl shadow-lg border border-slate-200 py-2 min-w-[160px] z-10"
                      initial={{ opacity: 0, scale: 0.95, y: -10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <button className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2">
                        <Edit className="w-4 h-4" />
                        Edit Batch
                      </button>
                      <button className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2">
                        <Share className="w-4 h-4" />
                        Share
                      </button>
                      <button className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2">
                        <Download className="w-4 h-4" />
                        Export Data
                      </button>
                      <hr className="my-1" />
                      <button className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2">
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </button>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Users className="w-5 h-5 text-blue-500" />
                  <span className="text-sm text-slate-600">Total Vouchers</span>
                </div>
                <div className="text-2xl font-bold text-slate-800">{batch.quantity?.toLocaleString() || 0}</div>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <DollarSign className="w-5 h-5 text-emerald-500" />
                  <span className="text-sm text-slate-600">Value Each</span>
                </div>
                <div className="text-2xl font-bold text-slate-800">{batch.voucherValue || 0} HBAR</div>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-purple-500" />
                  <span className="text-sm text-slate-600">Redeemed</span>
                </div>
                <div className="text-2xl font-bold text-slate-800">{batch.redeemed || 0}</div>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Calendar className="w-5 h-5 text-orange-500" />
                  <span className="text-sm text-slate-600">Total Value</span>
                </div>
                <div className="text-2xl font-bold text-slate-800">{batch.totalValue?.toLocaleString() || 0} HBAR</div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-slate-700">Redemption Progress</span>
                <span className="text-sm font-medium text-slate-700">
                  {getProgressPercentage(batch.redeemed || 0, batch.quantity || 0)}%
                </span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-3">
                <motion.div 
                  className="bg-gradient-to-r from-emerald-500 to-blue-500 h-3 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${getProgressPercentage(batch.redeemed || 0, batch.quantity || 0)}%` }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 1, ease: "easeOut" }}
                />
              </div>
            </div>

            {/* Category Tag */}
            <div className="flex justify-between items-center">
              <div>
                <span className="inline-block bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-medium capitalize">
                  {batch.category?.replace('-', ' ') || 'General'}
                </span>
              </div>
              <div className="text-sm text-slate-500">
                {(batch.quantity || 0) - (batch.redeemed || 0)} remaining
              </div>
            </div>
          </motion.div>
        );
        })}
        </motion.div>
      )}

      {/* Empty State */}
      {!loading && filteredBatches.length === 0 && (
        <motion.div 
          className="text-center py-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <motion.div 
            className="text-8xl mb-6"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            📦
          </motion.div>
          <h3 className="text-2xl font-bold text-slate-800 mb-4">No Batches Found</h3>
          <p className="text-slate-600 mb-8">
            {searchTerm || statusFilter !== 'all' 
              ? 'Try adjusting your search or filter criteria.' 
              : 'Create your first voucher batch to get started.'}
          </p>
        </motion.div>
      )}

      {/* Click outside to close actions */}
      {showActions && (
        <div 
          className="fixed inset-0 z-5" 
          onClick={() => setShowActions(null)}
        />
      )}

      {/* Batch Detail Modal */}
      {selectedBatch && (
        <BatchDetailModal
          batch={selectedBatch}
          onClose={() => setSelectedBatch(null)}
        />
      )}
    </motion.div>
  );
}
