# OneTap Vouchers - Deployment Guide

This guide will help you deploy the OneTap Vouchers project to Hedera Testnet and get it running for your hackathon submission.

## Prerequisites

Before you begin, ensure you have:

1. **Node.js 18+** installed ([Download](https://nodejs.org/))
2. **MetaMask** browser extension installed
3. **Hedera Testnet HBAR** from the [faucet](https://portal.hedera.com/faucet/?network=testnet)
4. **Git** (optional, for version control)

## Quick Deployment (Automated)

### For Windows Users:

1. Open Command Prompt or PowerShell in the project directory
2. Run the deployment script:
   ```cmd
   deploy.bat
   ```

### For Linux/macOS/Git Bash Users:

1. Open terminal in the project directory
2. Make the script executable (first time only):
   ```bash
   chmod +x deploy.sh
   ```
3. Run the deployment script:
   ```bash
   ./deploy.sh
   ```

The script will:
- Install all dependencies
- Compile the smart contract
- Deploy to Hedera Testnet
- Update the web configuration automatically
- Provide you with the contract address and deployment block

## Manual Deployment (Step-by-Step)

If you prefer to deploy manually or the automated script fails:

### Step 1: Configure Your Private Key

1. Navigate to the `contract` directory
2. Create a `.env` file (if it doesn't exist):
   ```bash
   cd contract
   cp .env.example .env
   ```
3. Edit `.env` and add your Hedera testnet private key:
   ```env
   PRIVATE_KEY=your_hedera_testnet_private_key_here
   ```

**Important:** 
- Get testnet HBAR from https://portal.hedera.com/faucet/?network=testnet
- NEVER commit your private key to version control
- Make sure your account has at least 5 HBAR for gas fees

### Step 2: Deploy the Smart Contract

```bash
# Install dependencies
npm install

# Compile the contract
npm run compile

# Deploy to Hedera Testnet
npm run deploy
```

**Expected Output:**
```
Deploying OneTapVouchers contract to Hedera Testnet...
Deploying with account: 0x...
Account balance: 10.0 HBAR

🎉 Contract deployed successfully!
Contract address: 0x1234567890123456789012345678901234567890
Deployment block: 12345678
Transaction hash: 0xabc...
```

**Important:** Copy the contract address and deployment block number!

### Step 3: Configure the Frontend

1. Navigate to the `web` directory:
   ```bash
   cd ../web
   ```

2. Create/edit the `.env` file:
   ```bash
   cp .env.example .env
   ```

3. Update the `.env` file with your deployed contract details:
   ```env
   # Hedera Testnet Configuration
   VITE_RPC_URL=https://testnet.hashio.io/api
   VITE_CONTRACT_ADDRESS=0xYourDeployedContractAddress
   VITE_DEPLOY_BLOCK=YourDeploymentBlockNumber

   # Network Configuration
   VITE_CHAIN_ID=296
   VITE_CHAIN_NAME=Hedera Testnet
   VITE_EXPLORER_URL=https://hashscan.io/testnet
   ```

### Step 4: Install Frontend Dependencies

```bash
npm install
```

### Step 5: Run the Application

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Setting Up MetaMask

The application will prompt you to add Hedera Testnet to MetaMask automatically. If you need to add it manually:

1. Open MetaMask
2. Click on the network dropdown
3. Click "Add Network"
4. Enter the following details:
   - **Network Name:** Hedera Testnet
   - **RPC URL:** https://testnet.hashio.io/api
   - **Chain ID:** 296
   - **Currency Symbol:** HBAR
   - **Block Explorer:** https://hashscan.io/testnet

## Verifying Your Deployment

1. **Check Contract on HashScan:**
   Visit: `https://hashscan.io/testnet/contract/YOUR_CONTRACT_ADDRESS`

2. **Test the Application:**
   - Connect your wallet
   - Create a test batch with 1-2 vouchers
   - Download QR codes
   - Test redemption

## Troubleshooting

### "Insufficient funds for gas"
- Ensure your account has at least 5 HBAR for deployment
- Get more HBAR from the testnet faucet

### "Contract address not found"
- Double-check you copied the correct address from deployment output
- Ensure you're connected to Hedera Testnet (Chain ID 296)

### "Failed to load batches"
- Check that VITE_CONTRACT_ADDRESS is set correctly in web/.env
- Verify the contract is deployed by checking HashScan
- Try setting VITE_DEPLOY_BLOCK=0 if events aren't loading

### "Transaction failed"
- Ensure you have enough HBAR for gas fees
- Check that the contract is not paused or expired
- Verify your wallet is connected to Hedera Testnet

### MetaMask Connection Issues
- Clear MetaMask cache
- Ensure you're on the correct network (Hedera Testnet)
- Try disconnecting and reconnecting your wallet

## Building for Production

To create an optimized production build:

```bash
cd web
npm run build
```

The build output will be in the `web/dist` directory. You can deploy this to:
- **Vercel:** `vercel deploy`
- **Netlify:** Drag and drop the `dist` folder
- **GitHub Pages:** Use the built files
- **IPFS:** For decentralized hosting

## Next Steps

After successful deployment:
1. ✅ Test creating a voucher batch
2. ✅ Generate and download QR codes
3. ✅ Test redemption flow
4. ✅ Check batch management features
5. ✅ Verify all blockchain interactions
6. ✅ Prepare your hackathon demo!

Good luck with your hackathon submission! 🚀
