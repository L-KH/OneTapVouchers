import React, { useState, useEffect } from 'react';
import { getContract, getProvider, formatHBAR, getSigner, getContractEvents } from '../lib/ethers.js';

export default function BatchDetail({ batchId, onRefresh }) {
  const [batch, setBatch] = useState(null);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [withdrawing, setWithdrawing] = useState(false);

  useEffect(() => {
    if (batchId) {
      loadBatchData();
      loadEvents();
    }
  }, [batchId]);

  const loadBatchData = async () => {
    try {
      setLoading(true);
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
      
      // Pass batch data to parent
      if (onRefresh) {
        onRefresh({
          issuer: batchData[0],
          faceValue: batchData[1],
          expiresAt: batchData[2],
          funded: batchData[3],
          redeemed: batchData[4],
          merchantAllowlistOn: batchData[5]
        });
      }
    } catch (error) {
      console.error('Failed to load batch:', error);
      setBatch(null);
    } finally {
      setLoading(false);
    }
  };

  const loadEvents = async () => {
    try {
      const allEvents = await getContractEvents();
      const batchEvents = allEvents.filter(event => {
        return event.args && event.args.batchId && event.args.batchId.toString() === batchId.toString();
      });
      
      // Sort by block number and log index
      batchEvents.sort((a, b) => {
        if (a.blockNumber !== b.blockNumber) {
          return a.blockNumber - b.blockNumber;
        }
        return a.logIndex - b.logIndex;
      });
      
      setEvents(batchEvents);
    } catch (error) {
      console.error('Failed to load events:', error);
      setEvents([]);
    }
  };

  const withdrawRemainder = async () => {
    if (!batch) return;

    try {
      setWithdrawing(true);
      
      const signer = await getSigner();
      const contract = getContract(signer);
      
      const tx = await contract.withdrawRemainder(batchId);
      console.log('Transaction sent:', tx.hash);
      await tx.wait();
      
      alert('Successfully withdrew remaining funds');
      await loadBatchData();
      await loadEvents();
      
      if (onRefresh) {
        onRefresh();
      }
      
    } catch (error) {
      console.error('Failed to withdraw:', error);
      alert('Failed to withdraw: ' + error.message);
    } finally {
      setWithdrawing(false);
    }
  };

  const refresh = async () => {
    await loadBatchData();
    await loadEvents();
    if (onRefresh) {
      onRefresh();
    }
  };

  const formatEventName = (name) => {
    return name.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
  };

  const formatEventArgs = (event) => {
    const args = event.args;
    const formatted = {};
    
    Object.keys(args).forEach(key => {
      if (isNaN(key)) { // Skip numeric keys
        let value = args[key];
        
        if (typeof value === 'bigint') {
          if (key.includes('value') || key.includes('amount') || key.includes('funded') || key.includes('redeemed')) {
            formatted[key] = formatHBAR(value) + ' HBAR';
          } else {
            formatted[key] = value.toString();
          }
        } else if (key === 'expiresAt') {
          formatted[key] = new Date(Number(value) * 1000).toLocaleString();
        } else if (key === 'codeHash') {
          formatted[key] = value.slice(0, 10) + '...';
        } else {
          formatted[key] = value.toString();
        }
      }
    });
    
    return formatted;
  };

  if (loading) {
    return <div className="loading">Loading batch data...</div>;
  }

  if (!batch) {
    return (
      <div className="form-card">
        <h3>Batch Details</h3>
        <p>Enter a batch ID to view details</p>
      </div>
    );
  }

  const isExpired = Date.now() / 1000 > Number(batch.expiresAt);
  const remainingFunds = batch.funded - batch.redeemed;
  const canWithdraw = isExpired && remainingFunds > 0;

  return (
    <div className="form-card">
      <div className="batch-header">
        <h3>Batch #{batchId}</h3>
        <button onClick={refresh} className="btn-link">
          Refresh
        </button>
      </div>

      <div className="batch-info">
        <div className="info-grid">
          <div className="info-item">
            <label>Issuer:</label>
            <span className="address">{batch.issuer.slice(0, 6)}...{batch.issuer.slice(-4)}</span>
          </div>
          
          <div className="info-item">
            <label>Face Value:</label>
            <span>{formatHBAR(batch.faceValue)} HBAR</span>
          </div>
          
          <div className="info-item">
            <label>Expires:</label>
            <span className={isExpired ? 'expired' : ''}>
              {new Date(Number(batch.expiresAt) * 1000).toLocaleString()}
              {isExpired && ' (EXPIRED)'}
            </span>
          </div>
          
          <div className="info-item">
            <label>Total Funded:</label>
            <span>{formatHBAR(batch.funded)} HBAR</span>
          </div>
          
          <div className="info-item">
            <label>Total Redeemed:</label>
            <span>{formatHBAR(batch.redeemed)} HBAR</span>
          </div>
          
          <div className="info-item">
            <label>Remaining:</label>
            <span className={remainingFunds > 0 ? 'positive' : 'zero'}>
              {formatHBAR(remainingFunds)} HBAR
            </span>
          </div>
          
          <div className="info-item">
            <label>Allowlist:</label>
            <span>{batch.merchantAllowlistOn ? 'Enabled' : 'Disabled'}</span>
          </div>
        </div>
      </div>

      {canWithdraw && (
        <div className="withdraw-section">
          <button 
            onClick={withdrawRemainder}
            disabled={withdrawing}
            className="btn-danger"
          >
            {withdrawing ? 'Withdrawing...' : `Withdraw ${formatHBAR(remainingFunds)} HBAR`}
          </button>
          <p className="help-text">
            Batch has expired. You can withdraw the remaining escrowed funds.
          </p>
        </div>
      )}

      <div className="events-section">
        <h4>Event Timeline ({events.length})</h4>
        
        {events.length === 0 ? (
          <p className="no-events">No events found for this batch</p>
        ) : (
          <div className="events-timeline">
            {events.map((event, index) => (
              <div key={index} className="event-item">
                <div className="event-header">
                  <span className="event-name">{formatEventName(event.name)}</span>
                  <span className="event-block">Block #{event.blockNumber}</span>
                </div>
                
                <div className="event-details">
                  {Object.entries(formatEventArgs(event)).map(([key, value]) => (
                    <div key={key} className="event-arg">
                      <span className="arg-name">{key}:</span>
                      <span className="arg-value">{value}</span>
                    </div>
                  ))}
                </div>
                
                <div className="event-meta">
                  <a 
                    href={`https://hashscan.io/testnet/transaction/${event.transactionHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tx-link"
                  >
                    View Transaction
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
