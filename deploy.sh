#!/bin/bash

# OneTap Vouchers - Automated Deployment Script
# Compatible with Linux, macOS, and Git Bash on Windows

set -e  # Exit on error

echo "========================================"
echo "OneTap Vouchers - Deployment Script"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "[1/6] Checking Node.js version..."
node --version
npm --version
echo ""

# Navigate to contract directory
if [ ! -d "contract" ]; then
    echo "ERROR: Contract directory not found!"
    exit 1
fi

cd contract

echo "[2/6] Installing contract dependencies..."
npm install
echo ""

echo "[3/6] Compiling smart contract..."
npm run compile
echo ""

echo "[4/6] Deploying contract to Hedera Testnet..."
npm run deploy > deployment-output.txt 2>&1

# Extract contract address and block from deployment output
CONTRACT_ADDRESS=$(grep "Contract address:" deployment-output.txt | awk '{print $3}')
DEPLOY_BLOCK=$(grep "Deployment block:" deployment-output.txt | awk '{print $3}')

if [ -z "$CONTRACT_ADDRESS" ]; then
    echo "ERROR: Could not extract contract address from deployment!"
    cat deployment-output.txt
    exit 1
fi

echo ""
echo "========================================"
echo "Contract deployed successfully!"
echo "Address: $CONTRACT_ADDRESS"
echo "Block: $DEPLOY_BLOCK"
echo "========================================"
echo ""

# Navigate to web directory
cd ../web

echo "[5/6] Updating web configuration..."
cat > .env << EOF
# Hedera Testnet Configuration
VITE_RPC_URL=https://testnet.hashio.io/api
VITE_CONTRACT_ADDRESS=$CONTRACT_ADDRESS
VITE_DEPLOY_BLOCK=$DEPLOY_BLOCK

# Network Configuration
VITE_CHAIN_ID=296
VITE_CHAIN_NAME=Hedera Testnet
VITE_EXPLORER_URL=https://hashscan.io/testnet
EOF

echo "Configuration updated!"
echo ""

echo "[6/6] Installing web dependencies..."
npm install
echo ""

echo "========================================"
echo "DEPLOYMENT COMPLETE!"
echo "========================================"
echo ""
echo "Contract Address: $CONTRACT_ADDRESS"
echo "Block Number: $DEPLOY_BLOCK"
echo ""
echo "Next steps:"
echo "1. Run 'npm run dev' in the web directory"
echo "2. Open http://localhost:5173 in your browser"
echo "3. Connect your MetaMask wallet"
echo "4. Start creating voucher batches!"
echo ""
echo "View your contract on HashScan:"
echo "https://hashscan.io/testnet/contract/$CONTRACT_ADDRESS"
echo ""
