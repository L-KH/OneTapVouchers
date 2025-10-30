import React, { useState, useEffect } from 'react';
import { connectWallet, getAccount } from '../lib/ethers.js';

export default function ConnectWalletButton({ onConnect }) {
  const [account, setAccount] = useState(null);
  const [connecting, setConnecting] = useState(false);

  useEffect(() => {
    // Check if already connected
    getAccount().then(setAccount);

    // Listen for account changes
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', (accounts) => {
        setAccount(accounts[0] || null);
        if (onConnect) {
          onConnect(accounts[0] || null);
        }
      });
    }
  }, [onConnect]);

  const handleConnect = async () => {
    try {
      setConnecting(true);
      const connectedAccount = await connectWallet();
      setAccount(connectedAccount);
      if (onConnect) {
        onConnect(connectedAccount);
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      alert('Failed to connect wallet: ' + error.message);
    } finally {
      setConnecting(false);
    }
  };

  if (account) {
    return (
      <div className="wallet-info">
        <span className="wallet-address">
          {account.slice(0, 6)}...{account.slice(-4)}
        </span>
        <span className="network-badge">Hedera Testnet</span>
      </div>
    );
  }

  return (
    <button 
      onClick={handleConnect} 
      disabled={connecting}
      className="connect-wallet-btn"
    >
      {connecting ? 'Connecting...' : 'Connect Wallet'}
    </button>
  );
}
