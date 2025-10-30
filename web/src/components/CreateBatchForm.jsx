import React, { useState } from 'react';
import { getSigner, getContract } from '../lib/ethers.js';
import { ethers } from 'ethers';

export default function CreateBatchForm({ onBatchCreated }) {
  const [formData, setFormData] = useState({
    faceValue: '',
    expiryDate: '',
    merchantAllowlist: false
  });
  const [creating, setCreating] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.faceValue || !formData.expiryDate) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      setCreating(true);
      
      // Convert date to unix timestamp
      const expiresAt = Math.floor(new Date(formData.expiryDate).getTime() / 1000);
      
      // Validate expiry is in the future
      if (expiresAt <= Math.floor(Date.now() / 1000)) {
        alert('Expiry date must be in the future');
        return;
      }

      const signer = await getSigner();
      const contract = getContract(signer);
      
      // Parse face value to wei
      const faceValueWei = ethers.parseEther(formData.faceValue);
      
      console.log('Creating batch with:', {
        faceValue: faceValueWei.toString(),
        expiresAt,
        merchantAllowlist: formData.merchantAllowlist
      });

      const tx = await contract.createBatch(
        faceValueWei,
        expiresAt,
        formData.merchantAllowlist
      );
      
      console.log('Transaction sent:', tx.hash);
      const receipt = await tx.wait();
      
      // Extract batch ID from events
      const batchCreatedEvent = receipt.logs.find(log => {
        try {
          const parsed = contract.interface.parseLog(log);
          return parsed.name === 'BatchCreated';
        } catch {
          return false;
        }
      });
      
      let batchId = null;
      if (batchCreatedEvent) {
        const parsed = contract.interface.parseLog(batchCreatedEvent);
        batchId = parsed.args.batchId.toString();
      }
      
      alert(`Batch created successfully! Batch ID: ${batchId}`);
      
      // Reset form
      setFormData({
        faceValue: '',
        expiryDate: '',
        merchantAllowlist: false
      });
      
      if (onBatchCreated) {
        onBatchCreated(batchId);
      }
      
    } catch (error) {
      console.error('Failed to create batch:', error);
      alert('Failed to create batch: ' + error.message);
    } finally {
      setCreating(false);
    }
  };

  // Set default expiry to tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const defaultExpiry = tomorrow.toISOString().slice(0, 16);

  return (
    <div className="form-card">
      <h3>Create New Batch</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="faceValue">Face Value (HBAR) *</label>
          <input
            type="number"
            id="faceValue"
            step="0.01"
            min="0.01"
            value={formData.faceValue}
            onChange={(e) => setFormData({...formData, faceValue: e.target.value})}
            placeholder="1.0"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="expiryDate">Expiry Date & Time *</label>
          <input
            type="datetime-local"
            id="expiryDate"
            value={formData.expiryDate}
            onChange={(e) => setFormData({...formData, expiryDate: e.target.value})}
            min={defaultExpiry}
            required
          />
        </div>

        <div className="form-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={formData.merchantAllowlist}
              onChange={(e) => setFormData({...formData, merchantAllowlist: e.target.checked})}
            />
            Enable Merchant Allowlist
          </label>
          <p className="help-text">
            If enabled, only approved merchants can redeem vouchers from this batch
          </p>
        </div>

        <button 
          type="submit" 
          disabled={creating}
          className="btn-primary"
        >
          {creating ? 'Creating Batch...' : 'Create Batch'}
        </button>
      </form>
    </div>
  );
}
