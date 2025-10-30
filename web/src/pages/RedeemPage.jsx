import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle,
  AlertTriangle,
  Loader,
  Wallet,
  DollarSign,
  Calendar,
  Shield,
  ExternalLink,
  QrCode as QrCodeIcon
} from 'lucide-react';
import ConnectWalletButton from '../components/ConnectWalletButton.jsx';
import { getContract, getSigner, formatHBAR, getAccount } from '../lib/ethers.js';
import toast, { Toaster } from 'react-hot-toast';

export default function RedeemPage() {
  const location = { search: window.location.search };
  const [batchId, setBatchId] = useState('');
  const [code, setCode] = useState('');
  const [batch, setBatch] = useState(null);
  const [account, setAccount] = useState(null);
  const [redeeming, setRedeeming] = useState(false);
  const [redeemed, setRedeemed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [txHash, setTxHash] = useState('');

  useEffect(() => {
    // Parse URL parameters
    const params = new URLSearchParams(location.search);
    const urlBatchId = params.get('batch');
    const urlCode = params.get('code');
    
    if (urlBatchId) setBatchId(urlBatchId);
    if (urlCode) setCode(urlCode);
    
    // Check wallet connection
    getAccount().then(setAccount);
  }, [location]);

  useEffect(() => {
    if (batchId) {
      loadBatchData();
    }
  }, [batchId]);

  const loadBatchData = async () => {
    try {
      setLoading(true);
      setError('');
      const contract = getContract();
      const batchData = await contract.getBatch(batchId);
      
      setBatch({
        issuer: batchData[0],
        faceValue: batchData[1],
        expiresAt: batchData[2],
        funded: batchData[3],
        redeemed: batchData[4],
        merchantAllowlistOn: batchData[5]
      });
    } catch (error) {
      console.error('Failed to load batch:', error);
      setError('Failed to load batch information. Please check the batch ID.');
      setBatch(null);
    } finally {
      setLoading(false);
    }
  };

  const handleRedeem = async () => {
    if (!batchId || !code.trim()) {
      toast.error('Please enter both batch ID and voucher code');
      return;
    }

    if (!account) {
      toast.error('Please connect your wallet first');
      return;
    }

    try {
      setRedeeming(true);
      setError('');
      
      const signer = await getSigner();
      const contract = getContract(signer);
      
      // Check if code is valid before sending transaction
      const isCommitted = await contract.isCodeCommitted(batchId, code);
      if (!isCommitted) {
        toast.error('Invalid voucher code for this batch');
        setError('This voucher code is not valid for this batch.');
        return;
      }
      
      const isUsed = await contract.isCodeUsed(batchId, code);
      if (isUsed) {
        toast.error('This voucher has already been redeemed');
        setError('This voucher has already been redeemed.');
        return;
      }
      
      // Check if batch is expired
      const now = Math.floor(Date.now() / 1000);
      if (now > batch.expiresAt) {
        toast.error('This voucher batch has expired');
        setError('This voucher batch has expired.');
        return;
      }
      
      toast.loading('Submitting redemption transaction...', { id: 'redeem' });
      console.log('Redeeming voucher:', { batchId, code });

      const tx = await contract.redeem(batchId, code);
      console.log('Transaction sent:', tx.hash);
      setTxHash(tx.hash);
      
      toast.loading('Waiting for confirmation...', { id: 'redeem' });
      const receipt = await tx.wait();
      
      // Find the Redeemed event
      const redeemedEvent = receipt.logs.find(log => {
        try {
          const parsed = contract.interface.parseLog(log);
          return parsed.name === 'Redeemed';
        } catch {
          return false;
        }
      });

      if (redeemedEvent) {
        const parsed = contract.interface.parseLog(redeemedEvent);
        const value = formatHBAR(parsed.args.value);
        
        setRedeemed(true);
        toast.success(`Successfully redeemed ${value} HBAR!`, { id: 'redeem', duration: 5000 });
        
        // Reload batch data to show updated stats
        loadBatchData();
      } else {
        toast.success('Redemption successful!', { id: 'redeem' });
        setRedeemed(true);
      }
      
    } catch (error) {
      console.error('Error redeeming voucher:', error);
      let errorMessage = 'Redemption failed. Please try again.';
      
      if (error.message.includes('user rejected')) {
        errorMessage = 'Transaction was rejected.';
      } else if (error.message.includes('insufficient funds')) {
        errorMessage = 'Insufficient funds for gas fees.';
      } else if (error.message.includes('Batch has expired')) {
        errorMessage = 'This voucher batch has expired.';
      } else if (error.message.includes('Code already redeemed')) {
        errorMessage = 'This voucher has already been redeemed.';
      } else if (error.message.includes('Code not committed')) {
        errorMessage = 'Invalid voucher code.';
      }
      
      setError(errorMessage);
      toast.error(errorMessage, { id: 'redeem' });
    } finally {
      setRedeeming(false);
    }
  };

  if (redeemed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 flex items-center justify-center p-6">
        <Toaster position="top-center" />
        <motion.div
          className="bg-white rounded-3xl p-12 max-w-2xl w-full shadow-2xl"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <motion.div
              className="inline-flex items-center justify-center w-24 h-24 bg-emerald-100 rounded-full mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.3 }}
            >
              <CheckCircle className="w-12 h-12 text-emerald-600" />
            </motion.div>
            
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              Redemption Successful!
            </h2>
            <p className="text-xl text-slate-600 mb-8">
              Your voucher has been redeemed and the funds have been transferred to your wallet.
            </p>

            {batch && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 mb-8">
                <div className="grid grid-cols-2 gap-4 text-left">
                  <div>
                    <div className="text-sm text-emerald-600 mb-1">Amount Received</div>
                    <div className="text-2xl font-bold text-emerald-900">
                      {formatHBAR(batch.faceValue)} HBAR
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-emerald-600 mb-1">Batch ID</div>
                    <div className="text-lg font-mono text-emerald-900">{batchId}</div>
                  </div>
                </div>
              </div>
            )}

            {txHash && (
              <div className="mb-8">
                <a
                  href={`https://hashscan.io/testnet/transaction/${txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium"
                >
                  View Transaction on HashScan
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            )}

            <div className="flex gap-4">
              <button
                onClick={() => window.location.href = '/#/'}
                className="flex-1 px-6 py-3 bg-slate-200 text-slate-700 rounded-xl font-semibold hover:bg-slate-300 transition-all duration-200"
              >
                Go Home
              </button>
              <button
                onClick={() => {
                  setRedeemed(false);
                  setBatchId('');
                  setCode('');
                  setTxHash('');
                }}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-200"
              >
                Redeem Another
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Toaster position="top-center" />
      
      {/* Header */}
      <motion.header 
        className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white py-12"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-2xl mb-4">
              <QrCodeIcon className="w-8 h-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-3">Redeem Your Voucher</h1>
            <p className="text-xl text-indigo-100">
              Enter your voucher code to claim your HBAR instantly
            </p>
          </motion.div>
        </div>
      </motion.header>

      {/* Main Content */}
      <section className="py-12 px-6">
        <div className="max-w-2xl mx-auto">
          <motion.div
            className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {/* Wallet Connection */}
            {!account ? (
              <div className="text-center py-8">
                <motion.div
                  className="text-6xl mb-6"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  🔐
                </motion.div>
                <h3 className="text-2xl font-bold text-slate-800 mb-4">Connect Your Wallet</h3>
                <p className="text-slate-600 mb-6">
                  Please connect your Hedera wallet to redeem your voucher
                </p>
                <ConnectWalletButton onConnect={setAccount} />
              </div>
            ) : (
              <div className="space-y-6">
                {/* Connected Wallet */}
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <Wallet className="w-5 h-5 text-emerald-600" />
                    <div>
                      <div className="text-xs text-emerald-600 font-medium">Connected Wallet</div>
                      <div className="text-sm font-mono text-emerald-900">
                        {account.slice(0, 6)}...{account.slice(-4)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Batch ID Input */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Batch ID
                  </label>
                  <input
                    type="text"
                    value={batchId}
                    onChange={(e) => setBatchId(e.target.value)}
                    placeholder="Enter batch ID (e.g., 1)"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all duration-200"
                    disabled={loading}
                  />
                </div>

                {/* Voucher Code Input */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Voucher Code
                  </label>
                  <input
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="Enter your voucher code"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all duration-200 font-mono"
                    disabled={loading || redeeming}
                  />
                </div>

                {/* Batch Information */}
                {loading && (
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
                    <Loader className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-3" />
                    <p className="text-blue-700">Loading batch information...</p>
                  </div>
                )}

                {batch && !loading && (
                  <motion.div
                    className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl p-6"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <h4 className="font-semibold text-slate-800 mb-4">Batch Information</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="flex items-center gap-2 text-sm text-slate-600 mb-1">
                          <DollarSign className="w-4 h-4" />
                          Voucher Value
                        </div>
                        <div className="text-2xl font-bold text-indigo-900">
                          {formatHBAR(batch.faceValue)} HBAR
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-sm text-slate-600 mb-1">
                          <Calendar className="w-4 h-4" />
                          Expires
                        </div>
                        <div className="text-lg font-semibold text-slate-800">
                          {new Date(Number(batch.expiresAt) * 1000).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Error Display */}
                {error && (
                  <motion.div
                    className="bg-red-50 border border-red-200 rounded-xl p-4"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5" />
                      <div>
                        <div className="font-semibold text-red-800 mb-1">Error</div>
                        <div className="text-sm text-red-700">{error}</div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Redeem Button */}
                <motion.button
                  onClick={handleRedeem}
                  disabled={redeeming || loading || !batchId || !code}
                  className="w-full px-6 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg shadow-indigo-500/25"
                  whileHover={!redeeming && !loading ? { scale: 1.02 } : {}}
                  whileTap={!redeeming && !loading ? { scale: 0.98 } : {}}
                >
                  {redeeming ? (
                    <>
                      <Loader className="w-6 h-6 animate-spin" />
                      Redeeming...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-6 h-6" />
                      Redeem Voucher
                    </>
                  )}
                </motion.button>

                {/* Security Info */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <Shield className="w-5 h-5 text-slate-600 mt-0.5" />
                    <div className="text-sm text-slate-600">
                      <p className="font-semibold text-slate-800 mb-1">Secure Redemption</p>
                      <p>
                        Your redemption is processed on the Hedera blockchain. 
                        The voucher code can only be used once and cannot be reversed.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
