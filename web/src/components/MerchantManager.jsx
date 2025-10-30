import React, { useState, useEffect } from 'react';
import { getSigner, getContract, getAccount } from '../lib/ethers.js';

export default function MerchantManager({ batchId, allowlistEnabled }) {
  const [merchantAddress, setMerchantAddress] = useState('');
  const [managing, setManaging] = useState(false);
  const [currentAccount, setCurrentAccount] = useState(null);

  useEffect(() => {
    getAccount().then(setCurrentAccount);
  }, []);

  const addMerchant = async (allowed) => {
    if (!merchantAddress.trim()) {
      alert('Please enter a merchant address');
      return;
    }

    if (!batchId) {
      alert('Please select a batch first');
      return;
    }

    try {
      setManaging(true);
      
      const signer = await getSigner();
      const contract = getContract(signer);
      
      console.log(`${allowed ? 'Adding' : 'Removing'} merchant:`, merchantAddress, 'for batch:', batchId);

      const tx = await contract.setMerchantAllowed(batchId, merchantAddress, allowed);
      
      console.log('Transaction sent:', tx.hash);
      await tx.wait();
      
      alert(`Successfully ${allowed ? 'added' : 'removed'} merchant ${merchantAddress}`);
      setMerchantAddress('');
      
    } catch (error) {
      console.error('Failed to manage merchant:', error);
      alert('Failed to manage merchant: ' + error.message);
    } finally {
      setManaging(false);
    }
  };

  const addCurrentAccount = () => {
    if (currentAccount) {
      setMerchantAddress(currentAccount);
    }
  };

  if (!allowlistEnabled) {
    return (
      <div className="form-card">
        <h3>Merchant Allowlist</h3>
        <p className="info-message">
          Merchant allowlist is not enabled for this batch. Any address can redeem vouchers.
        </p>
      </div>
    );
  }

  return (
    <div className="form-card">
      <h3>Merchant Allowlist Management</h3>
      
      <div className="form-group">
        <label htmlFor="batchId">Batch ID</label>
        <input
          type="text"
          id="batchId"
          value={batchId || ''}
          readOnly
          placeholder="Select a batch first"
        />
      </div>

      <div className="form-group">
        <label htmlFor="merchantAddress">Merchant Address</label>
        <div className="address-input-group">
          <input
            type="text"
            id="merchantAddress"
            value={merchantAddress}
            onChange={(e) => setMerchantAddress(e.target.value)}
            placeholder="0x..."
          />
          {currentAccount && (
            <button 
              type="button"
              onClick={addCurrentAccount}
              className="btn-link"
              title="Use current wallet address"
            >
              Use Current
            </button>
          )}
        </div>
      </div>

      <div className="button-group">
        <button 
          onClick={() => addMerchant(true)}
          disabled={managing || !batchId || !merchantAddress.trim()}
          className="btn-primary"
        >
          {managing ? 'Managing...' : 'Allow Merchant'}
        </button>
        
        <button 
          onClick={() => addMerchant(false)}
          disabled={managing || !batchId || !merchantAddress.trim()}
          className="btn-danger"
        >
          {managing ? 'Managing...' : 'Remove Merchant'}
        </button>
      </div>

      <div className="merchant-help">
        <h4>About Merchant Allowlists</h4>
        <ul>
          <li><strong>Allowed merchants</strong> can redeem vouchers from this batch</li>
          <li><strong>Removed merchants</strong> lose redemption privileges</li>
          <li>Use allowlists to prevent voucher siphoning by unauthorized addresses</li>
          <li>Merchants need the voucher code AND allowlist permission to redeem</li>
        </ul>
      </div>
    </div>
  );
}
