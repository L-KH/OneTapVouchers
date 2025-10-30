import { ethers } from 'ethers';
import OneTapVouchersABI from './abi/OneTapVouchers.json';

const HEDERA_TESTNET = {
  chainId: '0x128', // 296 in hex
  chainName: 'Hedera Testnet',
  rpcUrls: ['https://testnet.hashio.io/api'],
  nativeCurrency: {
    name: 'HBAR',
    symbol: 'HBAR',
    decimals: 18
  },
  blockExplorerUrls: ['https://hashscan.io/testnet']
};

// Get provider (read-only)
export function getProvider() {
  return new ethers.JsonRpcProvider(import.meta.env.VITE_RPC_URL);
}

// Get signer (for transactions)
export async function getSigner() {
  if (!window.ethereum) {
    throw new Error('MetaMask not installed');
  }
  
  await ensureHederaNetwork();
  const provider = new ethers.BrowserProvider(window.ethereum);
  return await provider.getSigner();
}

// Get contract instance
export function getContract(signerOrProvider = null) {
  const contractAddress = import.meta.env.VITE_CONTRACT_ADDRESS;
  if (!contractAddress) {
    throw new Error('Contract address not configured');
  }
  
  const providerOrSigner = signerOrProvider || getProvider();
  return new ethers.Contract(contractAddress, OneTapVouchersABI.abi, providerOrSigner);
}

// Ensure user is on Hedera Testnet
export async function ensureHederaNetwork() {
  if (!window.ethereum) {
    throw new Error('MetaMask not installed');
  }

  const chainId = await window.ethereum.request({ method: 'eth_chainId' });
  
  if (chainId !== HEDERA_TESTNET.chainId) {
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: HEDERA_TESTNET.chainId }],
      });
    } catch (switchError) {
      // Chain not added, try to add it
      if (switchError.code === 4902) {
        await window.ethereum.request({
          method: 'wallet_addEthereumChain',
          params: [HEDERA_TESTNET],
        });
      } else {
        throw switchError;
      }
    }
  }
}

// Connect wallet
export async function connectWallet() {
  if (!window.ethereum) {
    throw new Error('MetaMask not installed');
  }

  await ensureHederaNetwork();
  
  const accounts = await window.ethereum.request({
    method: 'eth_requestAccounts',
  });
  
  return accounts[0];
}

// Format HBAR (wei to HBAR)
export function formatHBAR(weiValue) {
  return ethers.formatEther(weiValue);
}

// Parse HBAR (HBAR to wei)
export function parseHBAR(hbarValue) {
  return ethers.parseEther(hbarValue.toString());
}

// Check if wallet is connected
export async function getAccount() {
  if (!window.ethereum) {
    return null;
  }
  
  const accounts = await window.ethereum.request({ method: 'eth_accounts' });
  return accounts[0] || null;
}

// Get events from contract
export async function getContractEvents(fromBlock = 'earliest') {
  const provider = getProvider();
  const contract = getContract(provider);
  const contractAddress = await contract.getAddress();
  
  const deployBlock = import.meta.env.VITE_DEPLOY_BLOCK || 'earliest';
  const logs = await provider.getLogs({
    address: contractAddress,
    fromBlock: fromBlock === 'earliest' ? deployBlock : fromBlock,
    toBlock: 'latest'
  });

  // Decode events
  const iface = new ethers.Interface(OneTapVouchersABI.abi);
  return logs.map(log => {
    try {
      const parsed = iface.parseLog(log);
      return {
        ...parsed,
        blockNumber: log.blockNumber,
        transactionHash: log.transactionHash,
        logIndex: log.logIndex
      };
    } catch (error) {
      console.warn('Failed to parse log:', log);
      return null;
    }
  }).filter(Boolean);
}

// Generate random Base32 code
export function generateBase32Code(length = 16) {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
  }
  return result;
}

// Hash a code (for commitments)
export function hashCode(code) {
  return ethers.keccak256(ethers.toUtf8Bytes(code));
}
