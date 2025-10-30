import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { getSigner, getContract, generateBase32Code, hashCode } from '../lib/ethers.js';

export default function CommitmentGenerator({ batchId, onCommitmentsAdded }) {
  const [numCodes, setNumCodes] = useState(3);
  const [codes, setCodes] = useState([]);
  const [adding, setAdding] = useState(false);

  const generateCodes = () => {
    const newCodes = Array.from({ length: numCodes }, () => ({
      code: generateBase32Code(16),
      hash: null
    }));
    
    // Calculate hashes
    newCodes.forEach(item => {
      item.hash = hashCode(item.code);
    });
    
    setCodes(newCodes);
  };

  const addCommitments = async () => {
    if (codes.length === 0) {
      alert('Please generate codes first');
      return;
    }

    if (!batchId) {
      alert('Please select a batch first');
      return;
    }

    try {
      setAdding(true);
      
      const signer = await getSigner();
      const contract = getContract(signer);
      
      const commitments = codes.map(item => item.hash);
      
      console.log('Adding commitments for batch:', batchId, commitments);

      const tx = await contract.addCommitments(batchId, commitments);
      
      console.log('Transaction sent:', tx.hash);
      await tx.wait();
      
      alert(`Successfully added ${codes.length} commitments to batch ${batchId}`);
      
      if (onCommitmentsAdded) {
        onCommitmentsAdded(codes);
      }
      
    } catch (error) {
      console.error('Failed to add commitments:', error);
      alert('Failed to add commitments: ' + error.message);
    } finally {
      setAdding(false);
    }
  };

  const downloadCSV = () => {
    const csvContent = [
      'Code,Hash,QR_URL',
      ...codes.map(item => {
        const qrUrl = `${window.location.origin}/redeem?batch=${batchId}&code=${item.code}`;
        return `${item.code},${item.hash},${qrUrl}`;
      })
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `voucher-codes-batch-${batchId}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const printCodes = () => {
    const printWindow = window.open('', '_blank');
    const printContent = `
      <html>
        <head>
          <title>Voucher Codes - Batch ${batchId}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            .voucher { 
              border: 2px solid #000; 
              margin: 20px 0; 
              padding: 20px; 
              page-break-after: always;
              text-align: center;
            }
            .voucher:last-child { page-break-after: avoid; }
            .code { font-size: 24px; font-weight: bold; margin: 10px 0; }
            .batch-info { font-size: 12px; color: #666; }
            .qr { margin: 15px 0; }
            @media print {
              body { margin: 0; }
              .voucher { margin: 0; padding: 15px; }
            }
          </style>
        </head>
        <body>
          ${codes.map(item => {
            const qrUrl = `${window.location.origin}/redeem?batch=${batchId}&code=${item.code}`;
            return `
              <div class="voucher">
                <h3>OneTap Voucher</h3>
                <div class="batch-info">Batch ID: ${batchId}</div>
                <div class="code">${item.code}</div>
                <div class="qr">
                  <svg width="150" height="150" viewBox="0 0 150 150">
                    <!-- QR code would be generated here in a real implementation -->
                    <rect width="150" height="150" fill="#f0f0f0" stroke="#000"/>
                    <text x="75" y="80" text-anchor="middle" font-size="12">QR Code</text>
                  </svg>
                </div>
                <div style="font-size: 10px; margin-top: 10px;">
                  Scan QR or visit: ${window.location.origin}/redeem
                </div>
              </div>
            `;
          }).join('')}
        </body>
      </html>
    `;
    
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="form-card">
      <h3>Generate Voucher Codes</h3>
      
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
        <label htmlFor="numCodes">Number of Codes</label>
        <input
          type="number"
          id="numCodes"
          min="1"
          max="100"
          value={numCodes}
          onChange={(e) => setNumCodes(parseInt(e.target.value))}
        />
      </div>

      <div className="button-group">
        <button 
          onClick={generateCodes}
          className="btn-secondary"
          disabled={!batchId}
        >
          Generate Codes
        </button>
        
        {codes.length > 0 && (
          <>
            <button 
              onClick={addCommitments}
              disabled={adding}
              className="btn-primary"
            >
              {adding ? 'Adding to Chain...' : 'Add Commitments'}
            </button>
            <button 
              onClick={downloadCSV}
              className="btn-secondary"
            >
              Download CSV
            </button>
            <button 
              onClick={printCodes}
              className="btn-secondary"
            >
              Print Vouchers
            </button>
          </>
        )}
      </div>

      {codes.length > 0 && (
        <div className="codes-display">
          <h4>Generated Codes ({codes.length})</h4>
          <div className="codes-grid">
            {codes.map((item, index) => (
              <div key={index} className="code-card">
                <div className="code-text">{item.code}</div>
                <div className="qr-container">
                  <QRCodeSVG 
                    value={`${window.location.origin}/redeem?batch=${batchId}&code=${item.code}`}
                    size={100}
                  />
                </div>
                <div className="code-hash" title={item.hash}>
                  Hash: {item.hash.slice(0, 8)}...
                </div>
              </div>
            ))}
          </div>
          <div className="codes-help">
            <p><strong>Security Note:</strong> Keep these codes secure! Anyone with a code can redeem the voucher.</p>
            <p>Share codes with beneficiaries via secure channels. QR codes encode redemption URLs.</p>
          </div>
        </div>
      )}
    </div>
  );
}
