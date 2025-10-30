import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  DollarSign, 
  Users, 
  Calendar, 
  FileText, 
  Zap,
  AlertCircle,
  CheckCircle,
  Loader
} from 'lucide-react';
import toast from 'react-hot-toast';
import { voucherService } from '../lib/voucherService.js';

export default function BatchCreationForm({ account, onClose, onBatchCreated }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    voucherValue: '',
    quantity: '',
    expiryDate: '',
    category: 'disaster-relief'
  });
  const [isCreating, setIsCreating] = useState(false);
  const [created, setCreated] = useState(false);
  const [error, setError] = useState('');
  const [createdBatch, setCreatedBatch] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsCreating(true);
    
    const toastId = toast.loading('Creating batch on Hedera blockchain...');
    
    try {
      console.log('Creating batch with data:', formData);
      
      const batch = await voucherService.createBatch({
        name: formData.name,
        description: formData.description,
        voucherValue: parseFloat(formData.voucherValue),
        quantity: parseInt(formData.quantity),
        expiryDate: formData.expiryDate,
        category: formData.category
      });
      
      console.log('Batch created successfully:', batch);
      toast.success('Batch created successfully!', { id: toastId });
      setCreatedBatch(batch);
      setCreated(true);
      
      // Notify parent component
      if (onBatchCreated) {
        onBatchCreated(batch);
      }
      
      // Auto close after showing success
      setTimeout(() => {
        onClose();
      }, 3000);
      
    } catch (error) {
      console.error('Error creating batch:', error);
      toast.error(`Failed to create batch: ${error.message}`, { id: toastId });
      setError(error.message);
    } finally {
      setIsCreating(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (created && createdBatch) {
    return (
      <motion.div 
        className="text-center py-8"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div 
          className="text-6xl mb-6"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        >
          🎉
        </motion.div>
        <h3 className="text-2xl font-bold text-emerald-600 mb-4">Batch Created Successfully!</h3>
        <p className="text-slate-600 mb-4">
          Your voucher batch "{createdBatch.name}" has been deployed to the Hedera blockchain.
        </p>
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 mb-6">
          <div className="space-y-2 text-sm text-emerald-700">
            <div className="flex items-center justify-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span className="font-semibold">Smart contract deployed successfully</span>
            </div>
            <div className="text-xs font-mono bg-emerald-100 p-2 rounded border-emerald-200">
              Batch ID: {createdBatch.id}
            </div>
            <div className="text-xs">
              Transaction: <a 
                href={`https://hashscan.io/testnet/transaction/${createdBatch.transactionHash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-600 hover:text-emerald-800 underline"
              >
                {createdBatch.transactionHash?.slice(0, 10)}...{createdBatch.transactionHash?.slice(-8)}
              </a>
            </div>
            <div className="pt-2 border-t border-emerald-200">
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="font-semibold">Total Vouchers:</span> {createdBatch.quantity}
                </div>
                <div>
                  <span className="font-semibold">Value Each:</span> ${createdBatch.voucherValue}
                </div>
                <div className="col-span-2">
                  <span className="font-semibold">Total Value:</span> ${createdBatch.totalValue} HBAR
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.form 
      onSubmit={handleSubmit}
      className="space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Batch Name */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          <FileText className="w-4 h-4 inline mr-2" />
          Batch Name
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 bg-white/50 backdrop-blur-sm transition-all duration-200"
          placeholder="e.g., Hurricane Relief - Miami"
          required
        />
      </motion.div>

      {/* Description */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Description
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 bg-white/50 backdrop-blur-sm transition-all duration-200"
          placeholder="Brief description of the voucher program..."
          rows="3"
        />
      </motion.div>

      {/* Value and Quantity */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            <DollarSign className="w-4 h-4 inline mr-2" />
            Voucher Value (USD)
          </label>
          <input
            type="number"
            name="voucherValue"
            value={formData.voucherValue}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 bg-white/50 backdrop-blur-sm transition-all duration-200"
            placeholder="25"
            min="1"
            required
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            <Users className="w-4 h-4 inline mr-2" />
            Quantity
          </label>
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 bg-white/50 backdrop-blur-sm transition-all duration-200"
            placeholder="1000"
            min="1"
            required
          />
        </motion.div>
      </div>

      {/* Category and Expiry Date */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Category
          </label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 bg-white/50 backdrop-blur-sm transition-all duration-200"
          >
            <option value="disaster-relief">Disaster Relief</option>
            <option value="food-assistance">Food Assistance</option>
            <option value="education">Education</option>
            <option value="healthcare">Healthcare</option>
            <option value="housing">Housing</option>
            <option value="other">Other</option>
          </select>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            <Calendar className="w-4 h-4 inline mr-2" />
            Expiry Date
          </label>
          <input
            type="date"
            name="expiryDate"
            value={formData.expiryDate}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 bg-white/50 backdrop-blur-sm transition-all duration-200"
            required
          />
        </motion.div>
      </div>

      {/* Cost Summary */}
      {formData.voucherValue && formData.quantity && (
        <motion.div 
          className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl p-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 }}
        >
          <h4 className="font-semibold text-slate-800 mb-4">Batch Summary</h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-slate-600">Total Vouchers:</span>
              <span className="font-semibold text-slate-800 ml-2">{formData.quantity}</span>
            </div>
            <div>
              <span className="text-slate-600">Value Each:</span>
              <span className="font-semibold text-slate-800 ml-2">${formData.voucherValue}</span>
            </div>
            <div className="col-span-2 border-t border-indigo-200 pt-2 mt-2">
              <span className="text-slate-600">Total Value:</span>
              <span className="font-bold text-indigo-600 ml-2 text-lg">
                ${(parseFloat(formData.voucherValue) * parseInt(formData.quantity) || 0).toLocaleString()}
              </span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Error Display */}
      {error && (
        <motion.div 
          className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-500 mt-0.5" />
            <div className="text-sm text-red-700">
              <p className="font-semibold mb-1">Transaction Failed</p>
              <p>{error}</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Info Alert */}
      <motion.div 
        className="bg-blue-50 border border-blue-200 rounded-xl p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-blue-500 mt-0.5" />
          <div className="text-sm text-blue-700">
            <p className="font-semibold mb-1">Blockchain Deployment</p>
            <p>This batch will be deployed as a smart contract on Hedera. Transaction cost: ~$0.0001</p>
          </div>
        </div>
      </motion.div>

      {/* Submit Buttons */}
      <motion.div 
        className="flex gap-4 pt-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        <button
          type="button"
          onClick={onClose}
          className="flex-1 px-6 py-3 bg-slate-200 text-slate-600 rounded-xl font-semibold hover:bg-slate-300 transition-all duration-200"
          disabled={isCreating}
        >
          Cancel
        </button>
        
        <motion.button
          type="submit"
          className="flex-1 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          disabled={isCreating}
          whileHover={!isCreating ? { scale: 1.02 } : {}}
          whileTap={!isCreating ? { scale: 0.98 } : {}}
        >
          {isCreating ? (
            <>
              <Loader className="w-5 h-5 animate-spin" />
              Creating Batch...
            </>
          ) : (
            <>
              <Zap className="w-5 h-5" />
              Create Batch
            </>
          )}
        </motion.button>
      </motion.div>
    </motion.form>
  );
}
