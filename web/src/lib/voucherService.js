import { getSigner, getContract, hashCode, generateBase32Code, getContractEvents } from './ethers.js';
import { ethers } from 'ethers';

export class VoucherService {
  
  // Create a new batch of vouchers
  async createBatch({ name, description, voucherValue, quantity, expiryDate, category }) {
    try {
      const signer = await getSigner();
      const contract = getContract(signer);
      
      // Convert expiry date to timestamp
      const expiryTimestamp = Math.floor(new Date(expiryDate).getTime() / 1000);
      
      // Convert value to wei (HBAR has 18 decimals)
      const faceValueWei = ethers.parseEther(voucherValue.toString());
      
      console.log('Creating batch with params:', {
        faceValue: faceValueWei.toString(),
        expiresAt: expiryTimestamp,
        merchantAllowlistOn: false
      });
      
      // Create the batch on-chain
      const tx = await contract.createBatch(
        faceValueWei,
        expiryTimestamp,
        false // merchantAllowlistOn - set to false for simplicity
      );
      
      console.log('Transaction sent:', tx.hash);
      const receipt = await tx.wait();
      console.log('Transaction confirmed:', receipt);
      
      // Get the batch ID from the event
      const batchCreatedEvent = receipt.logs.find(log => {
        try {
          const parsed = contract.interface.parseLog(log);
          return parsed.name === 'BatchCreated';
        } catch {
          return false;
        }
      });
      
      if (!batchCreatedEvent) {
        throw new Error('BatchCreated event not found');
      }
      
      const parsedEvent = contract.interface.parseLog(batchCreatedEvent);
      const batchId = parsedEvent.args.batchId;
      
      console.log('Batch created with ID:', batchId.toString());
      
      // Generate voucher codes and commitments
      const vouchers = [];
      const commitments = [];
      
      for (let i = 0; i < quantity; i++) {
        const code = generateBase32Code(16);
        const commitment = hashCode(code);
        vouchers.push({ code, commitment: commitment });
        commitments.push(commitment);
      }
      
      console.log('Generated', vouchers.length, 'voucher codes');
      
      // Add commitments to the contract (in batches of 100 to avoid gas limits)
      const batchSize = 100;
      for (let i = 0; i < commitments.length; i += batchSize) {
        const batch = commitments.slice(i, i + batchSize);
        console.log(`Adding commitments batch ${Math.floor(i/batchSize) + 1}/${Math.ceil(commitments.length/batchSize)}`);
        
        const commitTx = await contract.addCommitments(batchId, batch);
        await commitTx.wait();
      }
      
      console.log('All commitments added');
      
      // Fund the batch (total value = faceValue * quantity)
      const totalValue = faceValueWei * BigInt(quantity);
      console.log('Funding batch with total value:', ethers.formatEther(totalValue), 'HBAR');
      
      const fundTx = await contract.fundBatch(batchId, { value: totalValue });
      await fundTx.wait();
      
      console.log('Batch funded successfully');
      
      // Store batch metadata (in a real app, this would go to a database)
      const batchData = {
        id: batchId.toString(),
        name,
        description,
        category,
        voucherValue: parseFloat(voucherValue),
        quantity: parseInt(quantity),
        expiryDate,
        created: new Date().toISOString(),
        status: 'active',
        vouchers,
        transactionHash: receipt.hash,
        totalValue: parseFloat(ethers.formatEther(totalValue))
      };
      
      // Save to localStorage (in production, use proper database)
      this.saveBatchToStorage(batchData);
      
      return batchData;
      
    } catch (error) {
      console.error('Error creating batch:', error);
      throw new Error(`Failed to create batch: ${error.message}`);
    }
  }
  
  // Get all batches for the current user
  async getUserBatches(userAddress) {
    try {
      // Get from localStorage (in production, use proper database)
      const stored = localStorage.getItem('voucher_batches') || '[]';
      const localBatches = JSON.parse(stored);
      
      // Also get from blockchain events
      const events = await getContractEvents();
      const batchCreatedEvents = events.filter(event => 
        event.name === 'BatchCreated' && 
        event.args.issuer.toLowerCase() === userAddress.toLowerCase()
      );
      
      // Merge with on-chain data
      const batches = [];
      for (const localBatch of localBatches) {
        const onChainData = await this.getBatchFromChain(localBatch.id);
        batches.push({
          ...localBatch,
          ...onChainData,
          redeemed: parseInt(onChainData.redeemed || 0)
        });
      }
      
      return batches;
      
    } catch (error) {
      console.error('Error fetching batches:', error);
      return this.getBatchesFromStorage();
    }
  }
  
