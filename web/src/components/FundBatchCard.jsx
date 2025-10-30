import React, { useState } from 'react';
import { getSigner, getContract, parseHBAR } from '../lib/ethers.js';

export default function FundBatchCard({ batchId, onFunded }) {
  const [amount, setAmount] = useState('');
  const [funding, setFunding] = useState(false);

  const handleFund = async (e) => {
    e.preventDefault();
    
    if (!amount || parseFloat(amount) <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    if (!batchId) {
      alert('Please select a batch first');
      return;
    }

    try {
      setFunding(true);
      
      const signer = await getSigner();
      const contract = getContract(signer);
      
      const amountWei = parseHBAR(amount);
      
      console.log('Funding batch:', batchId, 'with amount:', amountWei.toString());

      const tx = await contract.fundBatch(batchId, {
        value: amountWei
      });
      
      console.log('Transaction sent:', tx.hash);
      await tx.wait();
      
      alert(`Successfully funded batch ${batchId} with ${amount} HBAR`);
      setAmount('');
      
      if (onFunded) {
        onFunded();
      }
      
    } catch (error) {
      console.error('Failed to fund batch:', error);
      alert('Failed to fund batch: ' + error.message);
    } finally {
      setFunding(false);
    }
  };

  return (
    <div className="form-card">
      <h3>Fund Batch Escrow</h3>
      <form onSubmit={handleFund}>
        <div className="form-group">
          <label htmlFor="batchId">Batch ID</label>
          <input
            type="text"
            id="batchId"
            value={batchId || ''}
            readOnly
            placeholder="Select or enter batch ID"
          />
        </div>

        <div className="form-group">
          <label htmlFor="amount">Amount (HBAR) *</label>
          <input
            type="number"
            id="amount"
            step="0.01"
            min="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="5.0"
            required
          />
          <p className="help-text">
            Fund enough HBAR to cover multiple voucher redemptions
          </p>
        </div>

        <button 
          type="submit" 
          disabled={funding || !batchId}
          className="btn-primary"
        >
          {funding ? 'Funding...' : 'Fund Batch'}
        </button>
      </form>
    </div>
  );
}