  // Get batch data from blockchain
  async getBatchFromChain(batchId) {
    try {
      const contract = getContract();
      const batch = await contract.getBatch(batchId);
      
      // Calculate how many vouchers have been redeemed
      const faceValueWei = batch.faceValue;
      const redeemedWei = batch.redeemed;
      const numRedeemed = faceValueWei > 0n ? Number(redeemedWei / faceValueWei) : 0;
      
      return {
        issuer: batch.issuer,
        faceValue: parseFloat(ethers.formatEther(batch.faceValue)),
        expiresAt: new Date(Number(batch.expiresAt) * 1000).toISOString(),
        funded: parseFloat(ethers.formatEther(batch.funded)),
        redeemed: numRedeemed,
        redeemedValue: parseFloat(ethers.formatEther(batch.redeemed)),
        merchantAllowlistOn: batch.merchantAllowlistOn
      };
    } catch (error) {
      console.error('Error fetching batch from chain:', error);
      return {};
    }
  }
  
  // Check if a voucher code is valid
  async isVoucherValid(batchId, code) {
    try {
      const contract = getContract();
      
      // Check if code is committed (exists)
      const isCommitted = await contract.isCodeCommitted(batchId, code);
      if (!isCommitted) {
        return { valid: false, reason: 'Code not found' };
      }
      
      // Check if code is already used
      const isUsed = await contract.isCodeUsed(batchId, code);
      if (isUsed) {
        return { valid: false, reason: 'Code already redeemed' };
      }
      
      // Check if batch is still valid (not expired)
      const batch = await contract.getBatch(batchId);
      const now = Math.floor(Date.now() / 1000);
      if (now > batch.expiresAt) {
        return { valid: false, reason: 'Voucher expired' };
      }
      
      return { 
        valid: true, 
        value: ethers.formatEther(batch.faceValue),
        expiresAt: new Date(Number(batch.expiresAt) * 1000)
      };
      
    } catch (error) {
      console.error('Error validating voucher:', error);
      return { valid: false, reason: 'Validation failed' };
    }
  }
  
  // Redeem a voucher
  async redeemVoucher(batchId, code) {
    try {
      const signer = await getSigner();
      const contract = getContract(signer);
      
      // First validate the code
      const validation = await this.isVoucherValid(batchId, code);
      if (!validation.valid) {
        throw new Error(validation.reason);
      }
      
      console.log('Redeeming voucher:', { batchId, code });
      
      // Execute redemption
      const tx = await contract.redeem(batchId, code);
      console.log('Redemption transaction sent:', tx.hash);
      
      const receipt = await tx.wait();
      console.log('Redemption confirmed:', receipt);
      
      return {
        success: true,
        value: validation.value,
        transactionHash: receipt.hash
      };
      
    } catch (error) {
      console.error('Error redeeming voucher:', error);
      throw new Error(`Redemption failed: ${error.message}`);
    }
  }
  
  // Helper methods for localStorage (replace with real database in production)
  saveBatchToStorage(batch) {
    try {
      const stored = localStorage.getItem('voucher_batches') || '[]';
      const batches = JSON.parse(stored);
      batches.push(batch);
      localStorage.setItem('voucher_batches', JSON.stringify(batches));
    } catch (error) {
      console.error('Error saving to storage:', error);
    }
  }
  
  getBatchesFromStorage() {
    try {
      const stored = localStorage.getItem('voucher_batches') || '[]';
      return JSON.parse(stored);
    } catch (error) {
      console.error('Error loading from storage:', error);
      return [];
    }
  }
  
  // Get voucher codes for a batch (for QR code generation)
  getBatchVouchers(batchId) {
    const batches = this.getBatchesFromStorage();
    const batch = batches.find(b => b.id === batchId);
    return batch ? batch.vouchers : [];
  }
  
  // Generate QR code data for voucher
  generateQRData(batchId, code) {
    return JSON.stringify({
      type: 'onetap_voucher',
      batchId,
      code,
      redeemUrl: `${window.location.origin}/#/redeem?batch=${batchId}&code=${code}`
    });
  }
}

// Export singleton instance
export const voucherService = new VoucherService();
